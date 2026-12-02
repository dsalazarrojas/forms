# Work Hours Validation Form - Help Guide

## Purpose
This form records an employee's work hours for a specific period and captures whether those hours are accurate. It is used by employees, supervisors, or payroll staff to confirm that the hours recorded for a work period match what was actually worked before the data moves on to the next step. It collects the employee's name, ID, and job title, the period start and end dates, the total hours worked, a confirmation that the hours are correct, any discrepancy details, and the validation status assigned during review.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Employee Name** and, if your organization uses them, the **Employee ID** and **Job Title**.
2. Set the **Work Period Start Date** and **Work Period End Date** for the hours being validated.
3. Enter the **Total Hours Worked** for that period.
4. Answer **Are These Hours Correct?** — if you select "No," explain the difference in **Discrepancy Details**.
5. Set the **Validation Status** to Approved, Needs Revision, or Pending Review, add any **Comments**, and submit.

## Field-by-Field Explanation
* **Employee Name** (`employee_name`, `text`, required: true): Full name of the employee whose hours are being validated.
* **Employee ID** (`employee_id`, `text`, required: false): Employee ID or payroll number, if used.
* **Job Title** (`job_title`, `text`, required: false): The employee's job title, for reference.
* **Work Period Start Date** (`start_date`, `date`, required: true): First day of the period covered by the hours.
* **Work Period End Date** (`end_date`, `date`, required: true): Last day of the period covered by the hours.
* **Total Hours Worked** (`total_hours`, `number`, required: true): The number of hours recorded for the period.
* **Are These Hours Correct?** (`hours_confirm`, `select_one`, required: true): Whether the recorded hours match what was actually worked.
* **Discrepancy Details** (`discrepancy_details`, `text`, required: false): What differs and why, when the hours are not correct.
* **Validation Status** (`validation_status`, `select_one`, required: true): Approved, Needs Revision, or Pending Review, assigned after review.
* **Comments** (`comments`, `note`, required: false): Additional notes about the period or the hours.

## Before Publishing
- This form is a validation record; submitting it does not by itself authorize payroll, benefits, or tax treatment. Whoever processes the results should confirm the recorded hours against the organization's own payroll rules before any payment is calculated.
- Work hours data is sensitive employment information. Keep access to submissions restricted to employees, supervisors, and payroll staff who need it, and follow the organization's data retention rules for personnel records.
- Make **Employee Name**, the period dates, **Total Hours Worked**, **Are These Hours Correct?**, and **Validation Status** required fields in your publishing settings so every submission is complete enough to act on.
- If the hours could affect overtime or compliance, treat submissions as one input to review, not as a final approval. The form should not claim to guarantee correct payroll or overtime treatment on its own.
