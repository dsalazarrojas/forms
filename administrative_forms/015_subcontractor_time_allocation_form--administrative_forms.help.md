# Subcontractor Time Allocation Form - Help Guide

## Purpose

This form records how a subcontractor's time is allocated to a project for tracking and billing. It is used by site supervisors, project managers, and subcontractors themselves after work is completed. The form captures who worked, on which project, for how long, and what was done.

## How To Complete This Form

Enter the subcontractor name and project, select the work type, and record the work date, times, and total hours while the details are fresh. Describe the work completed, indicate the rate type if it affects billing, and add your name as submitter before sending the record for approval.

## Field-by-Field Explanation

- **Subcontractor Name** (`subcontractor_name`, text, required): Individual or company name performing the work.
- **Subcontractor ID** (`subcontractor_id`, text, optional): System ID for matching to vendor records.
- **Project Name** (`project_name`, text, required): Project the hours should be charged to.
- **Work Type** (`work_type`, select_one, required): Category of work performed.
- **Work Date** (`work_date`, date, required): Date of the allocation.
- **Start Time** (`start_time`, time, optional): When work started.
- **End Time** (`end_time`, time, optional): When work ended.
- **Hours Worked** (`hours_worked`, number, required): Total billable hours; use decimals for partial hours.
- **Rate Type** (`rate_type`, select_one, optional): How the hours are billed.
- **Work Description** (`work_description`, text, required): What was actually done.
- **Submitted By** (`submitted_by`, text, required): Person submitting the record.
- **Additional Notes** (`notes`, text, optional): Delays, approvals, or context.

## Tips

- Reconcile end minus start against hours worked to catch data entry errors.
- Submit one record per subcontractor per date to keep approvals and payroll clear.

## Before publishing

This form creates an internal time and billing record — it is not itself an invoice, timesheet authorization, or proof of regulatory compliance. Customize work-type and rate-type options to match your contracts and confirm that hours submitted through this form go through your normal approval and payroll process. Because the form may contain contractor business information, restrict access and retain records per your financial and labor retention requirements.
