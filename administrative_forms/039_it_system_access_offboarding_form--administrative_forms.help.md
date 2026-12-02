# IT System Access Offboarding Form - Help Guide

## Purpose

This form initiates the IT offboarding for a departing employee, contractor, or intern. It is completed by the departing employee's manager or HR partner to ensure every system account, device, and credential is revoked on time. It collects who is leaving, when access should end, what must be deactivated, and who is responsible for each step.

## How To Complete This Form

1. Enter the departing employee's full name, work email, and department exactly as they appear in HR records.
2. Confirm the last working day and the desired deactivation date, then select the reason for departure.
3. Check every system and asset that applies in the two checklist fields so nothing is left active.
4. Add the manager and IT owner details so confirmations and follow-up go to the right people, and use Additional Notes for forwarding addresses or exceptions.

## Field-by-Field Explanation

* **Departing Employee Name** (`employee_name`, text, required): Legal or preferred name on record for the person leaving.
* **Employee Work Email** (`employee_email`, email, required): The primary work email to be deactivated. Use the address IT manages, not a personal email.
* **Department** (`department`, text, required): Team or business unit, for routing to the correct IT and HR queues.
* **Last Working Day** (`last_working_day`, date, required): Last day of active work, which may differ from the deactivation date if access must linger briefly.
* **Access Deactivation Date** (`deactivation_date`, date, required): Date IT should revoke remaining access. Coordinate with HR so it is not earlier than the last working day.
* **Reason for Departure** (`reason_for_departure`, select_one, required): Helps HR and IT apply the correct checklist and retention rules.
* **Systems and Access to Deactivate** (`systems_to_deactivate`, select_multiple, required): Check every category that applies. Be thorough with shared drives and SaaS tools.
* **Company Assets to Collect** (`assets_to_return`, select_multiple, optional): Check what must be returned. Choose "No Assets to Return" only if verified.
* **Manager Name** (`manager_name`, text, required): Manager authorizing the offboarding.
* **Manager Email** (`manager_email`, email, required): Work email for approval confirmation.
* **IT Owner Assigned** (`it_owner`, text, required): Named IT contact who will execute and confirm deactivation.
* **Additional Notes** (`additional_notes`, text, optional): Handover status, mailbox forwarding, or temporary access exceptions with an expiry reason.

## Before Publishing

This form creates an access-revocation request, not an audit-proof log on its own. Verify deactivation against your identity provider and SaaS admin consoles and keep a separate timestamped completion record. Collection of employee email, department, and termination reason is employment data — restrict access to HR and IT, retain only as long as policy requires, and do not describe the form as compliant with SOC 2, ISO 27001, or any labor law. Test the workflow so submissions notify the IT owner promptly and do not auto-grant extensions.

## Tips

* Submit before the last working day so IT can schedule deactivation without rushing.
* Double-check the email address — one character off means the wrong account stays active.
* If forwarding is needed, note it explicitly with an end date rather than leaving the mailbox open indefinitely.
