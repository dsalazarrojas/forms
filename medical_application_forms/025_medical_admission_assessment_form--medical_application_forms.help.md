# Medical Admission Assessment Form - Help Guide

## Purpose

This form is used by hospital or clinic staff to collect the information needed when a patient is admitted. It captures the patient's identity, contact details, medical history, current conditions, allergies and medications, the reason for admission, and an emergency contact. The admitting clinician completes it to inform the care plan and record the patient's consent to the admission.

## How To Complete This Form

To complete this form, follow these steps:

1. Enter the patient's full legal name and date of birth.
2. Record the patient's contact details, the admission date and time, and the reason for admission.
3. Describe the patient's medical history, current conditions, and any allergies or medications, including dosages.
4. Provide an emergency contact name, phone number, and relationship.
5. Enter the name of the admitting clinician completing the assessment.
6. Add any relevant clinical observations to the notes.
7. Have the patient or guardian sign to confirm the information is accurate before submitting.

## Field-by-Field Explanation

* **Patient Full Name** (`patient_full_name`, text, required): Full legal name of the patient being admitted.
* **Date of Birth** (`date_of_birth`, date, required): Patient's date of birth.
* **Patient Email** (`patient_email`, email, optional): Email address for the patient or their guardian.
* **Patient Phone** (`patient_phone`, text, required): Best phone number to reach the patient or their guardian.
* **Admission Date** (`admission_date`, date, required): Date of the admission.
* **Admission Time** (`admission_time`, time, optional): Time of the admission.
* **Medical History** (`medical_history`, text, optional): Notable past illnesses, surgeries, or hospitalizations.
* **Current Medical Conditions** (`medical_conditions`, text, optional): Any conditions the patient is currently managing, such as diabetes or hypertension.
* **Allergies and Medications** (`allergies_and_medications`, text, optional): List known allergies and current medications, including dosages.
* **Reason for Admission** (`reason_for_admission`, text, required): Why the patient is being admitted.
* **Emergency Contact Name** (`emergency_contact_name`, text, required): Name of the person to contact in an emergency.
* **Emergency Contact Phone** (`emergency_contact_phone`, text, required): Phone number of the emergency contact.
* **Relationship to Patient** (`emergency_contact_relationship`, text, optional): How the emergency contact is related to the patient.
* **Admitting Clinician** (`admitting_clinician`, text, required): Name of the clinician completing the assessment.
* **Assessment Notes** (`assessment_notes`, note, optional): Additional clinical observations relevant to the admission.
* **Patient or Guardian Signature** (`patient_signature`, text, required): Signature confirming the information provided is accurate.

## Before Publishing

This form captures protected health information, so it must only be used within your facility's secure workflow and in line with applicable privacy regulations such as HIPAA in the United States - do not use a public web form that sends medical details to an unprotected inbox. It is an administrative intake tool and does not replace the clinical assessment, and it does not certify the suitability of any treatment. Verify that the medication and allergy details are confirmed by the care team rather than treated as final on submission, and confirm that your organization's admission and consent procedures are reflected in the signature step.
