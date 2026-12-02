# Psychiatric Intake Form - Help Guide

## Purpose
This form collects the background information a clinician needs before a psychiatric intake visit. Patients (or staff helping them) provide identifying and contact details, the main reason for the visit, and relevant history covering psychiatric care, family history, medical conditions, medications, and substance use. The information prepares the clinician and is reviewed with the patient during the appointment — the form itself does not make a diagnosis or a treatment decision.

## How To Complete This Form
1. Enter the patient's name, date of birth, and a phone or email for correspondence.
2. Describe the main reason for the visit in the chief complaint field.
3. Provide as much detail as you are comfortable with for the remaining history fields — anything you skip can be discussed in person.
4. List all current medications and any allergies, since these are important for safe care.
5. Add an emergency contact and any other notes before submitting.
6. If this is an emergency or the patient is in immediate danger, call the appropriate emergency number instead of relying on this form.

## Field-by-Field Explanation

* **Patient Name** (`patient_name`, `text`, required): The patient's full name as it appears on their records.
* **Date of Birth** (`date_of_birth`, `date`, required): The patient's date of birth, used for identification and records.
* **Contact Phone** (`contact_phone`, `text`, optional): A phone number where the patient can be reached.
* **Contact Email** (`contact_email`, `email`, optional): An email address for appointment and billing correspondence.
* **Chief Complaint** (`chief_complaint`, `text`, required): The main reason for the visit, ideally in the patient's own words.
* **Current Symptoms** (`current_symptoms`, `text`, optional): Current symptoms, their frequency, and how long they have been present.
* **Psychiatric History** (`psychiatric_history`, `text`, optional): Past psychiatric care, hospitalizations, or previous diagnoses.
* **Family History** (`family_history`, `text`, optional): Mental health conditions that run in the family.
* **Medical History** (`medical_history`, `text`, optional): Significant medical conditions the patient has now or has had.
* **Current Medications** (`medication_use`, `text`, optional): All medications currently taken, with doses if known.
* **Allergies** (`allergies`, `text`, optional): Medication or other allergies.
* **Substance Use** (`substance_use`, `text`, optional): Alcohol, tobacco, or other substance use. This helps the team treat the patient safely and is kept confidential like the rest of the record.
* **Emergency Contact** (`emergency_contact`, `text`, optional): Name and phone number of an emergency contact.
* **Additional Notes** (`additional_notes`, `text`, optional): Anything else the clinician should know before the visit.

## Before Publishing
- This form gathers information for a clinical intake; it does not provide a diagnosis, a medical opinion, or a treatment recommendation. Do not describe it as such, and make clear that the clinician will review everything during the appointment.
- It is a data-collection form, not a compliance system. You are responsible for handling the patient data it collects in line with the privacy and health-information rules that apply to your practice or organization — do not present the form itself as guaranteeing those requirements.
- Sensitive health information is collected here. Limit access to the responses to the clinical and administrative staff who need them, and secure the submitted records.
- Do not use this form for emergencies. Provide clear emergency contact instructions to patients on the page where the form is published.
- The substance-use and psychiatric-history questions can be sensitive; reassure patients about confidentiality and let them skip questions they prefer to discuss in person.
