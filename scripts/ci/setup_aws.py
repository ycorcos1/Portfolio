"""Run once in AWS CloudShell. Creates the GitHub trust and scoped role only."""
import json
import re
import sys
import time

ISSUER = "token.actions.githubusercontent.com"
AUDIENCE = "sts.amazonaws.com"
ROLE = "YahavPortfolioPublisher"
POLICY = "PublishPortfolio"
DOMAINS = {"yahavcorcos.com", "www.yahavcorcos.com"}
ROOT_FILES = (
    "index.html", "asset-manifest.json", "manifest.json", "robots.txt",
    "favicon.ico", "apple-touch-icon.png", "favicon-16x16.png", "favicon-32x32.png",
    "android-chrome-192x192.png", "android-chrome-512x512.png",
)


def require(ok, message):
    if not ok:
        raise ValueError(message)


def discover(pages, account):
    """Match the site's active default origin. Never infer a bucket from its name alone."""
    found = []
    for page in pages:
        for dist in page["DistributionList"].get("Items", []):
            if not dist["Enabled"] or dist.get("Staging"):
                continue
            names = DOMAINS.intersection(dist.get("Aliases", {}).get("Items", []))
            if not names:
                continue
            target = dist["DefaultCacheBehavior"]["TargetOriginId"]
            for origin in dist["Origins"]["Items"]:
                if origin["Id"] != target:
                    continue
                match = re.fullmatch(
                    r"([a-z0-9][a-z0-9.-]{1,61}[a-z0-9])\.s3(?:-website)?"
                    r"(?:[.-](?:dualstack\.)?([a-z]{2}(?:-[a-z]+)+-[1-9][0-9]*))?\.amazonaws\.com",
                    origin["DomainName"])
                if not match:
                    continue
                path = origin.get("OriginPath", "")
                require(re.fullmatch(r"(?:/[a-zA-Z0-9_.-]+)*", path) and
                        not {".", ".."}.intersection(path.split("/")), "Unsupported S3 origin path.")
                require(dist["ARN"] == f"arn:aws:cloudfront::{account}:distribution/{dist['Id']}",
                        "Unexpected distribution owner.")
                found.append(dict(account=account, distribution=dist["Id"], bucket=match[1],
                                  region=match[2], path=path))
    require(len(found) == 1, "Expected one active S3 origin for yahavcorcos.com. Check the AWS account and aliases.")
    site = found[0]
    if not site["region"]:
        # A global S3 hostname carries no location. Keep setup free of S3 API requests.
        print("The origin uses a global S3 address. Find the bucket's AWS Region in the S3 console.")
        region = input(f"Enter the region code for {site['bucket']} (for example us-east-2): ").strip()
        require(re.fullmatch(r"[a-z]{2}(?:-[a-z]+)+-[1-9][0-9]*", region), "Expected an AWS region code.")
        site["region"] = region
    return site


def policies(site):
    account = site["account"]
    provider = f"arn:aws:iam::{account}:oidc-provider/{ISSUER}"
    branch = "refs/heads/master"
    claims = {
        "aud": AUDIENCE,
        "sub": [f"repo:ycorcos1/Portfolio:ref:{branch}",
                f"repo:ycorcos1@110262882/Portfolio@1036300775:ref:{branch}"],
        "repository_id": "1036300775", "repository_owner_id": "110262882",
        "ref": branch, "workflow": "Portfolio",
    }
    trust = {"Version": "2012-10-17", "Statement": [{
        "Effect": "Allow", "Principal": {"Federated": provider},
        "Action": "sts:AssumeRoleWithWebIdentity",
        "Condition": {"StringEquals": {f"{ISSUER}:{k}": v for k, v in claims.items()}}
    }]}
    bucket = f"arn:aws:s3:::{site['bucket']}"
    prefix = site["path"].lstrip("/") + "/" if site["path"] else ""
    root = bucket + "/" + prefix
    owner = {"StringEquals": {"s3:ResourceAccount": account}}
    permissions = {"Version": "2012-10-17", "Statement": [
        {"Effect": "Allow", "Action": "cloudfront:GetDistribution",
         "Resource": f"arn:aws:cloudfront::{account}:distribution/{site['distribution']}"},
        {"Effect": "Allow", "Action": "s3:ListBucket", "Resource": bucket,
         "Condition": {"StringEquals": {"s3:ResourceAccount": account, "s3:prefix": prefix + "static/"}}},
        {"Effect": "Allow", "Action": "s3:GetObject", "Resource": root + "index.html", "Condition": owner},
        {"Effect": "Allow", "Action": "s3:PutObject",
         "Resource": [root + name for name in (*ROOT_FILES, "static/*")], "Condition": owner},
        {"Effect": "Allow", "Action": "s3:AbortMultipartUpload",
         "Resource": root + "static/*", "Condition": owner},
    ]}
    return provider, trust, permissions


def setup(iam, site):
    provider, trust, permissions = policies(site)
    try:
        identity = iam.get_open_id_connect_provider(OpenIDConnectProviderArn=provider)
    except iam.exceptions.NoSuchEntityException:
        identity = None
    if identity is not None:
        require(AUDIENCE in identity["ClientIDList"], "Existing GitHub provider lacks the STS audience. No change made.")

    try:
        existing = iam.get_role(RoleName=ROLE)["Role"]
    except iam.exceptions.NoSuchEntityException:
        existing = None
    if existing is not None:
        require(existing["Arn"] == f"arn:aws:iam::{site['account']}:role/{ROLE}"
                and existing["AssumeRolePolicyDocument"] == trust
                and iam.list_role_policies(RoleName=ROLE)["PolicyNames"] == [POLICY]
                and not iam.list_attached_role_policies(RoleName=ROLE)["AttachedPolicies"]
                and iam.get_role_policy(RoleName=ROLE, PolicyName=POLICY)["PolicyDocument"] == permissions
                and identity is not None, "Existing role or provider differs. Refusing to modify it.")
        print("The matching role and provider already exist.")
        return True

    print(f"Will create IAM role {ROLE} for ycorcos1/Portfolio, master branch, Portfolio workflow.")
    print("GitHub identity provider:", "reuse existing" if identity else "create for AWS STS")
    print("The role may inspect this distribution, read index.html, list static assets and write site files.")
    print("No object deletion or CloudFront changes. Setup does not publish the site.")
    if input("Type SETUP to create this access: ").strip() != "SETUP":
        print("Stopped without changing AWS.")
        return False

    if identity is None:
        created = iam.create_open_id_connect_provider(Url="https://" + ISSUER, ClientIDList=[AUDIENCE])
        require(created["OpenIDConnectProviderArn"] == provider, "Unexpected provider ARN.")
    iam.create_role(RoleName=ROLE, Description="GitHub Actions publisher for yahavcorcos.com",
                    AssumeRolePolicyDocument=json.dumps(trust))
    for attempt in range(5):
        try:
            iam.put_role_policy(RoleName=ROLE, PolicyName=POLICY, PolicyDocument=json.dumps(permissions))
            break
        except iam.exceptions.NoSuchEntityException:
            if attempt == 4:
                raise
            time.sleep(2 ** attempt)
    return True


def main():
    import boto3
    account = boto3.client("sts").get_caller_identity()["Account"]
    pages = boto3.client("cloudfront").get_paginator("list_distributions").paginate()
    site = discover(pages, account)
    print(f"Existing target: s3://{site['bucket']}{site['path']}/ via {site['distribution']}")
    print("S3 region:", site["region"])
    if setup(boto3.client("iam"), site):
        print("Save this one line as repository Actions secret PORTFOLIO_AWS:")
        print(json.dumps(site, separators=(",", ":")))
        print("https://github.com/ycorcos1/Portfolio/settings/secrets/actions/new")


if __name__ == "__main__":
    try:
        main()
    except (EOFError, KeyboardInterrupt):
        sys.exit("Setup interrupted.")
    except Exception as err:
        sys.exit("Setup stopped: " + str(err))
