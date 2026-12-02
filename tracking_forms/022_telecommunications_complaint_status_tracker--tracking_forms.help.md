# Telecommunications Complaint Status Tracker - Help Guide

## Purpose
This tracker helps support teams record, assign, and follow a telecommunications complaint from intake through resolution. It is used by customer service, network operations, and billing staff to keep a single record of what was reported, who is handling it, how urgent it is, and what was done to resolve it. Each submission represents one complaint's current status — updates are made by editing the record, not by filing a duplicate.

## How To Complete This Form
1. Enter the complaint reference number, customer name, contact, type, description, and date received.
2. Set the priority, assign an owner, and update the current status and target resolution date.
3. When resolved, fill in the actual resolution date and summary, then set follow-up needs, satisfaction, and any internal notes.

## Field-by-Field Explanation
* **Complaint Reference Number** (`complaint_reference`, text, required): Ticket or complaint ID from your system.
* **Customer Name** (`customer_name`, text, required): Name of the person who filed the complaint.
* **Customer Contact** (`customer_contact`, text, required): Email or phone for follow-up.
* **Complaint Type** (`complaint_type`, select one, required): Category of the issue (outage, billing, equipment, etc.).
* **Complaint Description** (`complaint_description`, text, required): Brief description of the issue.
* **Date Received** (`date_received`, date, required): When the complaint was first received.
* **Priority** (`priority`, select one, required): Urgency and impact (High, Medium, Low).
* **Assigned To** (`assigned_to`, text, required): Staff member or team responsible for resolution.
* **Current Status** (`status`, select one, required): Where the complaint stands (Open through Closed).
* **Target Resolution Date** (`target_resolution_date`, date, optional): Expected resolution date.
* **Actual Resolution Date** (`actual_resolution_date`, date, optional): When it was actually resolved.
* **Resolution Summary** (`resolution_summary`, text, optional): What was done to resolve it.
* **Follow-Up Required?** (`follow_up_required`, select one, optional): Whether further customer contact is needed.
* **Follow-Up Date** (`follow_up_date`, date, optional): Next follow-up date, if required.
* **Customer Satisfaction** (`customer_satisfaction`, select one, optional): Satisfaction after resolution, if known.
* **Internal Notes** (`internal_notes`, text, optional): Internal handling notes not shared with the customer.

## Before Publishing
Connect this tracker to your existing ticketing or CRM workflow — decide whether this form creates the official complaint record or mirrors one, and avoid duplicating reference numbers across systems. Remove or replace the free-text "Assigned To" with your real staff directory or queue if you use one, and ensure only authorized staff can edit status and resolution fields. Do not use this operational tracker as a regulatory filing; if complaints must be reported to a telecom regulator or ombudsman, follow that body's specific reporting process separately. Keep customer contact data and internal notes access-controlled, and define retention and archival rules before collecting records. Tailor the complaint-type and status options to match your actual service categories and escalation policy.
