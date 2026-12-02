# Airflow Testing Appointment Consent Form - Help Guide

## Purpose

This form collects patient information and records informed consent for an airflow (pulmonary function) testing appointment. It gathers the patient's contact details, emergency contact, the specific test scheduled, relevant respiratory medical history, current symptoms, smoking history, medications, allergies, and recent illnesses. The completed, signed form documents that the patient received an explanation of the procedure, understood the risks, had their questions answered, consented to the test, and agreed to how their medical records and results will be used.

## How To Complete This Form

1. Enter the patient's name, date of birth, and contact information.
2. Provide the emergency contact details and, if applicable, the referring physician's name and phone.
3. Select the type of airflow test, and enter the appointment date, time, and location.
4. Answer the medical history questions about respiratory conditions, current symptoms, smoking history, medications, and allergies.
5. Indicate whether the patient has been ill or had surgery recently and describe it if so.
6. Confirm the consent items: explanation received, risks understood, questions answered, consent for testing, data usage, and results sharing.
7. Enter insurance details if applicable, then sign and date the form.

## Field-by-Field Explanation

* **First Name** (`patient_first_name`, text, required): Enter the patient's first name.
* **Last Name** (`patient_last_name`, text, required): Enter the patient's last name.
* **Date of Birth** (`date_of_birth`, date, required): Enter the patient's date of birth.
* **Patient ID** (`patient_id`, text, optional): Enter the patient's medical record number, if available.
* **Email Address** (`email`, email, required): Enter the patient's contact email address.
* **Phone Number** (`phone`, text, required): Enter the patient's contact phone number.
* **Street Address** (`address`, text, required): Enter the patient's street address.
* **City** (`city`, text, required): Enter the patient's city.
* **State** (`state`, text, required): Enter the patient's state or province.
* **ZIP Code** (`zip_code`, text, required): Enter the patient's ZIP or postal code.
* **Emergency Contact Name** (`emergency_contact_name`, text, required): Enter the full name of the emergency contact person.
* **Emergency Contact Phone** (`emergency_contact_phone`, text, required): Enter the phone number of the emergency contact person.
* **Referring Physician** (`referring_physician`, text, optional): Enter the name of the referring physician, if applicable.
* **Physician Phone** (`physician_phone`, text, optional): Enter the phone number of the referring physician, if applicable.
* **Type of Airflow Test** (`test_type`, select_one, required): Select the type of airflow test being performed.
* **Appointment Date** (`appointment_date`, date, required): Enter the scheduled appointment date.
* **Appointment Time** (`appointment_time`, time, required): Enter the scheduled appointment time.
* **Appointment Location** (`appointment_location`, text, required): Enter the location where the test will be performed.
* **Relevant Medical History** (`medical_history`, select_multiple, required): Select any relevant respiratory conditions from the list, or select None.
* **Current Symptoms** (`current_symptoms`, select_multiple, required): Select any current symptoms the patient is experiencing, or select None.
* **Smoking History** (`smoking_history`, select_one, required): Indicate the patient's smoking history.
* **Current Respiratory Medications** (`medications`, text, optional): List any medications the patient is taking for respiratory conditions.
* **Allergies** (`allergies`, text, optional): List any allergies the patient has, or write None.
* **Recent Illness or Surgery** (`recent_illness`, select_one, required): Indicate whether the patient has been ill or had surgery within the last 4 weeks.
* **Illness Details** (`illness_details`, text, optional): Describe any recent illnesses or surgeries if the previous answer was Yes.
* **Procedure Explanation Received** (`procedure_explanation`, select_one, required): Indicate whether the patient received an explanation of the testing procedure.
* **Risks Understood** (`risks_understood`, select_one, required): Indicate whether the patient understands the risks associated with the test.
* **Questions Answered** (`questions_answered`, select_one, required): Indicate whether the patient's questions have been answered.
* **Consent for Testing** (`consent_given`, select_one, required): Indicate whether the patient consents to the testing procedure.
* **Data Usage Consent** (`data_usage_consent`, select_one, required): Indicate whether the patient consents to their medical records being used for this appointment.
* **Results Sharing Permission** (`results_sharing`, select_one, required): Indicate whether the test results may be shared with the referring physician or other providers.
* **Preparation Instructions Received** (`preparation_instructions`, select_one, required): Indicate whether the patient received preparation instructions for the test.
* **Special Accommodations Needed** (`special_accommodations`, text, optional): Describe any accessibility or other special needs the patient has.
* **Insurance Provider** (`insurance_information`, text, optional): Enter the patient's insurance company, if applicable.
* **Insurance ID Number** (`insurance_id`, text, optional): Enter the patient's insurance policy or ID number, if applicable.
* **Patient Signature** (`patient_signature`, text, required): Type or draw the patient's signature to confirm consent.
* **Signature Date** (`signature_date`, date, required): Enter the date the form was signed.
* **Witness Signature** (`witness_signature`, text, optional): Enter the healthcare provider's signature, if required.

## Before publishing

- **Have it reviewed by clinical and compliance staff**: This form documents consent for a medical test and becomes part of the clinical record. Have your clinical and legal reviewers confirm the consent questions, risk language, and signature requirements match your practice.
- **Block submission on non-consent**: The consent questions offer Yes and No answers. Configure the form so that a "No, I do not consent" answer on Consent for Testing, Data Usage Consent, or Risks Understood blocks or flags submission so no signed consent is recorded when the patient declined.
- **Confirm the test list and prep details**: The test types (spirometry, peak flow, lung volume, and so on) and preparation instructions are examples. Update them to match the tests your facility actually performs and the preparation instructions you provide.
- **Secure the health data**: The form collects a date of birth, medical history, symptoms, medications, insurance details, and signatures. Store it securely, limit access to authorized staff, and follow your jurisdiction's health-privacy rules.
- **Confirm how results sharing works**: The results-sharing question offers "share with referring physician," "share with all providers," and "do not share." Make sure the routing your staff follows matches the option the patient selects.
- **This is a template, not a substitute for a consent discussion**: The form records the discussion and consent; it does not by itself ensure the consent was informed or legally sufficient. Clinicians must still conduct the discussion with the patient.

Note: This help guide is based on the provided YAML fields, and explanations are provided for every field to make the user understand the purpose and usage of each field.
