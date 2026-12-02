# Follow-Up Visit Form - Help Guide

## Purpose
This form records the clinical details of a patient's follow-up visit, so the practice has a consistent record of progress after an initial visit or procedure. Physicians, nurses, and clinical staff use it to document the patient's condition, medical history, medications, allergies, vital signs, and the plan for the next visit. It collects the patient's identifying details, clinical status, follow-up notes, and scheduling information for future appointments.

## How To Complete This Form
To complete this form, follow these steps:

1.  Enter the patient's full name and age in the "Patient Name" and "Patient Age" fields.
2.  Record the condition being monitored in "Patient Condition," and summarize relevant history and allergies in "Medical History" and "Medication Allergies."
3.  List the patient's current medications and any procedure from the initial visit in "Current Medications" and "Medical Procedure" if applicable.
4.  Record the patient's vital signs in the "Vital Signs" section, and select the best "Patient Status" option.
5.  Add progress notes in "Follow-Up Notes" and any additional clinical observations in "Physician Notes."
6.  Enter the next visit date and time in "Next Visit Date" and "Next Visit Time" if a follow-up is scheduled, and confirm the responsible provider in "Follow-Up Doctor."
7.  Add patient contact details and the assisting nurse's name to complete the record.

## Field-by-Field Explanation

* **Patient Name** (`patient_name`, text, required): Enter the patient's full name. This identifies the record and links it to the patient's chart.
* **Patient Age** (`patient_age`, number, optional): Enter the patient's age in years. Useful for context and for any age-related screening guidance.
* **Patient Condition** (`patient_condition`, text, required): The condition or diagnosis this visit monitors. Be specific so follow-up notes stay tied to the right issue.
* **Medical History** (`medical_history`, text, required): Relevant past conditions, surgeries, or treatments. This frames how the current condition is interpreted.
* **Medication Allergies** (`medication_allergies`, text, required): Every known medication allergy, or "None." This is critical before any new prescription is considered.
* **Current Medications** (`current_medications`, text, optional): Medications the patient currently takes, including dose if known, so interactions can be reviewed.
* **Medical Procedure** (`medical_procedure`, text, optional): Any procedure from the initial visit that this follow-up reviews, such as a surgery or a test.
* **Vital Signs** (`vital_signs`, note, optional): Record today's blood pressure, heart rate, temperature, and other vitals taken during the visit.
* **Patient Status** (`patient_status`, select_one, required): Select the option that best describes the condition today: Stable, Stable, needs monitoring, Improved, or Worsened.
* **Follow-Up Notes** (`follow_up_notes`, text, optional): Progress, symptoms, or concerns the patient raised, plus anything the provider wants flagged for the next visit.
* **Next Visit Date** (`next_visit`, date, optional): The date of the next scheduled follow-up, if one is needed.
* **Follow-Up Doctor** (`follow_up_doctor`, text, required): The name of the physician or provider responsible for this follow-up visit.
* **Next Visit Time** (`follow_up_time`, time, optional): The scheduled time of the next visit, if it has been set.
* **Patient Contact** (`contact`, text, optional): A phone number or email for scheduling or sharing results. Only enter what the patient has agreed to share.
* **Physician Notes** (`physician_notes`, text, optional): Additional clinical notes from the treating physician, such as recommended treatment changes.
* **Nurse Name** (`nurse_name`, text, optional): The nurse who recorded vital signs or assisted with the visit, for follow-up questions about the record.

## Before publishing
This form collects protected health information, so confirm your practice's policy on storing, sharing, and retaining these records before using it, and make sure it complies with the privacy regulations that apply in your region (such as HIPAA in the United States). Do not use this form to make or document medical decisions that require a licensed clinician's judgment — it is a record-keeping tool, not a diagnostic or treatment instrument, and it does not replace the physician's assessment or your institution's own required clinical documentation. Before going live, verify the "Patient Status" options match how your practice describes visit outcomes, and check with your compliance officer if you plan to collect contact details for scheduling. Add any practice-specific fields (such as insurance or referring provider) only if your workflow requires them.
