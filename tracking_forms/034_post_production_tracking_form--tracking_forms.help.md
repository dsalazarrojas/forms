# Post Production Tracking Form - Help Guide

## Purpose
This form tracks a project through post-production so the production team can see at a glance what work is being done, who is doing it, and when it is due. A project manager, producer, or coordinator fills it out to record the project and its source footage format, the deliverables required, the delivery date, the budgeted hours, and the internal and external contacts handling the work. It collects the project name and manager, acquisition format, due date, deliverable type, hours budget, agency and internal contact details, current status, and any notes.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Project Name** and the **Project Manager** responsible for delivery.
2. Choose the **Acquisition Format** of the source footage and set the **Delivery Due Date**.
3. Select the **Deliverable Type** — the post-production services required — and enter the **Post-Production Hours Budget** if hours are tracked.
4. If the work is outsourced, add the **Agency or Vendor Name** and its **Agency Contact Email** and **Agency Contact Phone**.
5. Add the **Internal Contact Email** and **Internal Contact Phone** for the person following the project internally.
6. Set the **Current Status** to reflect where the project stands, add any **Notes**, and submit.

## Field-by-Field Explanation
* **Project Name** (`project_name`, `text`, required: true): Name of the project being tracked through post-production.
* **Project Manager** (`project_manager`, `text`, required: true): The person responsible for delivering the project on time.
* **Acquisition Format** (`acquisition_format`, `select_one`, required: true): The source footage format, such as ProRes, H.264, or RAW.
* **Delivery Due Date** (`due_date`, `date`, required: true): When the finished work must be delivered to the client.
* **Deliverable Type** (`deliverable_type`, `select_multiple`, required: true): The services required, such as editing, color grading, or sound mix.
* **Post-Production Hours Budget** (`post_hours_budget`, `number`, required: false): Budgeted hours for the post work, if the team tracks them.
* **Agency or Vendor Name** (`agency_name`, `text`, required: false): The agency or vendor doing the work, if outsourced.
* **Agency Contact Email** (`agency_contact_email`, `email`, required: false): Email for the agency or vendor contact.
* **Agency Contact Phone** (`agency_contact_phone`, `text`, required: false): Phone for the agency or vendor contact.
* **Internal Contact Email** (`internal_contact_email`, `email`, required: false): Email of the internal person following the project.
* **Internal Contact Phone** (`internal_contact_phone`, `text`, required: false): Phone of the internal person following the project.
* **Current Status** (`current_status`, `select_one`, required: true): Whether the project is not started, in progress, in review, delivered, or on hold.
* **Notes** (`notes`, `note`, required: false): Updates, dependencies, or issues the team should know about.

## Before Publishing
- Make **Project Name**, **Project Manager**, **Acquisition Format**, **Delivery Due Date**, **Deliverable Type**, and **Current Status** required fields in your publishing settings so every tracking entry can be acted on without asking for more information.
- If the form is shared beyond the team, keep contact details limited to the two contacts that genuinely need them — agency and internal — and make both optional so a request is never blocked by a missing phone number.
- Decide whether one submission covers a whole project or a single milestone. If the same project needs several status updates, tell users to resubmit with the new status, or add a project identifier field to group entries.
- This form is an internal tracking record, not a contract with the agency or vendor. Any change in scope or schedule should still go through the normal agreement process.
