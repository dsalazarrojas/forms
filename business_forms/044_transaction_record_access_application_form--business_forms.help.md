# Transaction Record Access Application - Help Guide

## Purpose
This form lets employees request temporary access to specific company transaction records held by Finance, IT, or Accounting. It is used by staff who need to audit, reconcile, or verify a transaction and by managers who must approve that access. The form collects identity, role, and transaction details so reviewers can confirm authorization and limit access to the minimum necessary window.

## How To Complete This Form
1. Confirm you have a legitimate business need and, if required, verbal approval from your manager before submitting.
2. Enter your full name, work email, department, and job title exactly as they appear in the employee directory.
3. Provide the Transaction ID and, if known, the transaction date so the records team can locate the correct entry quickly.
4. State the number of days you need access and a concise reason for the request, then submit. Your manager will complete the Manager Decision field.

## Field-by-Field Explanation
* **First Name** (`first_name`, text, required): Your legal first name.
* **Last Name** (`last_name`, text, required): Your legal last name.
* **Date of Birth** (`date_of_birth`, date, optional): Identity check for restricted records only.
* **Work Email** (`email`, email, required): Where approval or follow-up will be sent.
* **Work Phone Number** (`phone_number`, text, optional): Best contact number.
* **Department** (`department`, select_one, required): Which team owns or requested the transaction.
* **Job Title** (`job_title`, text, required): Your current official title.
* **Role Summary** (`job_description`, text, optional): One sentence on your duties relevant to this record.
* **Transaction ID** (`transaction_id`, text, required): Exact ledger or system ID.
* **Transaction Date** (`transaction_date`, date, optional): When the transaction was posted.
* **Access Duration (Days)** (`access_duration`, number, required): How long access is needed.
* **Reason for Request** (`reason_for_request`, text, required): Why you need the record and intended use.
* **Manager Decision** (`manager_approval`, select_one, optional): Completed by your manager — Approve, Reject, or Hold for More Information.
* **Additional Comments** (`comments`, text, optional): Extra context for the reviewer.

## Before Publishing
This form handles access to sensitive financial records, so do not imply it grants automatic approval — every request must be reviewed and access must expire on the date approved. Remove the Date of Birth field if your privacy policy prohibits collecting it, and route completed submissions to a restricted Finance or records team rather than a shared inbox. Retain completed forms only as long as your audit and data-retention policy requires, then archive or delete them.
