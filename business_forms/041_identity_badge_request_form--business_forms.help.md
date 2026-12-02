# Identity Badge Request Form - Help Guide
## Purpose
This form is used by employees to request a new or replacement identity badge. It is used by new hires, staff who need a replacement or updated badge, and by supervisors and the badge office that review and fulfill requests. The form collects the identity, role, and reason for the request so the correct badge type and access level can be issued.

## How To Complete This Form
1. Enter your first name, last name, job title, department, and employee ID exactly as they should appear on your record.
2. Select the reason for your request and the badge type you need, and describe the access level required for your role.
3. Enter the date you are making the request and your supervisor's name and email for approval routing.
4. Read the acknowledgement, confirm you understand your responsibilities for badge use and return, and type your full name to sign.

## Field-by-Field Explanation
* **First Name** (`first_name`, text, required: true): Your first name as it should appear on the badge.
* **Last Name** (`last_name`, text, required: true): Your last name as it should appear on the badge.
* **Job Title** (`job_title`, text, required: true): Your current role.
* **Department** (`department`, text, required: true): The department you work in.
* **Employee ID** (`employee_id`, text, required: true): Your employee identification number.
* **Reason for Request** (`request_reason`, select_one, required: true): Why you need a badge — new hire, replacement, role change, or expired badge.
* **Badge Type Required** (`badge_type`, select_one, required: true): The type of badge needed.
* **Access Level Needed** (`access_level`, text, required: false): Areas or systems the badge should grant access to, per your role.
* **Date Requested** (`date_requested`, date, required: true): The date you are submitting the request.
* **Supervisor Name** (`supervisor_name`, text, required: true): Your approving supervisor or manager.
* **Supervisor Email** (`supervisor_email`, email, required: true): Where the approval request will be sent.
* **Acknowledgement** (`acknowledgement`, select_one, required: true): Confirms you will use the badge only for yourself and return it when required.
* **Requester Signature** (`signature`, text, required: true): Type your full name to sign.

## Before Publishing
Route completed requests to a designated badge office and require supervisor or manager approval before issuance — do not auto-issue badges on submission. Keep personal data on this form confidential and limit access to staff who process badges and manage physical access. Explain near the submit button who approves the request, the expected turnaround time, and what the requester must do if the badge is lost, stolen, or the employee leaves. Avoid collecting sensitive identifiers that are not needed for your badge system, such as government ID numbers or full dates of birth, and handle any photos separately with a clear notice.

## Tips
* Enter names exactly as they should be printed so the badge does not need to be reissued.
* If you are requesting a replacement, briefly explain the circumstances in a follow-up with your supervisor so access for the old badge can be revoked promptly.
