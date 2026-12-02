# Login Audit Checklist Form - Help Guide

## Purpose

This checklist records a review of a system's login and authentication controls. It is completed by an IT or security team member, or an external auditor, when checking that credentials, password policy, multi-factor authentication, session handling, and login logging are working as expected. It collects the audit date, the system under review, the auditor's name, a yes/no/N/A answer for each control, any findings, and the follow-up actions and owner.

## How to Complete This Form

1. Enter the audit date, the name of the system being reviewed, and your name as the auditor.
2. Work through the control items in order. Answer Yes if the control is in place and working, No if there is a gap, or N/A if it does not apply to this system.
3. For every item not marked Yes, describe the finding and its location in Findings Summary.
4. List the follow-up actions needed, assign an owner, and set a due date.
5. Choose the overall result and sign the form to confirm the audit is complete and accurate. Do not mark a clean Pass if any item remains open.

## Field-by-Field Explanation

* **Audit Date** (date, required): When the audit was performed.
* **System Name** (text, required): The system whose login controls are being audited.
* **Auditor Name** (text, required): Your name.
* **Unique Accounts Are Enforced** (select_one, required): No shared credentials in use.
* **Password Policy Is Adequate** (select_one, required): Length, complexity, and rotation requirements.
* **Multi-Factor Authentication Is Enabled** (select_one, required): MFA on privileged and remote logins.
* **Account Lockout Is Configured** (select_one, required): Lockout or delay after repeated failures.
* **Idle Sessions Time Out** (select_one, required): Sessions end after inactivity.
* **Passwords Are Stored Securely** (select_one, required): Strong salted hashing, never plaintext.
* **Logins Are Logged and Retained** (select_one, required): Login activity is recorded and kept.
* **Login Logs Are Reviewed** (select_one, required): Logs reviewed on a defined schedule.
* **Account Lifecycle Is Managed** (select_one, required): Accounts created and removed promptly.
* **Failed Login Alerts Exist** (select_one, required): Alerts on repeated failed attempts.
* **Findings Summary** (text, optional): Items not marked Yes, with details.
* **Follow-up Actions** (text, optional): Corrective actions required.
* **Follow-up Owner** (text, optional): Person responsible for the actions.
* **Follow-up Due Date** (date, optional): When actions should be completed.
* **Overall Result** (select_one, required): Pass, Pass with Conditions, or Fail.
* **Auditor Signature** (text, required): Typed name confirming the audit.

## Before Publishing

- This checklist is a general review aid, not a substitute for a formal security assessment, penetration test, or compliance audit, and completing it does not certify compliance with standards such as SOC 2, ISO 27001, or PCI DSS. Say so on the page.
- Review the checklist items against your organization's actual security policies and any regulations that apply to your systems, and adjust items before publishing.
- Remind auditors never to record passwords, tokens, or secrets in the findings fields.
- Every No item should have a follow-up action, an owner, and a due date before the audit is closed out.
