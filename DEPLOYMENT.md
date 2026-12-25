# Publishing yahavcorcos.com

**Publishing starts disabled.** Merging the workflow alone only runs checks. Keep `AWS_DEPLOY_ENABLED` unset unless the AWS account owner has verified costs and authorized ongoing uploads. The workflow creates no buckets, distributions, DNS records or IAM roles.

## What runs

| Event | Checks | AWS access |
| --- | --- | --- |
| Pull request targeting `master` | Build, browser tests and simulated release | None |
| Merge or direct push to `master` | Same checks, with public site settings | Only if enabled and checks pass |
| Other branch push or private repository | None | None |

The workflow uses [standard GitHub-hosted runners](https://docs.github.com/en/billing/concepts/product-billing/github-actions). It disables dependency caching. Only an enabled release stores a build artifact, with one-day retention. Check storage allowances, [S3 storage and request prices](https://aws.amazon.com/s3/pricing/) and [CloudFront invalidation pricing](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PayingForInvalidation.html). Each release requests one wildcard invalidation. Old assets remain in S3 and can accumulate charges. This workflow cannot guarantee a zero AWS bill.

## One-time setup for an authorized release

1. Identify the existing distribution for `yahavcorcos.com` or `www.yahavcorcos.com` and its default origin. The script expects a dedicated S3 bucket, at its root, using a standard S3 or S3 website hostname. Confirm that the existing distribution serves `index.html` on React routes. A custom domain on the origin, an origin group or a path prefix requires reviewing the script first.
2. Review who can push to `master` and change workflows. Require reviewed PRs for `master` if only merges should publish. A direct push can also release.
3. Configure [GitHub OIDC for AWS](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws) with issuer `https://token.actions.githubusercontent.com` and audience `sts.amazonaws.com`. Use a dedicated role with the policies below. Replace the placeholders with the existing resources. Confirm the exact subject for this repository if it uses immutable owner and repository IDs or custom claims. Keep the subject restricted to this repository's `master` branch.
4. Supply the following **repository variables** under Settings → Secrets and variables → Actions → Variables. Never store AWS access keys in the project.

| Variable | Value |
| --- | --- |
| `AWS_ROLE_ARN` | ARN of the dedicated OIDC role |
| `AWS_REGION` | Region of the S3 bucket |
| `S3_BUCKET` | Bare bucket name, without a protocol or path |
| `CLOUDFRONT_DISTRIBUTION_ID` | ID of the distribution, not its hostname |
| `AWS_DEPLOY_ENABLED` | Leave unset for checks only. Set to `true` last, only after authorization. |

Before enabling, copy any existing **public** build settings that should be retained into repository variables. The contact form needs all three of `REACT_APP_EMAILJS_SERVICE_ID`, `REACT_APP_EMAILJS_TEMPLATE_ID` and `REACT_APP_EMAILJS_PUBLIC_KEY`. Otherwise it falls back to LinkedIn and the optional `REACT_APP_CONTACT_EMAIL`. The current employer uses `REACT_APP_CURRENT_EMPLOYER`. These values are visible in the published JavaScript.

### Role trust policy

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": {
      "Federated": "arn:aws:iam::ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com"
    },
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": {
      "StringEquals": {
        "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
        "token.actions.githubusercontent.com:sub": "repo:ycorcos1/Portfolio:ref:refs/heads/master"
      }
    }
  }]
}
```

### Role permissions for this site

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::BUCKET_NAME"
    },
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:AbortMultipartUpload"],
      "Resource": "arn:aws:s3:::BUCKET_NAME/*"
    },
    {
      "Effect": "Allow",
      "Action": ["cloudfront:GetDistribution", "cloudfront:CreateInvalidation"],
      "Resource": "arn:aws:cloudfront::ACCOUNT_ID:distribution/DISTRIBUTION_ID"
    }
  ]
}
```

## Release and recovery

The next push to `master` after activation runs the checks. The release job rejects a stale commit, downloads the tested build, requests temporary credentials and checks the distribution alias and default origin. It uploads hash-named assets first, then public files, then `index.html`. Finally it requests a cache refresh for all paths, including React routes. CloudFront propagation is asynchronous.

To stop future releases, unset `AWS_DEPLOY_ENABLED`. This does not interrupt an upload already in progress. An upload failure before the HTML step leaves the previous entry page in place. A failure after the HTML upload can leave different cached versions visible. Review the failed step and, if publishing remains authorized, rerun the latest workflow after fixing the issue or merge a revert through the same checks. Releasing again also uses AWS requests.

To test without AWS, run `bash scripts/ci/test-deploy.sh` with Bash 4+ and jq. The tests use a temporary fake CLI and fixture files.
