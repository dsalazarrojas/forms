# Daily Technician Report — Help Guide

## Purpose

Create a consistent daily record of the work performed by field and maintenance technicians, covering who did the work, what was done, where and when, equipment and parts involved, hours spent, and any defects or safety issues found. It is filled out by the technician at the end of each shift or service call so the service manager has a traceable history for maintenance planning, client billing, and warranty follow-up.

## What it collects

The template contains 16 focused fields. Required questions capture the facts needed to act on a submission (technician, date, location, task type, description, hours, and completion status); optional questions cover equipment, parts, issues, and safety without blocking a report when details are not yet available. Labels, hints, and choice lists are written for the technician rather than as internal placeholders.

## When to use it

Use at the end of each shift or service call as part of routine field reporting. It supports day-to-day maintenance tracking and does not replace any employer-specific reporting rules or occupational safety requirements.

## Field guide

- **Technician name** (`technician_name`): Enter the full name of the technician completing this report. Type: `text`; required.
- **Report date** (`report_date`): Choose the date the work was performed. Type: `date`; required.
- **Shift or start time** (`start_time`): Record the time the shift or first task began. Type: `time`; required.
- **Work location** (`work_location`): Enter the site, facility, or client location where the work was performed. Type: `text`; required.
- **Task type** (`task_type`): Choose the category that best describes the work performed. Type: `select_one`; required. Choices: Preventative maintenance, Corrective repair, Installation, Inspection, Emergency callout, Other.
- **Task description** (`task_description`): Describe the tasks and jobs performed during the day. Type: `text`; required.
- **Equipment serviced** (`equipment_serviced`): Enter the equipment unit, asset tag, or machine worked on, if any. Type: `text`; optional.
- **Serial number** (`serial_number`): Enter the equipment serial number if available. Type: `text`; optional.
- **Parts and materials used** (`parts_used`): List any parts or materials used, including quantities. Type: `text`; optional.
- **Hours worked** (`hours_worked`): Enter the total hours worked for this shift or job. Type: `number`; required.
- **Work completion status** (`work_completed`): Choose the status that reflects how much of the work was finished. Type: `select_one`; required. Choices: Completed, Partially completed, Deferred, Unable to complete.
- **Issues or defects found** (`issues_found`): Describe any faults, defects, or problems discovered during the work. Type: `text`; optional.
- **Follow-up needed** (`follow_up_needed`): Select Yes if further work, a return visit, or a repair order is required. Type: `select_one`; required. Choices: Yes, No.
- **Safety observations** (`safety_observations`): Note any hazards, near misses, or incidents observed and how they were handled. Type: `text`; optional.
- **Reviewer name** (`reviewer_name`): Enter the name of the supervisor or lead reviewing this report. Type: `text`; optional.
- **Additional notes** (`additional_notes`): Add any other details relevant to the day's work or next steps. Type: `text`; optional.

## Before publishing

- Decide who reviews each report and when; if hours feed payroll or client billing, confirm the form matches your timesheet policy before sharing it.
- Establish how defects and safety issues are escalated (work order, supervisor alert) so every submitted report lands somewhere actionable.
- Keep completed reports for the period required by your warranty, contract, and records-retention policies.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
