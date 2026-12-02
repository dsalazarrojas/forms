# Employee Termination Checklist - Help Guide
## Purpose
The Employee Termination Checklist helps managers and HR document and track the steps involved when an employee leaves the organization. It is used by the departing employee's supervisor or HR partner and collects employee identity, role, supervisor, termination type and dates, a brief reason summary, process status, completed checklist items, and handover notes. Consistent use ensures equipment, access, payroll, and compliance steps are not missed.

## How To Complete This Form
1. Enter the employee's name, ID, department, and job title, plus the supervisor's name and email.
2. Select the termination type and enter the effective date and last working day.
3. Add a brief factual reason summary, set the process status, check all completed tasks, and describe any remaining handover or comments before submitting.

## Field-by-Field Explanation
* **Employee Name** (`employee_name`, text, required): Full name as in HR system.
* **Employee ID** (`employee_id`, text, required): Payroll or HR identifier.
* **Department** (`department`, text, optional): Team at time of termination.
* **Job Title** (`job_title`, text, optional): Position held.
* **Supervisor Name** (`supervisor_name`, text, required): Manager handling the process.
* **Supervisor Email** (`supervisor_email`, email, optional): For coordination.
* **Termination Type** (`termination_type`, select_one, required): Resignation, Retirement, Performance, Conduct, Layoff/Restructuring, or End of Contract.
* **Effective Date** (`effective_date`, date, required): Last working day.
* **Last Working Day** (`last_working_day`, date, optional): If different from effective date.
* **Reason Summary** (`reason_summary`, text, optional): Short, factual reason matching HR documentation; avoid detailed narratives here.
* **Process Status** (`process_status`, select_one, required): Pending, In Progress, Completed, or On Hold.
* **Checklist Items Completed** (`tasks_completed`, select_multiple, optional): Notice, Knowledge Transfer, Equipment Returned, Access Revoked, Final Payroll, Benefits Notice, Exit Interview.
* **Handover and Comments** (`handover_notes`, text, optional): Outstanding steps or transfer details.

## Tips
* Complete this checklist as steps happen rather than all at once at the end — it is a tracking tool, not a retrospective summary.
* Keep the reason summary factual and consistent with the official termination letter; store supporting details in the personnel file, not in this form.
* Confirm that access revocation and equipment return are verified by IT and facilities, not just checked off.

## Before publishing
This checklist is an administrative coordination tool, not a legal determination of cause, eligibility for benefits, or compliance certification — ensure HR and legal review termination language and benefits notices separately per your jurisdiction. Restrict access to this form's submissions to HR and need-to-know managers only; termination data is highly sensitive personnel information that must be stored securely with a defined retention period. Do not use this form to collect detailed investigatory findings, performance documentation, or medical information — reference the personnel file instead. Verify that task labels (payroll, benefits, access revocation) match your actual offboarding workflow and that required fields reflect your policy.
