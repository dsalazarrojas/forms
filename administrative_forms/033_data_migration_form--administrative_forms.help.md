# Data Migration Request Form - Help Guide

## Purpose

This form is used to request a data migration between two systems. Project owners, department leads, or IT stakeholders use it to propose moving a dataset from a source system to a destination, describing what data is involved, the desired timing, and who must approve the work. It gathers a structured brief so IT can scope, schedule, and validate the migration without repeated clarification.

## How To Complete This Form

Describe the source and destination systems in enough detail that IT can identify them without guessing — include system names and environments. Check all data-type categories that apply, estimate the volume, and note any hard deadline or downtime constraint. Name the manager who can authorize the migration window so approval is not chasing a missing approver after submission.

## Field-by-Field Explanation

* **Requester Name** (`requester_name`, required): Person accountable for the business side of this migration.
* **Requester Email** (`requester_email`, required): Work email for scoping questions and status updates.
* **Project or Migration Name** (`project_name`, required): Short label for the effort, e.g., "CRM contact history to warehouse — Phase 1."
* **Data Source System** (`data_source`, required): Current system of record — name and environment, not just "old system."
* **Data Destination System** (`data_destination`, required): Target system for the migrated data.
* **Data Types Involved** (`data_types`, required): Categories of data included — check all that apply.
* **Estimated Data Volume** (`data_volume`, optional): Size or row-count estimate so IT can size the window and storage.
* **Desired Migration Date** (`desired_date`, optional): Preferred migration window — informational and subject to IT confirmation.
* **Hard Deadline if Any** (`deadline`, optional): Contractual, reporting, or decommission date that the migration must precede.
* **Preferred Transfer Method** (`transfer_method`, optional): Your preference for how data moves. Select To Be Determined if you want IT to recommend the safest method.
* **Approving Manager** (`approver_name`, required): Person with authority to approve the migration scope and any downtime.
* **Approver Email** (`approver_email`, required): Work email so the approval request can be routed automatically.
* **Additional Notes** (`migration_notes`, optional): Dependencies, blackout dates, required validation, or data-quality rules IT should know before quoting effort.

## Before publishing

This is a request form — the confirmation page must state that submitting it does not schedule or authorize the migration, and that IT will confirm scope, risk, rollback plan, and a final go date before work begins. Do not use this form to transfer actual data or credentials — link to your secure transfer or ticketing channel for files and secrets, and reference them by ID rather than uploading sensitive datasets through the form. For personal or regulated data, require that the data-privacy or security team be looped in before approval, and restrict who can see and approve pending migration requests. Have IT confirm the published data-type categories and transfer methods match the workflows you actually support so requesters are not choosing fiction.

## Tips

* One migration per form — bundling unrelated sources or destinations into a single request makes scoping and approval harder.
* Attach a brief field map or sample export as a separate file reference in Additional Notes rather than pasting full records into the form.
* If a rollback or validation window is needed, state it up front so it is included in the schedule and downtime estimate.
