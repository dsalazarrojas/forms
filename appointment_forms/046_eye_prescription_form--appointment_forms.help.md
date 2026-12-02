# Eye Prescription Appointment Form - Help Guide

## Purpose

This form lets patients request an eye exam or prescription visit with an optometrist or ophthalmologist. It is used to schedule a new exam, renewal, contact lens fitting, or follow-up and to share basic information the provider needs to prepare. It collects contact details, preferred timing, reason for visit, current vision correction, and relevant health context.

## How To Complete This Form

1. Enter your full name, date of birth, phone number, and email so the office can confirm the appointment and match your record.
2. Choose your preferred date and time window and select the main reason for your visit.
3. Indicate whether you wear glasses or contacts, list current medications and allergies, and describe any vision concerns or questions.
4. Add vision insurance information if you want benefits checked before the visit, then submit; staff will confirm the final time.

## Field-by-Field Explanation

- **Patient Full Name** (`patient_name`, text, required): Your name as it appears on your patient record.
- **Date of Birth** (`date_of_birth`, date, required): Helps the office identify your record and verify age-related screening.
- **Phone Number** (`phone`, text, required): Used for confirmation and day-of updates.
- **Email Address** (`email`, email, required): Where confirmation and preparation instructions will be sent.
- **Preferred Appointment Date** (`preferred_date`, date, required): Your first choice for the exam.
- **Preferred Time** (`preferred_time`, select_one, required): Morning, afternoon, or evening window.
- **Reason for Visit** (`visit_reason`, select_one, required): Whether this is a new exam, renewal, contact lens fitting, or follow-up.
- **Do you currently wear glasses or contact lenses?** (`current_glasses_or_contacts`, select_one, optional): Helps the provider plan the exam scope.
- **Current Medications** (`current_medications`, text, optional): Including eye drops; write None if you take none.
- **Allergies** (`allergies`, text, optional): Medication or eye-related allergies, or None.
- **Vision Concerns or Symptoms** (`vision_concerns`, text, optional): Changes in vision, discomfort, or specific questions for the provider.
- **Vision Insurance (Optional)** (`insurance_info`, text, optional): Plan name or member ID for advance benefit verification.

## Before publishing

This form schedules an appointment; it does not provide a diagnosis, prescription, or medical advice, and a submitted request is not a confirmed appointment until staff responds. Do not use it to collect full insurance card images, government IDs, or detailed medical history — gather sensitive health information through a secure, compliant process. Retain vision and health-related data only as long as your clinical and privacy policies require, and limit access to authorized staff. Have licensed eye-care professionals handle clinical decisions, and clearly state in the confirmation what the visit includes, what to bring, and how cancellations are handled. Do not imply that the form itself verifies insurance coverage or prescriptions.

## Tips

- Bring your current glasses or contacts and any previous prescription to the appointment.
- Avoid wearing contacts for the period your provider recommends before a fitting if you are scheduled for one.
- If you experience sudden vision loss, severe pain, or injury, contact the provider directly rather than waiting for a form-based appointment.
