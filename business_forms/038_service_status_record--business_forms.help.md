# Service Status Record - Help Guide

## Purpose

This form tracks the status of a customer service request from intake through completion. It is used by service teams, support staff, and managers to keep a single, up-to-date record of who requested what, what type of service is involved, where it stands, and what happens next. Each submission tracks one request — update the record as the work progresses.

## How To Complete This Form

1. Enter the customer's name and contact details along with the original request date.
2. Select the service type, current status, and describe the request in the details field.
3. Add who the request is assigned to, the latest status update, and the dates for the last update and next follow-up. Use the notes field for anything else the team should know.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, text, required): Who the service is for.
* **Customer Email** (`customer_email`, email, optional): For sending status updates.
* **Customer Phone** (`customer_phone`, text, optional): For direct follow-up.
* **Request Date** (`request_date`, date, required): When the service was first requested.
* **Service Type** (`service_type`, select_one, required): Category of service.
* **Service Status** (`service_status`, select_one, required): Current state of the request.
* **Request Details** (`request_details`, text, required): Summary of what was requested.
* **Assigned To** (`assigned_to`, text, optional): Staff member responsible for the next step.
* **Latest Status Update** (`status_update`, text, optional): Most recent progress or decision.
* **Last Update Date** (`update_date`, date, optional): When the status was last changed.
* **Next Follow-Up Date** (`next_follow_up`, date, optional): Scheduled next check-in.
* **Additional Notes** (`additional_notes`, text, optional): Any other relevant information.

## Before Publishing

* This form is a status-tracking record, not a work-order or contract system. It does not by itself authorize work, commit to a timeline, or create a service-level guarantee — communicate commitments through your actual service agreement.
* Customize the service-type and status options to match the workflow your team already uses, and remove any you do not need so updates stay consistent.
* Keep customer contact information access-controlled and retain status records per your support and privacy policies. Do not collect payment or sensitive personal data in this tracking form.
* Decide who can update the status and how updates are communicated to the customer — a record that is never updated or never shared has limited value, so pair this form with a clear update routine.
