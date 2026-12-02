# Initial Visit Patient Registration Form - Help Guide

## Purpose

This form registers a new patient for their first visit to a clinic or practice. It collects contact details, reason for visit, key medical background, and consent so front-desk and clinical staff can prepare the chart and deliver safe, coordinated care.

## How To Complete This Form

Enter your legal name, date of birth, and best contact information first. Add an emergency contact and your primary care provider if you have one. Describe your reason for visit and list current medications, allergies, and relevant medical history in your own words — write "None" if nothing applies rather than leaving it blank. Provide insurance information, select the visit date, and sign the consent acknowledgement.

## Field-by-Field Explanation

* **Full Name** (`full_name`, text, required): Legal name matching your ID.
* **Date of Birth** (`date_of_birth`, date, required): Used to verify identity and age.
* **Phone Number** (`phone`, text, required): Best number for appointment contact.
* **Email Address** (`email`, email, optional): For reminders and portal access.
* **Mailing Address** (`address`, text, optional): Street, city, state, ZIP.
* **Emergency Contact Name** (`emergency_contact_name`, text, optional): Person to notify if needed.
* **Emergency Contact Phone** (`emergency_contact_phone`, text, optional): Their phone number.
* **Primary Care Provider** (`primary_care_provider`, text, optional): Regular doctor or clinic.
* **Reason for Visit** (`reason_for_visit`, text, required): Main concern or goal for today's visit.
* **Current Medications** (`current_medications`, text, optional): Drugs, doses, frequency, or "None".
* **Allergies** (`allergies`, text, optional): Known allergies or "No known allergies".
* **Relevant Medical History** (`medical_history`, text, optional): Chronic conditions and past surgeries.
* **Insurance Provider** (`insurance_provider`, text, optional): Payer name or "Self-Pay".
* **Visit Date** (`visit_date`, date, required): Date of this initial appointment.
* **Consent and Acknowledgement** (`consent_acknowledgement`, select_one, required): Confirmation of accuracy and consent to evaluation.
* **Patient or Guardian Signature** (`patient_signature`, text, required): Typed full name as electronic signature.

## Tips

* Bring your ID, insurance card, and a current medication list to the appointment even if you entered them here.
* List all allergies including reactions (e.g., "penicillin — rash") rather than just the allergen name.
* A parent or legal guardian should complete and sign for minors or dependent adults.

## Before Publishing

This form collects health information and must be handled under your clinic's privacy and retention policies — limit access to authorized staff, encrypt storage, and state how long registration data is kept. It is an intake and screening aid, not a diagnosis, prescription, or guarantee of treatment, and must be reviewed by a qualified clinician before clinical decisions are made. Replace any placeholder text with your practice's actual consent language, privacy notice link, and instructions for patients who need language or accessibility assistance. Do not imply regulatory (e.g., MDR, HIPAA, or state) certification beyond what your organization has formally obtained.
