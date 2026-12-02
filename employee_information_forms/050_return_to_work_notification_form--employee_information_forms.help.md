# Return To Work Notification Form - Help Guide

## Purpose

This form tells HR and the employee's manager that someone is coming back from a leave of absence and records the details of that return. It captures who is returning, their first day back, the shift and weekly hours planned, and the chain of approvals needed before payroll and scheduling are updated. Employees (or HR on their behalf) start it, and managers, supervisors, and department heads complete the sign-off fields as each review happens. File it as soon as a return date is confirmed so staffing and pay can be adjusted in time.

## How To Complete This Form

To complete this form, follow these steps:

1. Enter the returning employee's name, ID, department, and job title.
2. Select the return-to-work date, assigned shift, and planned weekly hours.
3. Add a brief reason for the return — keep it factual and leave out private medical details.
4. Name the manager and supervisor responsible for approvals.
5. The employee adds any notes they want HR to see, then submits.
6. Each approver sets their approval status (Approved / Pending / Declined) and adds a note if needed.
7. HR sets the final approval status once all signatures are collected.
8. Whoever finalizes the form fills in the completed-by and record-status fields.

## Field-by-Field Explanation

* **Employee name** (`employee_name`, text, required): Full name of the employee coming back from leave.
* **Return-to-work date** (`return_to_work_date`, date, required): The first day the employee will be back on duty.
* **Job title** (`job_title`, text, optional): The role the employee holds on return.
* **Weekly scheduled hours** (`work_hours`, number, optional): Hours per week planned; enter reduced hours for a part-time or phased return.
* **Shift** (`shift`, select_one, required): Day, Evening, Night, or Rotating — whichever the employee is assigned on return.
* **Department** (`department`, text, required): The team or unit the employee belongs to.
* **Manager name** (`manager_name`, text, optional): The manager responsible for approving this return.
* **Supervisor name** (`supervisor_name`, text, optional): The direct supervisor the employee reports to day to day.
* **Employee ID** (`employee_id`, text, required): The number shown on the employee's badge or pay stub.
* **Return-to-work reason** (`return_to_work_reason`, text, optional): Brief context such as "end of approved leave" — no private medical specifics.
* **Employee notes** (`notes`, text, optional): Anything the employee wants HR or the manager to know about the return.
* **Manager approval** (`manager_approval`, select_one, optional): Set by the manager after reviewing this notification.
* **Supervisor approval** (`supervisor_approval`, select_one, optional): Set by the supervisor once scheduling is confirmed.
* **Department head approval** (`departmental_approval`, select_one, optional): Set by the department head when their sign-off is required.
* **Manager note** (`manager_note`, text, optional): Manager comments such as coverage plans or schedule tweaks.
* **Supervisor note** (`supervisor_note`, text, optional): Supervisor comments on readiness or workload.
* **Department head note** (`departmental_note`, text, optional): Department head comments, if any.
* **Final approval status** (`approval_status`, select_one, optional): Set by HR once every required signature is in place.
* **Date completed** (`date_completed`, date, optional): The date this notification was finalized.
* **Time completed** (`time_completed`, time, optional): The time this notification was finalized.
* **Completed by** (`completed_by`, text, optional): Name of the person submitting this notification.
* **Completed by employee ID** (`completed_by_employee_id`, text, optional): Employee ID of the submitter.
* **Record status** (`status`, text, optional): Current stage of the notification, such as Draft, Awaiting Signatures, or Closed.
* **Updated by** (`updated_by`, text, optional): Name of the person who last changed this record.
* **Updated by employee ID** (`updated_by_employee_id`, text, optional): Employee ID of the last person to change this record.

## Tips

* Submit early — same-day notifications make scheduling and payroll corrections much harder.
* Keep medical information out of this form; share documentation only with HR through the channels your policy specifies.
* If the return will be phased (fewer hours or lighter duties at first), say so in the notes and set the weekly hours accordingly.
* Approvers should date their notes so the audit trail shows when each decision happened.

## Before Publishing

Check with HR whether any clearance documentation must accompany this return — depending on the leave type and company policy, a separate certification may be needed before the first day back, and this form alone does not authorize a return or confirm fitness for duty. Leave entitlements and job-protection rules are governed by company policy and applicable law; HR, not this form, makes those determinations. Confirm the return date against the approved leave end date before setting the final approval status. Route the completed record to payroll so hours and benefits resume on time.
