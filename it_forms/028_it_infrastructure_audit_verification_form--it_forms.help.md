# IT Infrastructure Audit Verification Form - Help Guide

## Purpose
This form is used by an IT team to verify the current state of an organization's IT infrastructure as part of an audit. An IT administrator or systems engineer completes it to record hosting, virtualization, backup, disaster recovery, monitoring, compliance, and patching status. It collects the information an auditor needs to review the environment and to note where remediation may be required.

## How To Complete This Form
To complete this form, follow these steps:

1. Describe the current state of the infrastructure in the status summary.
2. Select where systems are hosted and how servers run.
3. Describe network segmentation and firewall protection.
4. Enter the date of the last backup and how often backups are taken.
5. Answer whether a disaster recovery plan and system monitoring are in place, and describe them.
6. Select any compliance frameworks the organization aims to meet.
7. Describe the security patch status and any decommissioning process.
8. Note any recent infrastructure changes.
9. Enter the verification date and the name and role of the person verifying the information.
10. Add any comments, then review before submitting.

## Field-by-Field Explanation

* **Infrastructure Status Summary (text, required)**: Briefly describe the current state of your IT infrastructure.
* **Hosting Environment (select multiple, required)**: Where your systems are hosted, such as AWS, Azure, Google Cloud, on-premises, or a hybrid.
* **Virtualization (select one, required)**: How your servers run: Virtual, Physical, No Virtualization, or Mixed.
* **Network Segments (text, optional)**: How the network is segmented, such as separate zones for web, database, and internal users.
* **Firewall Protection (text, optional)**: The firewalls or security appliances protecting the network.
* **Date of Last Backup (date, required)**: The most recent date on which backups were completed.
* **Backup Frequency (select one, required)**: How often backups are taken: Daily, Weekly, Monthly, or No Backups.
* **Disaster Recovery Plan (select one, required)**: Whether a documented disaster recovery plan is in place: Yes, No, or In Development.
* **Disaster Recovery Details (text, optional)**: A brief description of the recovery plan and target recovery time.
* **System Monitoring (select one, required)**: Whether systems are actively monitored: Yes, No, or Partial.
* **Monitoring Details (text, optional)**: The monitoring tools used and what they cover.
* **Compliance Frameworks (select multiple, optional)**: The frameworks the organization aims to meet, such as GDPR or ISO 27001. These are self-reported, not certifications.
* **Security Patch Status (text, required)**: How security patches are applied, including frequency and any outstanding items.
* **Decommissioning Process (select one, optional)**: Whether there is a process for retiring old hardware or systems: Yes, No, or Partial.
* **Notable Changes (text, optional)**: Recent infrastructure changes that should be recorded in the audit.
* **Verification Date (date, required)**: The date this audit verification is completed.
* **Verified By (text, required)**: Name and role of the person verifying the information.
* **Comments (text, optional)**: Anything else the audit team should know.

## Tips
- Verify the backup date and patch status with the actual systems before answering — an audit depends on accurate facts.
- Describe disaster recovery and monitoring in concrete terms rather than yes/no answers alone.
- Do not select compliance frameworks unless the organization genuinely aims to meet them.
- Have the responsible person confirm the answers before the verification date is entered.

## Before publishing
Before you publish this form, review the following:

- **Self-reported data**: This form records the IT team's own statements about the environment. It does not certify that any control is effective or that any standard is met — an auditor must verify claims against evidence.
- **Compliance claims**: Selecting a framework in the Compliance Frameworks field means the organization aims to meet it, not that it is certified. Certification can only be granted by an accredited external auditor.
- **Sensitive infrastructure details**: Answers about firewalls, patching, and network design are security-sensitive. Store the form responses securely, restrict access to staff who need them, and do not expose them publicly.
- **Audit trail**: Keep the completed form as part of the audit record, including the verification date and the name of the person who completed it.
