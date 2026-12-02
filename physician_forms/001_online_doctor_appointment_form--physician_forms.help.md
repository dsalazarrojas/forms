# Online Doctor Appointment Request Form - Help Guide

## Purpose
This form lets patients request an appointment at a doctor's practice or clinic, including online (telehealth) visits. Patients use it to say which practice and doctor they prefer, when they are available, and why they need the visit. The office staff use the submitted details to book a slot and confirm it by phone or email. It collects only scheduling and contact information, not medical records.

## How To Complete This Form
Fill in the name of the practice or clinic you want to book with, then your own full name and contact details. Choose the date and time you prefer; if you have flexibility, list other options in the availability field. In the Reason for Visit box, keep it short and general, such as "check-up" or "follow-up for a recent visit" - the doctor will take your full medical history during the appointment. Do not put sensitive health information in this form.

## Field-by-Field Explanation
* **Practice or Clinic Name** (`practice_name`, text, required): Enter the name of the practice or clinic where you want the appointment.
* **Preferred Doctor** (`doctor_name`, text, optional): Enter a specific doctor's name if you have a preference. Leave blank to see whoever is available.
* **Patient Full Name** (`patient_name`, text, required): The full name of the person the appointment is for, which may be a child or other dependent.
* **Email Address** (`email`, email, required): Used to send your booking confirmation and reminders. Check it after you submit.
* **Phone Number** (`phone`, text, required): Used by the office if they need to reach you about rescheduling or confirming.
* **Preferred Appointment Date** (`appointment_date`, date, required): The day you would like to visit.
* **Preferred Appointment Time** (`appointment_time`, time, required): The time that works best for you. The office confirms the exact slot.
* **Appointment Duration (Minutes)** (`appointment_duration`, number, optional): Approximate length of the visit, for example 15 or 30 minutes, so the office can schedule correctly.
* **Reason for Visit** (`reason_for_visit`, free text, optional): A one-line reason such as "annual check-up" or "persistent headache" so the office books the right kind of visit. Keep it brief and general.
* **Other Availability** (`availability`, text, optional): Other days or times that work for you, useful when your first choice is already booked.
* **Is This a Follow-Up Visit?** (`follow_up`, multiple choice, optional): Select Yes if this continues care from a recent appointment so the office can prepare your chart.
* **Notes for the Doctor** (`patient_notes`, free text, optional): Anything else the office should know when scheduling. Do not enter sensitive medical details here.

## Before Publishing
* **This form does not provide medical care or advice.** A submitted request is not a booked visit until the office confirms it. Make sure your confirmation process (phone call, email, or portal) is clearly stated on the form so patients know a slot is not guaranteed.
* **Never use this form for emergencies or triage.** Add a note that anyone with a medical emergency should call the office or emergency services immediately rather than submitting the form.
* **Do not collect sensitive health information here.** This form gathers scheduling and contact details only. Add a warning not to enter diagnoses, medications, or test results, because web forms are not a secure clinical channel.
* **Protect patient data.** Review who can see submitted responses, how long they are kept, and whether email confirmations contain enough detail to be a privacy concern. Follow your local health-privacy rules and your practice's own policies before publishing.
* **Keep the field set in sync with your booking system.** If your calendar only supports certain visit lengths or appointment types, reflect that in the form so patients are not offered options your office cannot fulfill.
