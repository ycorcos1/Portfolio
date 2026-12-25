#!/usr/bin/env bash
set -euo pipefail

fail() { echo "Release stopped. $*" >&2; exit 1; }

[[ ${AWS_DEPLOY_ENABLED:-} == true && ${GITHUB_EVENT_NAME:-} == push &&
   ${GITHUB_REPOSITORY:-} == ycorcos1/Portfolio && ${GITHUB_REF:-} == refs/heads/master ]] ||
  fail 'This is not an enabled production push.'

for key in AWS_REGION AWS_ROLE_ARN S3_BUCKET CLOUDFRONT_DISTRIBUTION_ID; do
  [[ -n ${!key:-} ]] || fail "Missing $key."
done
[[ $S3_BUCKET =~ ^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$ ]] || fail 'Expected a bare S3 bucket name.'
[[ $CLOUDFRONT_DISTRIBUTION_ID =~ ^[A-Z0-9]+$ ]] || fail 'Invalid distribution ID.'
[[ $AWS_ROLE_ARN =~ ^arn:aws:iam::[0-9]{12}:role/.+$ ]] || fail 'Invalid role ARN.'

case ${1:-} in
  --check) exit 0 ;;
  --publish) ;;
  *) fail 'Expected --check or --publish.' ;;
esac

[[ -s build/index.html && -s build/asset-manifest.json && -d build/static/js ]] ||
  fail 'Incomplete build.'
jq -e '.entrypoints | length > 0' build/asset-manifest.json >/dev/null || fail 'Missing entrypoints.'
while read -r entry; do
  [[ -s build/$entry ]] || fail "Missing entrypoint $entry."
done < <(jq -r '.entrypoints[]' build/asset-manifest.json)

# Check the actual default origin and alias before touching the bucket.
aws cloudfront get-distribution --id "$CLOUDFRONT_DISTRIBUTION_ID" \
  --query Distribution.DistributionConfig --output json |
  jq -e --arg bucket "$S3_BUCKET" --arg region "$AWS_REGION" '
    . as $config |
    any(.Aliases.Items[]?; . == "yahavcorcos.com" or . == "www.yahavcorcos.com") and
    any(.Origins.Items[]?;
      .Id == $config.DefaultCacheBehavior.TargetOriginId and (.OriginPath // "") == "" and
      (.DomainName as $domain |
       ["s3", "s3.\($region)", "s3-\($region)", "s3-website.\($region)", "s3-website-\($region)"] |
       any(.[]; $domain == "\($bucket).\(.).amazonaws.com")))
  ' >/dev/null || fail 'The domain or default S3 origin does not match the portfolio.'

# Preserve content-hashed files that may still be referenced by open tabs.
target="s3://$S3_BUCKET"
aws s3 sync build/static/ "$target/static/" --size-only --only-show-errors \
  --cache-control 'public,max-age=31536000,immutable'
aws s3 cp build/ "$target/" --recursive --exclude 'static/*' --exclude index.html \
  --cache-control 'no-cache' --only-show-errors
aws s3 cp build/index.html "$target/index.html" --content-type 'text/html; charset=utf-8' \
  --cache-control 'no-cache' --only-show-errors
aws cloudfront create-invalidation --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" --paths '/*'
