# Work Authorization Release Form - Help Guide

## Purpose

This form collects a manager-approved authorization for an employee or contractor to perform specific work at a defined location and time window. It is used by operations, facilities, or client-site teams to document who is authorized, what work is covered, and when that permission starts and ends. It records an internal operational approval, not an immigration or employment-eligibility determination.

## How To Complete This Form

1. Enter the employee's name, email, job title, and department so the approval can be matched to the correct person.
2. Describe the location and the work to be done, select the authorization type, and add the start and optional end dates.
3. Add the reviewing supervisor's name and email, then check the acknowledgment, sign with your full name, and date the submission.

## Field-by-Field Explanation

* **Employee Name** (`employee_name`, text, required): Person whose work is being authorized.
* **Employee Email** (`employee_email`, email, required): Work email for confirmation and follow-up.
* **Job Title** (`job_title`, text, required): Role as shown on the assignment or staffing record.
* **Department** (`department`, text, required): Team responsible for the work.
* **Work Location** (`work_location`, text, required): Physical site, building, or client address where the work occurs.
* **Assignment Description** (`assignment_description`, text, required): Short scope of the tasks covered by this authorization.
* **Authorization Type** (`authorization_type`, select_one, required): Choose the category that best describes the work pattern.
* **Authorization Start Date** (`start_date`, date, required): When coverage begins.
* **Authorization End Date** (`end_date`, date, optional): When coverage ends. Leave blank only if the assignment is open-ended and will be revoked in writing.
* **Supervisor Name** (`supervisor_name`, text, required): Manager who will approve or deny the request.
* **Supervisor Email** (`supervisor_email`, email, required): Supervisor's work email for routing and audit trail.
* **Acknowledgment** (`acknowledgment`, select_one, required): Confirms you have read and will follow site and safety rules.
* **Employee Signature** (`employee_signature`, text, required): Typed full name as an electronic signature for this request.
* **Signature Date** (`signature_date`, date, required): Date of signing.

## Before Publishing

This form is an internal work-permission record. It does not verify immigration status, work eligibility, or employment authorization under any country's laws and must not be described as satisfying I-9, E-Verify, or visa requirements. Do not collect passport numbers, visa copies, or Social Security numbers in this form; use your dedicated HR compliance system for those. A typed name is a workflow acknowledgment, not a legally qualified electronic signature unless your policy and local law make it so. Store submissions with access limited to HR and operations, retain per your records schedule, and ensure a supervisor approval step actually occurs before anyone relies on the form to admit workers to a site.

## Tips

* Be specific in Assignment Description — "weekend server-room cabling on floor 3" is more auditable than "general work."
* Set an end date for every temporary authorization and require a new form to extend it.
* Route the completed form to both the supervisor and the location's site contact so coverage is not assumed before approval.
