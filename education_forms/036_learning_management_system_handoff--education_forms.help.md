# Learning Management System Handoff - Help Guide
## Purpose
This form documents the transfer of ownership of a learning management system (LMS) from one staff member to another. It is used by training and education teams to record both owners, the transition date, and the training completed during handoff. It collects contact details, system and document information, training logistics, and transition notes so the new owner has a complete record.

## How To Complete This Form
To complete this form, follow these steps:

1. In the Handoff Details section, enter the names and work emails of the current and new owners.
2. Choose the transition date and, if available, provide the LMS system URL.
3. In the Training Details section, select the training program and the documents being transferred.
4. Enter the training date, time, and duration, and set the training status.
5. Add any training comments, then describe the full transition in Transition Details.
6. Review and submit the form.

## Field-by-Field Explanation

* **Current Owner Name** (`current_owner_name`, text, required): The person currently responsible for the learning management system.
* **Current Owner Email** (`current_owner_email`, email, required): The work email of the current owner.
* **New Owner Name** (`new_owner_name`, text, required): The person taking over responsibility for the system.
* **New Owner Email** (`new_owner_email`, email, required): The work email of the new owner.
* **Transition Date** (`transition_date`, date, required): The date ownership officially changes over.
* **LMS System URL** (`system_url`, text, optional): Link to the learning management system or course page being handed off.
* **Training Program** (`training_program`, select_one, required): The program the training covers; choose "Other" if none of the listed options apply.
* **Documents Being Transferred** (`document_type`, select_multiple, required): Select every type of material being handed over, such as user guides or admin credentials.
* **Training Date** (`training_date`, date, required): The date the handoff training took place or is scheduled.
* **Training Time** (`training_time`, time, required): The time the handoff training took place or is scheduled.
* **Training Duration (Hours)** (`training_duration`, number, required): Total length of the training in hours.
* **Training Status** (`training_status`, select_one, required): Whether the training is In Progress, Completed, or Canceled.
* **Training Comments** (`training_comments`, text, optional): Notes about what the training covered.
* **Transition Details** (`transition_details`, text, required): A description of what is being handed over and anything the new owner must know, such as pending tasks or known issues.
* **Additional Notes** (`additional_notes`, text, optional): Any other information relevant to the handoff.

## Before publishing
- Do not ask for passwords or sensitive credentials in this form; admin credentials should be transferred through your organization's approved secure channel, not a survey form.
- Update the Training Program options to match the actual programs your organization runs, and remove any that do not apply.
- Replace the placeholder example in this guide with your team's actual handoff procedure if you have one.
- Confirm that the new owner's account access will be granted by the transition date, and that this form feeds the workflow that actually triggers that access.
- This form is for internal record-keeping; keep it restricted to staff who participate in LMS administration.
