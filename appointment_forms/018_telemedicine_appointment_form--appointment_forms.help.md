# Telemedicine Appointment Form - Help Guide
## Purpose
This form books a telemedicine appointment with a provider at your clinic. It collects the patient's name and contact details, a preferred date and time, the type of visit, and the reason for the visit so the care team can schedule the session and prepare ahead of time. It is for consultations, follow-ups, new-patient visits, medication reviews, and discussing test results that will take place over video.

## How To Complete This Form
1. Enter the patient's name, email, and a phone number so the clinic can confirm the visit and send the video link.
2. Pick an appointment date, preferred time, and visit type, and name a preferred provider if you have one.
3. Describe the reason for the visit and any relevant medical history, then submit to receive your confirmation.

## Field-by-Field Explanation
* **Patient Name** (`patient_name`, text, required): Enter the full legal name of the patient for the visit.
* **Patient Email** (`patient_email`, email, required): Enter the address where the video visit link and confirmation should be sent.
* **Patient Phone** (`patient_phone`, text, optional): Enter the best number to reach you if the visit needs to be rescheduled.
* **Medical Record Number** (`medical_record_number`, text, optional): Enter your medical record number if you have one from a previous visit.
* **Preferred Provider** (`preferred_provider`, text, optional): Name the provider you would like to see, if you have a preference.
* **Appointment Date** (`appointment_date`, date, required): Select the date you would like the telemedicine visit to take place.
* **Preferred Time** (`preferred_time`, time, required): Select your preferred time slot. The clinic will confirm the exact time after scheduling.
* **Appointment Type** (`appointment_type`, select_one, required): Choose the type of visit you are scheduling.
* **Reason for Visit** (`reason_for_visit`, text, required): Briefly describe why you need this visit so the care team can prepare.
* **Medical History** (`medical_history`, text, optional): List relevant conditions, medications, or recent symptoms you would like the provider to know about.
* **Insurance Provider** (`insurance_provider`, text, optional): Enter your insurance provider and member number if you plan to bill a visit.
* **Notes** (`notes`, text, optional): Add anything else the clinic should know before your visit.

## Before publishing
This form schedules a telemedicine visit and is not a substitute for emergency care, and it does not confirm that a provider will be available at the time you choose; the clinic will confirm the appointment separately. Confirm that your practice is permitted to provide telemedicine to patients in the locations where you accept them, and make sure the video platform and the storage of the health information collected here meet your organization's security and privacy requirements. Add a clearly visible message directing anyone experiencing a medical emergency to call emergency services, and follow your consent and health-information policies before collecting medical history through this form.
