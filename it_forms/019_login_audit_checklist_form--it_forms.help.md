# Login Audit Checklist Form - Help Guide

## Purpose
This checklist helps IT auditors document a review of login controls for a specific system or application. It is used during periodic security audits to verify authentication settings, account hygiene, and log review so gaps can be tracked and remediated. The form gathers auditor identity, scope, yes/no control checks, log review status, findings, follow-up actions, and an overall result.

## How To Complete This Form
1. Enter your name, the audit date, the system or application being audited, and the responsible department or team.
2. Answer each control question honestly based on the current configuration: MFA enforcement, password policy, failed-login monitoring, inactive account handling, and log review.
3. Summarize any findings, list required follow-up actions with owners and dates, select the overall audit status, and submit.

## Field-by-Field Explanation
* **Auditor Name** (`auditor_name`, text, required): Who performed the audit.
* **Audit Date** (`audit_date`, date, required): When the audit was conducted.
* **System or Application Audited** (`system_name`, text, required): The in-scope system.
* **Department or Team** (`department`, text, optional): Owner of the system.
* **Is multi-factor authentication enabled for all users?** (`mfa_enabled`, select_one, required): Whether MFA is enforced.
* **Has the password policy been reviewed for strength requirements?** (`password_policy_reviewed`, select_one, required): Whether policy requirements were checked.
* **Is failed-login monitoring and lockout in place?** (`failed_login_monitoring`, select_one, required): Whether failures are logged and acted on.
* **Are inactive accounts disabled or removed?** (`inactive_account_handling`, select_one, required): Handling of stale or terminated accounts.
* **Have login logs been reviewed for anomalies?** (`log_review_status`, select_one, required): Outcome of log review.
* **Summary of Findings** (`findings_summary`, text, optional): Gaps or risks found.
* **Required Follow-Up Actions** (`follow_up_actions`, text, optional): Corrective steps, owners, due dates.
* **Overall Audit Status** (`audit_status`, select_one, required): Pass, Pass with issues, or Fail.

## Before publishing
Align the checklist items with your organization's actual authentication standards and the specific system in scope; update the options if your environment uses alternative controls such as single sign-on, biometrics, or privileged access management. This form documents an internal review; it does not itself remediate findings and does not certify compliance with any framework such as SOC 2, ISO 27001, or NIST 800-63 unless that determination is made through your formal assessment process. Ensure completed audits are stored securely, access is restricted to authorized personnel, and any credentials, screenshots, or log excerpts attached through other channels are handled separately from this form. Schedule the next review date based on your audit cadence.
