# Security Access Control Request Form - Help Guide
## Purpose
The Security Access Control Request Form is used by employees, contractors, or authorized visitors to request physical or digital access to a restricted area or system. It collects who is requesting access, which area or system, what level and type of access is needed, the business reason and timeframe, and supervisor sponsorship. The security team uses this information to apply least-privilege principles and maintain an auditable access record.

## How To Complete This Form
1. Enter your name, work email, and department or organization.
2. Describe the specific area or system you need access to and select the access level and type.
3. Explain the business justification and enter the requested start and end dates.
4. Provide your supervisor or sponsor's name and email, confirm the security policy acknowledgment, add any notes, and submit for review.

## Field-by-Field Explanation
* **Requester Name** (`requester_name`, text, required): Your full legal name for the access record.
* **Requester Email** (`requester_email`, email, required): Work email for approval and credential delivery.
* **Department or Organization** (`requester_department`, text, optional): Team or company affiliation.
* **Area or System Requested** (`access_area`, text, required): Specific door, zone, building, or digital system.
* **Access Level Requested** (`access_level`, select_one, required): Visitor/Escorted, Standard Employee, Restricted Area, or Confidential/High Security.
* **Access Type** (`access_type`, select_one, optional): Badge/Card, Key, PIN/Code, Biometric, Network Account, or Other.
* **Business Justification** (`business_justification`, text, required): Duties or project that requires access.
* **Access Start Date** (`access_start_date`, date, required): First day access is needed.
* **Access End Date** (`access_end_date`, date, optional): Last day for temporary access; leave blank for ongoing.
* **Supervisor or Sponsor Name** (`supervisor_name`, text, required): Manager who authorizes the request.
* **Supervisor Email** (`supervisor_email`, email, required): Approver's email for verification.
* **Security Policy Acknowledgment** (`security_acknowledgment`, select_one, required): Confirm you will follow security and access policies.
* **Additional Notes** (`additional_notes`, text, optional): Shift times, contractor details, or other context.

## Tips
* Request the minimum access needed to do your work — broader access takes longer to approve.
* Temporary access should always have an end date; you can request an extension later if needed.
* Do not share badges, keys, PINs, or credentials, and never include passwords in this form.

## Before publishing
Route this form through a named approver (supervisor or system owner) and the security team — do not auto-grant access on submission. Grant access on a least-privilege, time-bound basis and revoke or review it when roles change or temporary periods expire. Treat submissions as sensitive operational records: limit access, log decisions, and retain them per your security policy. Never collect passwords, private keys, or alarm codes through this form; issue credentials through a secure, separate channel.
