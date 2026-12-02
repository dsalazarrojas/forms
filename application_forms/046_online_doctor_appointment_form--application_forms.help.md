# Online Doctor Appointment Request - Help Guide

## Purpose
This form lets patients request a doctor appointment online, whether in person, by video, or by phone. It is used by patients, front-desk staff, and clinicians to gather contact information, preferred date and time, visit type, and the reason for the visit so the clinic can confirm scheduling.

## How To Complete This Form
1. Enter your first and last name, email, and optional phone number.
2. Select your preferred date and time for the appointment.
3. Choose an in-person, video, or phone visit type.
4. Briefly describe the reason for your visit so staff can triage.
5. Add a preferred clinician and insurance information if applicable, then submit and await confirmation.

## Field-by-Field Explanation
* **First Name** (`first_name`, text, required): Legal first name.
* **Last Name** (`last_name`, text, required): Legal last name.
* **Email Address** (`email`, email, required): For confirmation and reminders.
* **Phone Number** (`phone`, text, optional): Day-of contact number.
* **Preferred Appointment Date** (`preferred_date`, date, required): Your first-choice date.
* **Preferred Appointment Time** (`preferred_time`, time, required): First-choice time; include morning or afternoon preference in comments if the exact slot is taken.
* **Visit Type** (`visit_type`, select_one, required): How you want to be seen.
* **Reason for Visit** (`reason_for_visit`, text, required): Short description of symptoms or purpose.
* **Preferred Doctor or Clinician** (`preferred_doctor`, text, optional): Name or No Preference.
* **Insurance Information** (`insurance_info`, text, optional): Plan name or self-pay.

## Before publishing
This form requests an appointment and does not guarantee a slot, diagnosis, or medical advice — staff must confirm availability and triage urgency per clinic protocol. Ensure HIPAA or applicable privacy handling, define who receives submissions, and do not use the form for emergencies; direct patients to urgent care or emergency services where needed. Verify date and time handling matches your time zone.

## Tips
* Include relevant history or medications in the reason field to speed triage.
* If your need is urgent, call the clinic directly instead of relying on the form queue.
