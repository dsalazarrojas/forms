# Data Backup Request Form - Help Guide

## Purpose

This form lets staff request a backup or restore of business data from the data management team. It is used by project owners, system administrators, and business users who need data protected on a schedule or recovered for a task. The form collects requester contact, what and where the data is, request type, frequency, scheduling preferences, and urgency.

## How To Complete This Form

1. Enter your name, email, and phone, confirm the request date, and select the request type.
2. Describe where the data is stored and what specifically should be backed up, then choose frequency, backup window, retention need, and urgency.
3. Add any project or ticket references in the additional details and submit. The backup team will confirm timing and delivery.

## Field-by-Field Explanation

* **Data Backup Request** (`intro_note`, `note`, optional): Guidance that requests are reviewed and scheduled by the data management team.
* **Requester Name** (`requester_name`, `text`, required): Person submitting the request.
* **Contact Email** (`contact_email`, `email`, required): Confirmation and delivery details will be sent here.
* **Phone Number** (`phone_number`, `text`, optional): For follow-up if the team needs to clarify scope.
* **Request Date** (`request_date`, `date`, required): Date of submission. Update if filing for a future date.
* **Request Type** (`request_type`, `select_one`, required): One-time, recurring, restore, or verification check.
* **Where Is the Data Stored?** (`data_location`, `text`, required): Current storage location such as server, share, database, or cloud service.
* **What Data Needs to Be Backed Up?** (`data_needs`, `text`, required): Specific systems, folders, or datasets to include.
* **Backup Frequency** (`backup_frequency`, `select_one`, required): How often a recurring backup should run. Choose Not Applicable for one-time.
* **Preferred Backup Window** (`backup_schedule`, `select_one`, optional): Overnight, business hours, weekend, or no preference.
* **Retention Requirement** (`retention_requirement`, `select_one`, optional): How long to keep the backup. Choose Standard Policy if unsure.
* **Urgency** (`urgency`, `select_one`, required): Routine, high, or urgent priority.
* **Additional Details** (`additional_notes`, `text`, optional): Project name, ticket reference, sensitivity, or handling instructions.

## Before publishing

Connect the form to your ticketing or backup-orchestration workflow so submissions create a trackable task and are not mistaken for instant execution; state expected turnaround times for each urgency level on the confirmation page. Tailor the frequency, window, and retention options to the schedules and policies your infrastructure actually supports, and restrict approval for high-sensitivity or regulated data to authorized owners. Do not imply guaranteed recovery time or zero data loss — describe outcomes in terms of your documented backup and recovery objectives. Do not collect credentials, encryption keys, or direct data access tokens through this form.

## Tips

* For recurring backups, include the naming convention or ticket prefix in additional details so each run can be matched to the right job.
* Flag data containing personal or regulated information in the notes so the backup team can apply the correct handling and access controls.
