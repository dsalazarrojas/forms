# Crunch Time Leave of Absence Request - Help Guide

## Purpose
The Crunch Time Leave of Absence Request lets employees request time off during a busy delivery period, when schedules are tight and work needs to be covered. It is filled out by the employee and reviewed by their manager. The form collects the employee's details, the type and dates of leave, the reason, and a plan for how their work will be covered while they are away.

## How To Complete This Form

1. Enter your full name and work email, and optionally your department and job title.
2. Choose the type of leave and the start and end dates.
3. Explain why you need the leave.
4. Describe how your work will be covered while you are away, and name the person covering it if that is already arranged.
5. Note any deadlines affected and submit the request for review.

## Field-by-Field Explanation

* **Your Full Name** (`employee_name`, `text`, required): Your name as it appears on your employee record.
* **Your Work Email** (`employee_email`, `email`, required): Where the approval decision is sent.
* **Department** (`department`, `text`, optional): The department you work in.
* **Job Title** (`job_title`, `text`, optional): Your current job title.
* **Type of Leave** (`leave_type`, `select_one`, required): The kind of leave requested. Choose one:
	+ Vacation
	+ Personal Leave
	+ Sick Leave
	+ Family Leave
	+ Other
* **Leave Start Date** (`start_date`, `date`, required): The first day of your requested leave.
* **Leave End Date** (`end_date`, `date`, required): The last day of your requested leave.
* **Reason for Leave** (`reason`, `text`, required): Why you need the leave. Details help your manager review the request.
* **How Work Will Be Covered** (`coverage_plan`, `text`, required): Who will handle your responsibilities, or how your tasks will be managed, while you are away.
* **Person Covering Your Work** (`coverage_person`, `text`, optional): The colleague covering your work, if already arranged.
* **Impact on Current Deadlines** (`deadline_impact`, `text`, optional): Upcoming deadlines or deliverables affected by this leave and your plan for them.
* **Additional Comments** (`comments`, `text`, optional): Anything else your manager should consider when reviewing this request.

## Tips

* Submit your request as early as possible — leave during a crunch period needs time to approve and arrange coverage.
* Be specific in the coverage plan; a named person makes approval much faster.
* If you are requesting sick leave, check your employee handbook for whether documentation is required.

## Before publishing

- This form submits a request; it does not guarantee approval. State that leave is granted only after the manager confirms it, and tell employees how they will be notified.
- Point employees to the current leave policy (how far in advance to apply, accrual, documentation requirements) rather than restating it in the form, so the form never drifts from policy.
- Do not imply a legal entitlement to leave (such as FMLA or a specific statutory leave) unless the company actually offers it; keep the type options aligned with the categories your policy defines.
- Keep this form internal to employees; leave reasons may contain sensitive personal information, so restrict access and follow your HR data-handling rules.
