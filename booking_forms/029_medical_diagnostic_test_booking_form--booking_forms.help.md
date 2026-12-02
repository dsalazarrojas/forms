# Medical Diagnostic Test Booking Request Form — Help Guide

## Purpose

This form lets patients request an appointment for a diagnostic test such as blood work, urinalysis, or imaging. It is used by patients (or a family member booking on their behalf) who have been advised to obtain a test and need to choose a date, location, and test type. The submission is a scheduling request only — it does not collect results and does not provide medical guidance.

## How to Complete This Form

1. Enter the patient’s full name, date of birth, and phone number, plus an email address if you want confirmation by email, and note the referring provider if one ordered the test.
2. Select the test requested, your preferred date and time window, preferred location, and insurance or payment method without entering sensitive policy numbers.
3. Add any brief preparation-relevant history (such as fasting or allergies), confirm that you understand this is a booking request and not medical advice, and submit — staff will confirm the appointment and send preparation instructions.

## Field-by-Field Explanation

* **Patient Full Name** (`patient_full_name`, text, required): Legal name of the person being tested.
* **Date of Birth** (`date_of_birth`, date, required): Used to verify identity against records.
* **Phone Number** (`phone`, text, required): Primary contact for scheduling updates.
* **Email Address** (`email`, email, optional): For confirmation if you prefer email.
* **Referring Provider or Clinic** (`referring_provider`, text, optional): Clinician or clinic that ordered the test, if applicable.
* **Test Requested** (`test_requested`, select_one, required): Blood test, urine test, X-ray, ultrasound, CT, MRI, or other.
* **Preferred Date** (`preferred_date`, date, required): First-choice appointment date.
* **Preferred Time** (`preferred_time`, select_one, optional): Morning, afternoon, evening, or no preference.
* **Preferred Location** (`preferred_location`, text, optional): Branch or facility preference.
* **Insurance or Payment Method** (`insurance_information`, text, optional): General insurer name or self-pay — do not enter ID or policy numbers here.
* **Relevant Medical History or Instructions** (`relevant_history`, text, optional): Brief preparation-relevant notes for the lab.
* **I Understand This Is a Booking Request and Not Medical Advice** (`consent_acknowledgment`, select_one, required): Confirms understanding that staff will follow up to confirm.

## Before Publishing

This form is for scheduling only — it must not be presented as providing medical advice, diagnosis, or test-result delivery, and it must not imply regulatory approval or clinical validity. Remove any field that would collect test results, as those belong in a secure clinical system, not a booking form. Keep health information collection minimal: do not request full medical record numbers, government IDs, or detailed history in this form, and route submissions over encrypted channels with access limited to scheduling staff. Always tell patients that preparation instructions, fasting requirements, and result timelines will be provided separately by qualified clinical staff, and that urgent symptoms should be directed to a provider or emergency services, not this form.
