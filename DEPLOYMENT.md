# Publishing yahavcorcos.com

**Merging this setup does not enable publishing.** The workflow has three ways to run. Use the [Portfolio workflow](https://github.com/ycorcos1/Portfolio/actions/workflows/portfolio.yml) on `master`.

| Trigger | Result |
| --- | --- |
| Pull request into master or ordinary push to master | Build, Chrome tests and simulated AWS checks. No AWS credentials. |
| Run workflow → Check AWS | Run the tests, sign in with GitHub OIDC and check the active CloudFront origin. The session has no S3 access. |
| Run workflow → Publish once | After the tests pass, publish the tested build to S3. No change to automatic publishing. |
| Push or merge into master with `PORTFOLIO_AUTO_DEPLOY=true` | After the tests pass, publish the tested build to S3. |

These jobs run only while the repository is public. A CloudFront cache refresh is never requested. The previous homepage may stay visible until [cached content expires](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html). Review [S3 request and storage charges](https://aws.amazon.com/s3/pricing/) before publishing. Old files remain in S3. Only publishing runs store a GitHub build artifact, with one-day retention.

## Connect AWS once

1. In the AWS account that owns the site, open [CloudShell](https://console.aws.amazon.com/cloudshell/home). Use an identity authorized to list CloudFront distributions, inspect IAM roles and OIDC providers and create a scoped role, inline policy and GitHub provider if needed. Review [the setup script](scripts/ci/setup_aws.py) before running it.
2. Run this in CloudShell. The URL is pinned to the [reviewed setup script](https://github.com/ycorcos1/Portfolio/blob/c27bc7a57a27290b466eda874c29a33652924b80/scripts/ci/setup_aws.py). If the origin hostname does not indicate the bucket region, the script asks for the AWS region code shown in S3.

```bash
f=$(mktemp) &&
curl -fsSL https://raw.githubusercontent.com/ycorcos1/Portfolio/c27bc7a57a27290b466eda874c29a33652924b80/scripts/ci/setup_aws.py -o "$f" &&
python3 "$f"
```

3. Check the detected bucket and path. Type `SETUP` only when they match the existing site. The script queries CloudFront and IAM. It never writes to S3, changes CloudFront, or creates access keys. It stops if the default origin is ambiguous, uses a custom hostname, or an existing role or provider conflicts.
4. Copy just the printed line of JSON into a [new repository Actions secret](https://github.com/ycorcos1/Portfolio/settings/secrets/actions/new) called `PORTFOLIO_AWS`. This contains resource identifiers only. Keep it out of public issues, logs and commits.
5. Choose **Run workflow → master → Check AWS → Run workflow**. Wait for the green check. This tests OIDC and the configured origin. S3 access is first exercised during a release.

### What the role can do

[GitHub OIDC](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws) provides short-lived credentials. The trust policy restricts `YahavPortfolioPublisher` to this repository and owner by ID, the `master` ref and the workflow name `Portfolio`. It accepts both GitHub subject formats for this specific owner, repository and branch. The provider is shared infrastructure and is reused if present.

The role can read one distribution, read the current index, list the site's static prefix and write static assets and specific public files within the origin path. It can cancel incomplete multipart uploads. It has no delete, invalidation, DNS or IAM administration permissions. Review who may push to master and change workflows. Require reviewed pull requests if only merges should deploy. A direct push also counts when automation is enabled.

## First publication

Check the public build values in [Actions variables](https://github.com/ycorcos1/Portfolio/settings/variables/actions). Only set values intended for visitors. The contact form needs `REACT_APP_EMAILJS_SERVICE_ID`, `REACT_APP_EMAILJS_TEMPLATE_ID` and `REACT_APP_EMAILJS_PUBLIC_KEY`. LinkedIn and a direct email link remain available. Public overrides for the default address and employer are `REACT_APP_CONTACT_EMAIL` and `REACT_APP_CURRENT_EMPLOYER`.

To publish, select **Publish once** on the same workflow. The job rejects stale commits and verifies the distribution again. It uploads the tested static assets first, followed by public files, and replaces `index.html` last only if its original ETag still matches. It reads the new index back and compares it to the tested build. The old bundles stay available to cached pages. The deployment verifies that the manifest includes only existing, nonempty files, including the generated PDF and social cards. Browsers revalidate the homepage and other unversioned files. The shared cache lifetime requested for these files is one second, subject to the CloudFront cache policy and any previous cached responses. Versioned static files remain immutable for one year.

Only after a successful first publication, if recurring S3 writes are authorized, add the repository **variable** `PORTFOLIO_AUTO_DEPLOY` with value `true`. Leave it unset for manual releases only. The earlier `AWS_DEPLOY_ENABLED` variable is ignored.

## Recovery and removal

- To stop automatic releases, remove `PORTFOLIO_AUTO_DEPLOY`. This does not interrupt a running release. Removing the secret also prevents new manual runs from loading the target.
- If an upload failed before the HTML switch, the previous homepage remains. On a conditional write failure, check for another deployment. To roll back an already published build, revert the change on master and publish that tested revision. New uploads use S3 requests.
- To revoke AWS access, remove the `PublishPortfolio` inline policy from the dedicated role and remove the role. Leave the shared GitHub provider in place if other workflows use it.
- Test locally with `python3 -B scripts/ci/test_setup_aws.py` and `bash scripts/ci/test-deploy.sh`. Both use simulated services.
