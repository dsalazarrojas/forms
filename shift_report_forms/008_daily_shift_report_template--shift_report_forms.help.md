# Daily Shift Report Template - Help Guide

## Purpose

This template lets frontline staff log what happened during a single work shift in one consistent record. It is used by employees at the end of their shift to document hours, location, tasks completed, and any incidents, and by supervisors to review coverage and handovers between shifts. The report collects operational details only — not payroll or disciplinary decisions.

## How To Complete This Form

1. Enter your identifying information — Employee Name, ID (if your organization uses one), Shift Date, and Work Location — at the top.
2. Record Shift Start and End Times, select Shift Type, and enter Total Hours Worked. Use the actual clock times, not scheduled times, if they differ.
3. Summarize Tasks Completed and any Issues or Incidents in your own words. Be specific enough that the next shift can act on your notes.
4. Add Handover Notes for the incoming team, enter the Supervisor on Duty, and set Shift Report Status to Submitted for Review when finished.

## Field-by-Field Explanation

* **Employee Name** (`employee_name`, text, required): Your full name as listed on the duty roster.
* **Employee ID** (`employee_id`, text, optional): Badge or staff number, if your workplace uses one; leave blank otherwise.
* **Shift Date** (`shift_date`, date, required): The calendar date the shift occurred on.
* **Shift Start Time** (`shift_start_time`, time, required): Clock-in time for this shift.
* **Shift End Time** (`shift_end_time`, time, required): Clock-out time for this shift.
* **Work Location** (`location`, text, required): Site, department, floor, or branch where you worked.
* **Shift Type** (`shift_type`, select_one, required): Choose Morning, Afternoon, Evening, Night, or Rotating to match your roster assignment.
* **Tasks Completed** (`tasks_completed`, text, required): Brief summary of duties, deliveries, checks, or customer interactions you completed.
* **Issues or Incidents** (`issues_encountered`, text, optional): Problems, delays, safety flags, or equipment issues. Write "None" if nothing to report.
* **Handover Notes for Next Shift** (`handover_notes`, text, optional): Pending work, messages, or instructions the next team needs to know.
* **Total Hours Worked** (`hours_worked`, number, optional): Numeric hours for this shift (e.g., 8, 7.5). Useful for cross-checking timesheets.
* **Supervisor on Duty** (`supervisor_name`, text, optional): Name of the manager or lead who supervised this shift.
* **Shift Report Status** (`shift_status`, select_one, required): Draft while editing, Submitted for Review when done, Approved or Requires Follow-Up set by the reviewer.

## Before Publishing

Customize Work Location and Shift Type options to match your roster before publishing — remove shift types you do not use. This form is a communication log, not a time-and-attendance system; do not use it as the sole record for payroll, overtime compliance, or safety incident reporting — link to your official HR and safety systems for those purposes. Keep retention short (e.g., 30–90 days) unless operational needs require longer, and restrict access to shift managers. Avoid collecting sensitive personal data beyond what is needed for shift coordination.
