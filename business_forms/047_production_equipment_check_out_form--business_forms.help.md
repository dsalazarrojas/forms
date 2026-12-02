# Production Equipment Check-Out Form - Help Guide

## Purpose
This form documents each hand-off of production equipment — what was taken, by whom, for how long, and in what condition. It is used by rental counter staff and production managers when cameras, lighting, audio, or staging gear leaves the shop. It collects checkout dates, equipment identity, client and staff contacts, fees, and condition notes in one auditable record.

## How To Complete This Form
1. Record the rental date, equipment type and name, serial number, duration, and condition at check-out with any damage notes.
2. Enter the responsible client's name, email, phone, and company if applicable, plus the agreed fee and return instructions.
3. Add the handling staff member's name and best contact so the client can report issues during the rental.

## Field-by-Field Explanation
* **Rental Date** (`rental_date`, date, required): Date the gear leaves your facility.
* **Equipment Type** (`equipment_type`, select_one, required): Camera/Lenses, Lighting/Grip, Audio/Sound, Staging/Rigging, Vehicles/Generators, or Other.
* **Equipment Name** (`equipment_name`, text, required): Specific model or kit name, e.g., "ARRI Alexa Mini LF + 35mm Prime Kit."
* **Equipment Serial Number** (`equipment_serial_number`, text, optional): Asset tag or manufacturer serial for tracking.
* **Rental Duration (Days)** (`rental_duration`, number, required): Whole or fractional days the gear will be out.
* **Condition at Check-Out** (`equipment_condition_out`, select_one, required): Excellent, Good, or Needs Attention — detail any issues in the notes field.
* **Condition Notes** (`notes`, text, optional): Existing damage, missing accessories, or handling warnings the client must acknowledge.
* **Client Name** (`client_name`, text, required): Person legally responsible for the equipment.
* **Client Contact Method** (`client_contact`, text, optional): Preferred reach method (phone/email).
* **Client Email** (`client_email`, email, required): For confirmation and return-reminder messages.
* **Client Phone** (`client_phone`, text, required): Day-of mobile number including area code.
* **Client Address** (`client_address`, text, optional): Billing or production office on file.
* **Client Company or Production** (`client_company`, text, optional): Employer or show name if applicable.
* **Rental Fee** (`rental_fee`, number, optional): Agreed total; leave blank if billed later through invoicing.
* **Return Instructions** (`client_note`, text, optional): Drop-off location, due time, and after-hours procedure.
* **Staff Name** (`staff_name`, text, required): Employee who inspected and released the gear.
* **Staff Contact Method** (`staff_contact`, text, optional): Best way for the client to reach staff during the rental.
* **Staff Email** (`staff_email`, email, optional): For follow-up paperwork and damage reports.
* **Staff Phone** (`staff_phone`, text, optional): Direct line for urgent issues on set.

## Before Publishing
Photograph or note the equipment condition with the client present and have them acknowledge it — this protects both sides against damage disputes. Do not use this form to collect payment card numbers or government IDs; handle payments through your POS or invoicing system and store the rental record with limited access. Confirm your insurance and liability terms are referenced on the form or in a linked rental agreement, and set a retention period for checkout records.
