# Time Off Request Form - Help Guide

## Purpose

This form lets employees request scheduled time away from work, including vacation, sick, or personal leave. It is used by employees and their managers to document the dates, type, and coverage plan for the absence. It collects who is requesting, what kind of leave is sought, and when the time off will occur.

## How To Complete This Form

1. Enter your name, work email, and department so the request can be matched to the correct leave balance.
2. Select the type of time off and add the start and end dates, plus times and total hours only if this is a partial-day request.
3. Add a brief reason without medical detail, describe your coverage plan, and name the manager who will approve the request.

## Field-by-Field Explanation

* **Employee Name** (`employee_name`, text, required): Full name on record.
* **Work Email** (`employee_email`, email, required): For approval notification.
* **Department** (`department`, text, required): Team handling the coverage.
* **Type of Time Off** (`leave_type`, select_one, required): Category that determines which balance is used.
* **Start Date** (`start_date`, date, required): First day away.
* **End Date** (`end_date`, date, required): Last day away.
* **Start Time** (`start_time`, time, optional): Only for partial-day requests.
* **End Time** (`end_time`, time, optional): Only for partial-day requests.
* **Total Hours Requested** (`total_hours`, number, optional): Helps payroll and scheduling verify the duration.
* **Reason for Request** (`reason`, text, optional): Short explanation. Do not include sensitive medical details.
* **Coverage Plan** (`coverage_plan`, text, optional): Who will cover duties or pending deadlines.
* **Manager Name** (`manager_name`, text, required): Manager who will review and decide.

## Before Publishing

This is a request, not an automatic approval — publish your notice period, balance rules, and approval workflow alongside the form so expectations are clear. Do not ask employees to provide medical documentation or diagnoses in this form; use a separate confidential HR channel for medical leave verification. Store leave data with access limited to HR and the relevant manager, retain per your employment-records schedule, and do not describe the form as legally required or compliant with any leave statute. Ensure submissions create a trackable approval task rather than disappearing into an inbox.

## Tips

* Submit as far in advance as your policy requires, especially for vacation blocks.
* For partial-day requests, fill in both times and total hours so the math can be checked quickly.
* Coordinate coverage with teammates before submitting to speed approval.
