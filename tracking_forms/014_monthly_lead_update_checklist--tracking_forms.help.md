# Monthly Lead Update Checklist - Help Guide
## Purpose
The Monthly Lead Update Checklist lets sales and account teams record the current status of each lead in their pipeline once a month. It captures where the lead stands, its sales stage, updated contact details, and any notes about progress or follow-ups. Use it monthly for every active lead so the whole team sees one accurate, up-to-date picture.

## How To Complete This Form
1. Enter the name of the lead or account you are updating.
2. Select the lead's category from the dropdown.
3. Describe what has changed or progressed since the last update.
4. Select the lead's current status and its place in the sales pipeline.
5. Update the primary contact's name, email, and phone number if they have changed.
6. Add any notes about progress, obstacles, or next steps.
7. Enter the date (and time, if tracked) of this update.
8. Select "Submit" to save the update.

## Field-by-Field Explanation
* **Lead Name** (`monthly_lead_update_checklist`, text, required): Enter the name of the lead or account being updated.
* **Category** (`category`, select_one, optional): Select the source or type of lead, such as referral or web lead.
* **Description** (`description`, text, required): Summarize what has changed or progressed since the last update.
* **Lead Status** (`lead_status`, select_one, required): Select the current status of the lead, from New to Won or Lost.
* **Sales Stage** (`sales_stage`, select_one, optional): Select where the lead sits in your pipeline.
* **Contact Person** (`contact_person`, text, optional): Enter the primary contact's full name.
* **Email** (`email`, email, optional): Enter the primary contact's email address.
* **Phone** (`phone`, text, optional): Enter the primary contact's phone number.
* **Notes** (`notes`, note, optional): Add notes about progress, obstacles, or next follow-up items.
* **Lead Date** (`lead_date`, date, required): Enter the date of this monthly update.
* **Lead Time** (`lead_time`, time, optional): Enter the time of this update if your team tracks it.
* **Submit** (`monthly_lead_update_checklist_submit`, text, not user-entered): Submit the completed update.

## Before Publishing
- This form records personal contact details (name, email, phone), so decide who in your team may view or edit lead records and review any internal data protection rules before collecting information.
- Keep the **Category** and **Sales Stage** dropdown options aligned with the pipeline stages and lead sources your team already uses in your CRM; otherwise reports built from this form won't match existing records.
- If you share this form publicly, the contact details entered here are collected data — add a short privacy note explaining what happens to the information.
- This form is a manual record-keeping checklist; it does not connect to or update any external CRM system on its own.
