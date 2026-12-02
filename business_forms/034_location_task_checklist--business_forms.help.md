# Location Task Checklist - Help Guide

## Purpose

This checklist helps operations teams track recurring tasks at a specific location — such as a store, office, warehouse, or event site. It is used by on-site staff to record what needs to be done and by supervisors to review completion and follow up on exceptions. The form collects the location identity, who is responsible, when the checklist was completed, and the status of each task.

## How To Complete This Form

1. Enter a clear checklist title and the location name so reviewers know which site this covers.
2. Fill in the responsible person and checklist date; add the supervisor name if a sign-off is needed.
3. Choose the task category that best fits the work you are documenting.
4. For each task, write a short description and set its status (Not Started, In Progress, Completed, or Not Applicable).
5. Use the Issues and Completion Notes fields to flag anything that needs attention after you submit.

## Field-by-Field Explanation

* **Checklist Title** (`checklist_title`, text, required): A short name for this checklist instance.
* **Location Name** (`location_name`, text, required): The site, store, or office this checklist covers.
* **Location Address** (`location_address`, text, optional): Street address or site identifier.
* **Responsible Person** (`responsible_person`, text, required): The person accountable for completing the tasks.
* **Supervisor or Manager** (`supervisor_name`, text, optional): The manager who will review the checklist.
* **Checklist Date** (`checklist_date`, date, required): Date the tasks are being completed.
* **Time Started** (`checklist_time`, time, optional): When you began the checklist.
* **Task Category** (`task_category`, select_one, required): The area these tasks belong to — opening/closing, cleaning, inventory, etc.
* **Task 1 — Status** (`task_1_status`, select_one, required) and **Task 1 — Description** (`task_1_details`, text, required): Status and description of the first task.
* **Task 2 — Status** / **Task 2 — Description** (`task_2_status`, `task_2_details`, optional) and **Task 3 — Status** / **Task 3 — Description** (`task_3_status`, `task_3_details`, optional): Additional tasks if needed.
* **Issues or Exceptions Found** (`issues_found`, text, optional): Note anything incomplete or needing follow-up.
* **Completion Notes** (`completion_notes`, text, optional): Final comments before submitting.

## Tips

* Write task descriptions as actionable items ("Mop sales floor" rather than "Floor").
* Use "Not Applicable" sparingly — if most tasks are N/A, create a more specific checklist title.
* Keep one submitted checklist per location per date so the record is easy to audit.

## Before publishing

Tailor the task categories and example descriptions to your actual locations before sharing this form. If the checklist covers safety-critical items (fire exits, lockup, equipment checks), confirm the list matches your operating procedures and do not imply regulatory compliance you have not verified. Store completed checklists where only authorized staff can access them, and set a retention period that matches your internal audit needs.
