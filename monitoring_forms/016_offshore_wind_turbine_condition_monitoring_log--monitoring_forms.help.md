# Offshore Wind Turbine Condition Monitoring Log - Help Guide

## Purpose
This log records the condition of offshore wind turbines so operations and maintenance teams can track status, issues, and repair work over time. Wind farm operators, technicians, and inspectors use it to document the turbine's operating status, any detected issues and their resolution, maintenance scheduling and completion, and inspection findings. It collects the turbine's identifier, its status, issue and maintenance details, and inspection records.

## How To Complete This Form
To complete this form, follow these steps:

1.  Enter the turbine's identifier and select its current operating status.
2.  Add general comments about the turbine's condition in "General Comments."
3.  If issues were detected, select every issue type in "Issues Detected," enter the issue date, and describe the issue in detail.
4.  Set the resolution status and priority, and enter who resolved the issue once it is resolved.
5.  Record the maintenance status, date, and a description of the work planned or performed.
6.  If an inspection took place, enter the inspection date, the inspector's name, and the inspection notes.

## Field-by-Field Explanation

* **Turbine ID** (`turbine_id`, text, required): The identifier of the turbine being logged. Without it the record cannot be tied to a specific asset.
* **Turbine Status** (`turbine_status`, select_one, required): Current operating status: Online, Offline, In Maintenance, or In Repair.
* **General Comments** (`comments`, note, optional): Notes on overall condition that do not fit elsewhere.
* **Issues Detected** (`issues`, select_multiple, optional): Every issue type found on the turbine, such as blade damage, gearbox vibration, or electrical fault. Leave blank if none.
* **Issue Date** (`issue_date`, date, required): The date the issue was detected or reported.
* **Issue Description** (`issue_description`, note, optional): A detailed description of the issue so a technician can act on it.
* **Resolution Status** (`resolution_status`, select_one, required): Whether the issue is Not Resolved, In Progress, or Resolved.
* **Resolved By** (`resolved_by`, text, optional): The person or crew who resolved the issue, once it is resolved.
* **Issue Priority** (`issue_priority`, select_one, required): Urgency of the issue: Low, Medium, or High.
* **Maintenance Status** (`maintenance_status`, select_one, required): Maintenance state: Not Scheduled, Scheduled, In Progress, or Done.
* **Maintenance Date** (`maintenance_date`, date, optional): When maintenance is scheduled or was completed.
* **Maintenance Description** (`maintenance_description`, note, optional): The maintenance work performed or planned.
* **Inspection Date** (`inspection_date`, date, optional): When the turbine was inspected.
* **Inspector Name** (`inspector_name`, text, optional): Who performed the inspection.
* **Inspection Notes** (`inspection_notes`, note, optional): Findings from the inspection, including anything needing follow-up.

## Before publishing
This log supports internal condition monitoring — it is not a substitute for certified engineering inspections or the safety and compliance checks required by your wind farm's operating procedures, and it should not be described as such to anyone. Before going live, confirm with your operations team which turbine statuses and issue types your site actually uses so the log matches your maintenance workflow, and decide who is allowed to edit the record once an entry is saved. Keep the log accurate and dated, because it may be reviewed during maintenance planning or incident follow-up; if your site is subject to regulatory reporting for turbine condition or safety, verify with your compliance team whether this log satisfies any of those requirements before relying on it.
