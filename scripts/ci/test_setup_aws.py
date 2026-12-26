"""Offline tests. No AWS credentials, network or third-party modules required."""
import json
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

from setup_aws import AUDIENCE, ISSUER, POLICY, ROLE, ROOT_FILES, discover, policies, setup

ACCOUNT = "123456789012"
SITE = dict(account=ACCOUNT, bucket="example-site", path="/web", distribution="EEXAMPLE", region="us-east-1")


def page(domain="example-site.s3-website-us-east-1.amazonaws.com", path="/web", alias="www.yahavcorcos.com"):
    return {"DistributionList": {"Items": [{
        "Id": "EEXAMPLE", "ARN": f"arn:aws:cloudfront::{ACCOUNT}:distribution/EEXAMPLE",
        "Enabled": True, "Aliases": {"Items": [alias]}, "DefaultCacheBehavior": {"TargetOriginId": "main"},
        "Origins": {"Items": [
            {"Id": "unused", "DomainName": "unrelated.s3.amazonaws.com"},
            {"Id": "main", "DomainName": domain, "OriginPath": path},
        ]},
    }]}}


class Missing(Exception):
    pass


class SetupTests(unittest.TestCase):
    def setUp(self):
        self.iam = Mock()
        self.iam.exceptions.NoSuchEntityException = Missing
        self.iam.get_open_id_connect_provider.side_effect = Missing()
        self.iam.get_role.side_effect = Missing()
        self.provider, self.trust, self.policy = policies(SITE)
        self.iam.create_open_id_connect_provider.return_value = {"OpenIDConnectProviderArn": self.provider}

    def test_only_one_matching_default_origin(self):
        self.assertEqual(discover([page(alias="unrelated.example"), page()], ACCOUNT), SITE)
        with patch("builtins.input", return_value="us-west-2"):
            self.assertEqual(discover([page("example-site.s3.amazonaws.com", "")], ACCOUNT),
                             dict(SITE, region="us-west-2", path=""))
        for value in ("", "us-east--1", "us--east-1", "us-east-01", "us-1"):
            with self.subTest(region=value), patch("builtins.input", return_value=value):
                with self.assertRaises(ValueError):
                    discover([page("example-site.s3.amazonaws.com")], ACCOUNT)
        with self.assertRaises(ValueError):
            discover([page("example-site.s3.us-east--1.amazonaws.com")], ACCOUNT)
        for pages in [[page(alias="other.com")], [page("cdn.example.org")], [page(), page("other.s3.amazonaws.com")],
                      [page(path="/../site")], [page(path="/*")]]:
            with self.assertRaises(ValueError):
                discover(pages, ACCOUNT)

    def test_role_scope_matches_public_build(self):
        conditions = self.trust["Statement"][0]["Condition"]["StringEquals"]
        self.assertEqual(conditions[ISSUER + ":repository_id"], "1036300775")
        self.assertEqual(conditions[ISSUER + ":ref"], "refs/heads/master")
        for sub in conditions[ISSUER + ":sub"]:
            self.assertTrue(sub.endswith(":ref:refs/heads/master"))
            self.assertNotIn("*", sub)
        grants = {g["Action"]: g for g in self.policy["Statement"]}
        self.assertEqual(set(grants), {"cloudfront:GetDistribution", "s3:GetObject", "s3:ListBucket",
                                       "s3:PutObject", "s3:AbortMultipartUpload"})
        self.assertEqual(grants["s3:ListBucket"]["Condition"]["StringEquals"]["s3:prefix"], "web/static/")
        base = "arn:aws:s3:::example-site/web/"
        self.assertEqual(grants["s3:GetObject"]["Resource"], base + "index.html")
        self.assertEqual(set(grants["s3:PutObject"]["Resource"]), {base + n for n in (*ROOT_FILES, "static/*")})
        public = Path(__file__).resolve().parents[2] / "public"
        self.assertEqual({f.name for f in public.iterdir() if f.is_file() and not f.name.startswith(".")} |
                         {"asset-manifest.json"}, set(ROOT_FILES))

    def test_no_changes_without_confirmation(self):
        with patch("builtins.input", return_value=""):
            self.assertFalse(setup(self.iam, SITE))
        self.iam.create_open_id_connect_provider.assert_not_called()
        self.iam.create_role.assert_not_called()

    def test_setup_and_reuse(self):
        with patch("builtins.input", return_value="SETUP"):
            self.assertTrue(setup(self.iam, SITE))
        self.iam.create_open_id_connect_provider.assert_called_once_with(
            Url="https://" + ISSUER, ClientIDList=[AUDIENCE])
        self.assertEqual(json.loads(self.iam.create_role.call_args.kwargs["AssumeRolePolicyDocument"]), self.trust)
        self.assertEqual(json.loads(self.iam.put_role_policy.call_args.kwargs["PolicyDocument"]), self.policy)
        self.iam.get_open_id_connect_provider.side_effect = None
        self.iam.get_open_id_connect_provider.return_value = {"ClientIDList": [AUDIENCE]}
        self.iam.get_role.side_effect = None
        role = {"Arn": f"arn:aws:iam::{ACCOUNT}:role/{ROLE}", "AssumeRolePolicyDocument": self.trust}
        self.iam.get_role.return_value = {"Role": role}
        self.iam.list_role_policies.return_value = {"PolicyNames": [POLICY]}
        self.iam.list_attached_role_policies.return_value = {"AttachedPolicies": []}
        self.iam.get_role_policy.return_value = {"PolicyDocument": self.policy}
        self.assertTrue(setup(self.iam, SITE))
        with self.assertRaises(ValueError):
            setup(self.iam, dict(SITE, bucket="something-else"))
        self.iam.create_role.assert_called_once()
        self.iam.put_role_policy.assert_called_once()


if __name__ == "__main__":
    unittest.main()
