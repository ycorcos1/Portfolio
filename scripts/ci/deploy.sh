#!/usr/bin/env bash
set -euo pipefail

fail() { echo "Release stopped. $*" >&2; exit 1; }

[[ ${GITHUB_REPOSITORY:-} == ycorcos1/Portfolio && ${GITHUB_REF:-} == refs/heads/master ]] ||
  fail 'Unexpected repository or branch.'
case "${GITHUB_EVENT_NAME:-}:${OPERATION:-}" in
  "workflow_dispatch:Check AWS") mode=--check ;;
  "workflow_dispatch:Publish once") mode=--publish ;;
  push:) [[ ${AUTO_DEPLOY:-} == true ]] || fail 'Automatic publishing is off.'; mode=--publish ;;
  *) fail 'Unexpected workflow event or operation.' ;;
esac

# Only pass strictly validated, single-line configuration values to later steps.
if [[ ${1:-} == --configure ]]; then
  [[ -n ${PORTFOLIO_AWS:-} ]] || fail 'Add the PORTFOLIO_AWS Actions secret. See DEPLOYMENT.md.'
  config=$(jq -sce 'if length == 1 then .[0] else error("expected one object") end |
    select(type == "object" and all(.[]; type == "string" and (test("[[:cntrl:]]") | not)))' \
    <<< "$PORTFOLIO_AWS" 2>/dev/null) || fail 'Invalid PORTFOLIO_AWS configuration.'
  SITE_ACCOUNT=$(jq -er .account <<< "$config")
  SITE_REGION=$(jq -er .region <<< "$config")
  SITE_BUCKET=$(jq -er .bucket <<< "$config")
  SITE_DISTRIBUTION=$(jq -er .distribution <<< "$config")
  SITE_PATH=$(jq -er .path <<< "$config")
fi
[[ ${SITE_ACCOUNT:-} =~ ^[0-9]{12}$ && ${SITE_REGION:-} =~ ^[a-z]{2}(-[a-z]+)+-[1-9][0-9]*$ &&
   ${SITE_BUCKET:-} =~ ^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$ &&
   ${SITE_DISTRIBUTION:-} =~ ^[A-Z0-9]+$ && ${SITE_PATH+x} == x &&
   $SITE_PATH =~ ^(/[a-zA-Z0-9_.-]+)*$ && ! $SITE_PATH =~ /[.]{1,2}(/|$) ]] ||
  fail 'Invalid or missing target configuration.'
if [[ ${1:-} == --configure ]]; then
  for key in SITE_ACCOUNT SITE_REGION SITE_BUCKET SITE_DISTRIBUTION SITE_PATH; do
    if [[ -n ${!key} ]]; then printf '::add-mask::%s\n' "${!key}"; fi
    printf '%s=%s\n' "$key" "${!key}" >> "$GITHUB_ENV"
  done
  printf 'account=%s\nregion=%s\n' "$SITE_ACCOUNT" "$SITE_REGION" >> "$GITHUB_OUTPUT"
  exit 0
fi
[[ ${1:-} == "$mode" ]] || fail 'Operation does not match the workflow request.'

# Re-check the active CloudFront alias, default origin and path. No cache invalidations.
aws cloudfront get-distribution --id "$SITE_DISTRIBUTION" \
  --query Distribution.DistributionConfig --output json |
  jq -e --arg bucket "$SITE_BUCKET" --arg region "$SITE_REGION" --arg path "$SITE_PATH" '
    . as $config | .Enabled == true and
    any(.Aliases.Items[]?; . == "yahavcorcos.com" or . == "www.yahavcorcos.com") and
    any(.Origins.Items[]?;
      .Id == $config.DefaultCacheBehavior.TargetOriginId and (.OriginPath // "") == $path and
      (.DomainName as $domain |
       ["s3", "s3.\($region)", "s3-\($region)", "s3.dualstack.\($region)",
        "s3-website.\($region)", "s3-website-\($region)"] |
       any(.[]; $domain == "\($bucket).\(.).amazonaws.com")))
  ' >/dev/null || fail 'The active CloudFront origin does not match the portfolio.'
if [[ $mode == --check ]]; then
  echo 'Verified AWS sign-in and the portfolio origin. No S3 requests made.'
  exit 0
fi

[[ -s build/index.html && -s build/asset-manifest.json && -d build/static/js ]] ||
  fail 'Incomplete build.'
[[ -z $(find build -type l -print -quit) ]] || fail 'Unexpected symlink in build.'
assets=$(jq -er '
  select((.files | type == "object" and length > 0) and
         (.entrypoints | type == "array" and length > 0)) |
  [.entrypoints[], .files[]] |
  select(all(.[]; type == "string" and length > 0 and
    (test("[[:cntrl:]]|(^|/)[.]{1,2}(/|$)") | not))) | .[]
' build/asset-manifest.json) || fail 'Invalid or empty build manifest.'
while IFS= read -r entry; do
  [[ -f build/${entry#/} && -s build/${entry#/} ]] || fail 'Missing build asset.'
done <<< "$assets"

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
index=(--bucket "$SITE_BUCKET" --key "${SITE_PATH#/}${SITE_PATH:+/}index.html" --expected-bucket-owner "$SITE_ACCOUNT")
etag=$(aws s3api get-object "${index[@]}" --query ETag --output text "$tmp/old")
[[ -n $etag ]] && grep -qi 'yahav' "$tmp/old" && grep -q 'static/' "$tmp/old" ||
  fail 'The existing page does not appear to be the portfolio.'

# Keep the previous hashed assets for cached pages. Switch HTML only after all uploads.
target="s3://$SITE_BUCKET$SITE_PATH"
aws s3 sync build/static/ "$target/static/" --size-only --only-show-errors \
  --cache-control 'public,max-age=31536000,immutable'
# Browsers must revalidate mutable paths. Keep the shared cache lifetime
# short without paying for an invalidation or deleting previous releases.
refresh="public,max-age=0,s-maxage=1,must-revalidate"
aws s3 cp build/ "$target/" --recursive --exclude 'static/*' --exclude index.html \
  --cache-control "$refresh" --only-show-errors
aws s3api put-object "${index[@]}" --body build/index.html --if-match "$etag" \
  --content-type 'text/html; charset=utf-8' --cache-control "$refresh" >/dev/null
aws s3api get-object "${index[@]}" "$tmp/new" >/dev/null
cmp -s build/index.html "$tmp/new" || fail 'The S3 homepage did not match the tested build.'
echo 'Verified the new homepage in S3. CloudFront will refresh cached pages on expiry.'
