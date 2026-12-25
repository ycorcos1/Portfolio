#!/usr/bin/env bash
set -euo pipefail
script="$PWD/scripts/ci/deploy.sh"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"

# Every invocation is intercepted here, including when a real CLI is installed.
cat > aws <<'FAKE'
#!/usr/bin/env bash
set -eu
echo "$*" >> calls
case "$1 $2" in
  'cloudfront get-distribution')
    cat <<JSON
{
  "Aliases": {"Items": ["${ALIAS:-www.yahavcorcos.com}"]},
  "DefaultCacheBehavior": {"TargetOriginId": "site"},
  "Origins": {"Items": [{
    "Id": "site", "OriginPath": "${PREFIX:-}",
    "DomainName": "example-site.s3.us-east-1.amazonaws.com"
  }]}
}
JSON
    ;;
  's3 sync') [[ ${FAIL_SYNC:-} != yes ]] ;;
  's3 cp'|'cloudfront create-invalidation') ;;
  *) exit 1 ;;
esac
FAKE
chmod +x aws
export PATH="$tmp:$PATH"
[[ $(command -v aws) == "$tmp/aws" ]]
export GITHUB_REPOSITORY=ycorcos1/Portfolio GITHUB_REF=refs/heads/master GITHUB_EVENT_NAME=push
export AWS_DEPLOY_ENABLED=true AWS_REGION=us-east-1 AWS_ROLE_ARN=arn:aws:iam::123456789012:role/Test
export CLOUDFRONT_DISTRIBUTION_ID=EEXAMPLE S3_BUCKET=example-site

blocked() {
  : > calls
  if env "$@" bash "$script" --publish 2> error.log; then
    echo "Expected release to stop for $*" >&2
    exit 1
  fi
  if grep -Eq '^s3 |^cloudfront create-invalidation' calls; then
    echo "Unexpected write for $*" >&2
    exit 1
  fi
}

bash "$script" --check
[[ ! -s calls ]]
blocked # no build
mkdir -p build/static/js
echo html > build/index.html
echo '{"entrypoints":["static/js/main.hash.js"]}' > build/asset-manifest.json
blocked # missing JS
echo js > build/static/js/main.hash.js
blocked AWS_DEPLOY_ENABLED=false
blocked GITHUB_EVENT_NAME=pull_request
blocked GITHUB_REF=refs/heads/feature
blocked GITHUB_REPOSITORY=other/Portfolio
blocked AWS_ROLE_ARN=
blocked CLOUDFRONT_DISTRIBUTION_ID=
blocked S3_BUCKET=another-site
blocked ALIAS=other.example.org
blocked PREFIX=/other

: > calls
if FAIL_SYNC=yes bash "$script" --publish; then exit 1; fi
[[ $(wc -l < calls) == 2 ]]
grep -q '^s3 sync ' calls

: > calls
bash "$script" --publish
mapfile -t log < calls
[[ ${#log[@]} == 5 ]]
[[ ${log[0]} == "cloudfront get-distribution --id EEXAMPLE "* ]]
[[ ${log[1]} == "s3 sync build/static/ s3://example-site/static/ "* ]]
[[ ${log[2]} == "s3 cp build/ s3://example-site/ "*'--exclude static/* --exclude index.html'* ]]
[[ ${log[3]} == "s3 cp build/index.html s3://example-site/index.html "* ]]
[[ ${log[4]} == "cloudfront create-invalidation --distribution-id EEXAMPLE --paths /*" ]]
if grep -q -- '--delete' calls; then exit 1; fi
echo 'Release safeguards and upload order passed.'
