#!/usr/bin/env bash
set -euo pipefail
script="$PWD/scripts/ci/deploy.sh"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"

# Intercept every AWS call, even if a real CLI is installed.
cat > aws <<'FAKE'
#!/usr/bin/env bash
set -eu
echo "$*" >> calls
case "$1 $2" in
  'cloudfront get-distribution')
    cat <<JSON
{
  "Enabled": ${ENABLED:-true},
  "Aliases": {"Items": ["${ALIAS:-www.yahavcorcos.com}"]},
  "DefaultCacheBehavior": {"TargetOriginId": "site"},
  "Origins": {"Items": [{
    "Id": "site", "OriginPath": "${PREFIX:-}",
    "DomainName": "example-site.s3.us-east-1.amazonaws.com"
  }]}
}
JSON
    ;;
  's3api get-object')
    if [[ -e published ]]; then
      cp published "${!#}"
    else
      echo "${PAGE:-Yahav static/}" > "${!#}"
      echo '"existing"'
    fi ;;
  's3 sync') [[ ${FAIL_SYNC:-} != yes ]] ;;
  's3 cp') ;;
  's3api put-object')
    [[ $* == *'--if-match "existing"'* ]]
    cp build/index.html published ;;
  *) exit 1 ;;
esac
FAKE
chmod +x aws
export PATH="$tmp:$PATH"
[[ $(command -v aws) == "$tmp/aws" ]]
export GITHUB_REPOSITORY=ycorcos1/Portfolio GITHUB_REF=refs/heads/master GITHUB_EVENT_NAME=push
export GITHUB_OUTPUT="$tmp/outputs" GITHUB_ENV="$tmp/environment" AUTO_DEPLOY=true OPERATION=""
export PORTFOLIO_AWS='{"account":"123456789012","region":"us-east-1","bucket":"example-site","distribution":"EEXAMPLE","path":""}'
bash "$script" --configure >/dev/null
while IFS= read -r setting; do export "$setting"; done < "$GITHUB_ENV"
[[ ! -s calls && $SITE_ACCOUNT == 123456789012 && $SITE_PATH == "" ]]
grep -qx 'account=123456789012' "$GITHUB_OUTPUT"
grep -qx 'region=us-east-1' "$GITHUB_OUTPUT"
if PORTFOLIO_AWS=$(jq -c '.region="us-east--1"' <<< "$PORTFOLIO_AWS") bash "$script" --configure 2>/dev/null; then exit 1; fi
if PORTFOLIO_AWS='' bash "$script" --configure 2>/dev/null; then exit 1; fi
if PORTFOLIO_AWS=$(jq -c '.path="/.."' <<< "$PORTFOLIO_AWS") bash "$script" --configure 2>/dev/null; then exit 1; fi

blocked() {
  : > calls
  if env "$@" bash "$script" --publish 2> error.log; then
    echo "Expected release to stop for $*" >&2
    exit 1
  fi
  [[ ! -e published ]]
  if grep -q '^s3' calls; then exit 1; fi
}

blocked # no build
mkdir -p build/static/js
echo html > build/index.html
echo '{"entrypoints":["static/js/main.hash.js"],"files":{"main.js":"/static/js/main.hash.js"}}' > build/asset-manifest.json
blocked # missing JS
echo js > build/static/js/main.hash.js
blocked AUTO_DEPLOY=false
blocked GITHUB_EVENT_NAME=pull_request
blocked GITHUB_REF=refs/heads/feature
blocked GITHUB_REPOSITORY=other/Portfolio
blocked SITE_ACCOUNT=
blocked SITE_REGION=us-east--1
blocked SITE_DISTRIBUTION=
blocked SITE_BUCKET=another-site
blocked ALIAS=other.example.org
blocked ENABLED=false
cp build/asset-manifest.json valid.json
for bad in '{"entrypoints":["static/js/main.hash.js"]}' '{"files":false,"entrypoints":["a"]}' '{"files":{},"entrypoints":["a"]}' '{'; do
  echo "$bad" > build/asset-manifest.json
  blocked
done
cp valid.json build/asset-manifest.json
blocked PREFIX=/other
blocked GITHUB_EVENT_NAME=workflow_dispatch OPERATION='Check AWS'

: > calls
GITHUB_EVENT_NAME=workflow_dispatch OPERATION='Check AWS' AUTO_DEPLOY=false bash "$script" --check
[[ $(wc -l < calls) == 1 ]]
grep -q '^cloudfront get-distribution ' calls

: > calls
if PAGE='Some other static/ site' bash "$script" --publish 2> error.log; then exit 1; fi
[[ $(wc -l < calls) == 2 && ! -e published ]]
grep -q '^s3api get-object ' calls

: > calls
if FAIL_SYNC=yes bash "$script" --publish; then exit 1; fi
[[ $(wc -l < calls) == 3 && ! -e published ]]
grep -q '^s3 sync ' calls

: > calls
bash "$script" --publish
mapfile -t log < calls
[[ ${#log[@]} == 6 ]]
[[ ${log[0]} == "cloudfront get-distribution --id EEXAMPLE "* ]]
[[ ${log[1]} == "s3api get-object --bucket example-site --key index.html "* ]]
[[ ${log[2]} == "s3 sync build/static/ s3://example-site/static/ "* ]]
[[ ${log[3]} == "s3 cp build/ s3://example-site/ "*'--exclude static/* --exclude index.html'* ]]
[[ ${log[4]} == "s3api put-object --bucket example-site --key index.html "* ]]
[[ ${log[5]} == "s3api get-object --bucket example-site --key index.html "* ]]

[[ ${log[2]} == *"--cache-control public,max-age=31536000,immutable"* ]]
for call in "${log[3]}" "${log[4]}"; do
  [[ $call == *"--cache-control public,max-age=0,s-maxage=1,must-revalidate"* ]]
done
rm published
: > calls
GITHUB_EVENT_NAME=workflow_dispatch OPERATION='Publish once' AUTO_DEPLOY=false \
  SITE_PATH=/portfolio PREFIX=/portfolio bash "$script" --publish
grep -q 's3://example-site/portfolio/static/' calls
grep -q 'put-object --bucket example-site --key portfolio/index.html ' calls
if grep -Eq -- '--delete|create-invalidation' calls; then exit 1; fi
echo 'Release safeguards and upload order passed.'
