# Vendor Inspection Slot Booking Form - Help Guide

## Purpose
This form lets vendors and suppliers request a time slot for an on-site inspection by your quality or compliance team. It is used by the vendor's coordinator to propose dates, provide site details, and describe the scope of the inspection. Your scheduling team uses the submission to confirm a slot and prepare inspectors.

## How To Complete This Form
Enter the vendor company name and the coordinator who will be present on the day. Choose the inspection type and write the exact site location and scope. Select a preferred date and time slot, and add an alternative date to speed up confirmation. Submit once; you will receive a confirmation email with the assigned inspector and final schedule.

## Field-by-Field Explanation
- **Vendor or Company Name** (`vendor_company_name`, text, required): Legal or trading name for the inspection record.
- **Vendor Category** (`vendor_category`, select_one, required): The vendor's primary category; helps route the request to the right team.
- **Contact First Name** (`contact_first_name`, text, required): First name of the person coordinating the visit.
- **Contact Last Name** (`contact_last_name`, text, required): Family name of the coordinator.
- **Contact Email Address** (`contact_email`, email, required): Where confirmations and rescheduling notices are sent.
- **Contact Phone Number** (`contact_phone`, text, required): Mobile or desk number for day-of contact.
- **Inspection Type** (`inspection_type`, select_one, required): Reason for the inspection. Choose "Other" and clarify in the scope if needed.
- **Inspection Location** (`inspection_location`, text, required): Full address or site identifier where inspectors should report.
- **Preferred Inspection Date** (`preferred_date`, date, required): First-choice date. The slot is not confirmed until you receive a confirmation.
- **Alternative Date** (`alternative_date`, date, optional): Second choice that helps schedulers confirm faster.
- **Preferred Time Slot** (`preferred_time_slot`, select_one, required): Desired window. The coordinator will confirm an exact start time.
- **Estimated Inspection Duration** (`estimated_duration`, select_one, optional): Expected on-site duration for planning.
- **Scope of Inspection** (`scope_description`, text, required): Brief summary of products, lots, or processes to be inspected.
- **Previous Inspection Reference** (`previous_inspection`, text, optional): Prior report or case number for follow-ups.
- **Access or Safety Requirements** (`special_requirements`, text, optional): PPE, inductions, parking instructions, or accessibility notes inspectors need in advance.

## Before publishing
This is a booking request, not a confirmed inspection — state that all slots require coordinator confirmation and publish your lead time and rebooking policy. Remove internal assignment fields (inspector, technician, supervisor assignments belong in your scheduling system, not a public booking form) and do not expose staff names. Require only the data needed to schedule and secure it appropriately; delete expired requests on a published retention schedule. If inspections involve regulated processes, add a disclaimer that a booked slot is not a certification, compliance approval, or waiver of any required audit.
