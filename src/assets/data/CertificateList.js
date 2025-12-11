// src/assets/data/CertificateList.js
import aws_cp_badge from "../images/etc/certs/aws-cp-badge.jpg";
import aws_cp_cert from "../images/etc/certs/aws-cp-cert.pdf";

// status: "completed" | "in-progress"
// Optional fields: verifyUrl (for completed), planned (for in-progress)
export const CertificateList = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    status: "completed",
    badge: aws_cp_badge,
    verifyUrl: aws_cp_cert,
    issued: "Sept 2023",
  },
];
