# Personal Protective Equipment Daily Check - Help Guide

## Purpose
This daily checklist confirms that workers have the right personal protective equipment, that it fits and is in good condition, and that it was worn correctly on site. It is used by supervisors, safety officers, and crew leads at the start or during a shift to create a brief, auditable record for tool-box talks and safety reviews. Each submission covers one worker and one shift or task.

## How To Complete This Form
Enter the work site, date, and employee name, then note the task being performed. Check all PPE required for that task and record whether it was provided, its condition, and whether it was worn correctly. Describe any deficiencies and what corrective action was taken, add shift times, and have the supervisor sign off by name.

## Field-by-Field Explanation
* **Work Site or Location** (`work_site`, text, required): Site name or code, e.g., "Building B — Level 2."
* **Work Date** (`work_date`, date, required): Date of the check.
* **Employee Name** (`employee_name`, text, required): Worker being checked.
* **Employee ID** (`employee_id`, text, optional): Badge or payroll number if used.
* **Task Being Performed** (`task_description`, text, optional): E.g., "Grinding, scaffolding, concrete pour."
* **PPE Required for This Task** (`ppe_required`, select_multiple, required): Hard Hat, Safety Glasses, Hi-Vis Vest, Gloves, Steel-Toe Boots, Hearing Protection, Respirator, Fall Harness — check all that apply.
* **Was All Required PPE Provided** (`ppe_provided`, select_one, required): Yes — All Provided or No — Some Items Missing.
* **PPE Condition at Start of Shift** (`ppe_condition`, select_one, required): Good — No Defects, Acceptable — Minor Wear, or Poor — Needs Replacement.
* **Was PPE Worn Correctly** (`ppe_worn_correctly`, select_one, required): Correctly Throughout, Partially — Corrected On Site, or Non-Compliant.
* **Deficiencies Noted** (`deficiencies_noted`, text, optional): Be specific: "Gloves torn at thumb seam, size M too small."
* **Corrective Action Taken** (`corrective_action`, text, optional): E.g., "Replaced with size L, re-briefed on fit."
* **Shift Start Time** (`shift_start_time`, time, optional): Use local time.
* **Shift End Time** (`shift_end_time`, time, optional): Leave blank if check is mid-shift.
* **Supervisor or Inspector Name** (`supervisor_name`, text, required): Person verifying compliance.

## Before Publishing
This checklist aids safety oversight but does not certify compliance with OSHA, local safety regulations, or manufacturer fit-testing requirements on its own. Customize the PPE list to match your site's risk assessment and add your escalation procedure for "Poor — Needs Replacement" or "Non-Compliant" outcomes. Ensure workers understand that repeating deficiencies must be reported to safety management and that the form is stored where safety audits can retrieve it.
