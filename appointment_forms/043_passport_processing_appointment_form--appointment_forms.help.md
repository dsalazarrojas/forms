# Passport Processing Appointment Form - Help Guide

## Purpose

This form schedules an appointment for passport services such as a first-time application, renewal, or replacement of a lost or damaged passport. It is used by applicants who need in-person processing — agency staff use the responses to route the request to the right service window, prepare document checklists, and confirm a date and time. Fields cover contact information, the type of passport service, language preference, scheduling, and any notes about urgent travel or other needs.

## How To Complete This Form

1. Enter your full legal name and contact details so staff can confirm the appointment and send any document checklist.
2. Select the appointment type that matches your situation and your preferred language for communication.
3. Choose your preferred date and time, and add your existing passport number if you have one.
4. Include any additional notes such as a tight travel deadline or accessibility requirements, then submit and wait for confirmation of the booked slot.

## Field-by-Field Explanation

* **Full Name** (`full_name`, text, required): Your full legal name as it appears on your government-issued ID.
* **Phone Number** (`phone_number`, text, required): The best number for appointment confirmations or changes.
* **Email Address** (`email_address`, email, optional): Used for confirmation emails and document reminders.
* **Appointment Type** (`appointment_type`, select_one, required): The passport service you need — new, renewal, replacement, or child passport.
* **Preferred Language** (`preferred_language`, select_one, optional): The language you prefer for communication at the appointment.
* **Preferred Date** (`preferred_date`, date, required): The date you would prefer for the appointment.
* **Preferred Time** (`preferred_time`, time, optional): Your preferred time; the final slot is confirmed by the agency.
* **Existing Passport Number** (`existing_passport_number`, text, optional): Your current or expired passport number, if applicable. Leave blank for first-time applications.
* **Additional Notes** (`additional_notes`, text, optional): Urgent travel dates, accessibility needs, or other details staff should know in advance.

## Before Publishing

Map this form to your agency's actual services and scheduling system before you put it live — remove appointment-type or language options you do not offer so applicants are not misled. This form requests an appointment slot; it does not guarantee issuance, expedited processing, or approval of any passport application, and government processing requirements and fees are set by the issuing authority, not by this form. Keep passport numbers and contact details confidential, restrict access to authorized processing staff only, and follow applicable privacy and record-retention rules for identity documents. Link applicants to the official document checklist so they arrive prepared and avoid delays.

## Tips

* Double-check your name and contact details — errors slow down confirmation.
* If you have a hard travel date, mention it in Additional Notes so staff can advise on realistic timelines.
* Bring the required original documents and photos to the appointment; this form does not replace them.
