# Urgent Care Patient Information Form - Help Guide

## Purpose
This form collects the information an urgent care center needs before seeing a patient. Patients, or a parent or guardian for a minor, provide identifying details, the reason for today's visit, allergies, medications, medical history, and emergency contact information. The registration and clinical staff use the answers to prepare for the visit, verify identity and insurance, and confirm consent to treatment.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the patient's first and last name as they appear on an ID.
2. Enter the date of birth and a phone number where the care team can reach you.
3. Provide your email address if you would like visit reminders and an after-visit summary.
4. Describe the reason for today's visit and when the symptoms started.
5. List any allergies and current medications. Write "none" if there are none.
6. Provide medical history, emergency contact information, and optional insurance details.
7. Confirm consent to evaluation and treatment before submitting.

## Field-by-Field Explanation

* **First Name** (first_name, `text`, required): The patient's first name, exactly as it appears on a government-issued ID.
* **Last Name** (last_name, `text`, required): The patient's last name, exactly as it appears on a government-issued ID.
* **Date of Birth** (date_of_birth, `date`, required): Used to confirm identity and eligibility. Enter it in month, day, year order.
* **Phone Number** (phone_number, `text`, required): The best number to reach the patient today. A staff member may call to confirm the visit.
* **Email Address** (email_address, `email`, optional): Used for visit reminders and the after-visit summary. Leave blank if you prefer not to receive email.
* **Reason for Visit** (current_symptoms, `text`, required): A short description of the symptoms or problem. Be specific about what is wrong and how severe it is.
* **When Did Symptoms Start?** (symptom_start_date, `date`, required): The date symptoms first began, which helps the provider understand the situation.
* **Allergies** (allergies, `text`, required): Any medication, food, or environmental allergies. This is critical safety information, so write "none" if there are none.
* **Current Medications** (current_medications, `text`, required): Regular medications, supplements, or doses if you know them. Write "none" if the patient takes none.
* **Medical History** (medical_history, `text`, optional): Relevant chronic conditions, past surgeries, or hospitalizations that could affect today's care.
* **Emergency Contact Name** (emergency_contact_name, `text`, required): A person to contact if the care team needs to reach someone about the patient.
* **Emergency Contact Phone** (emergency_contact_phone, `text`, required): A working phone number for that emergency contact.
* **Insurance Provider** (insurance_provider, `text`, optional): The name of the patient's insurance company, if they have one.
* **Insurance Policy Number** (insurance_policy_number, `text`, optional): The policy or member ID printed on the insurance card. If you do not have insurance, leave these fields blank.
* **I Consent to Evaluation and Treatment** (consent_to_treat, `select_one`, required): Your authorization for the provider to evaluate the patient and provide care. For a minor patient, a parent or guardian must answer.
* **Additional Notes** (additional_notes, `text`, optional): Any other information that could help the care team, such as accessibility needs or a preferred language.

## Tips
* Have the patient's ID and insurance card ready so names and numbers match exactly.
* Bring a list of current medications and allergies if you do not know them from memory.
* A parent or legal guardian must complete and consent for patients under 18.
* In a medical emergency, call local emergency services instead of completing this form.

## Before publishing
* This form captures health information. Before using it, confirm your facility's processes protect patient data in line with applicable privacy laws such as HIPAA, and secure any submissions accordingly.
* The consent question is a general treatment consent and does not replace the facility's required consent documents, notices of privacy practices, or other forms the registration desk collects. Keep the original signed documents in the patient record.
* This form does not provide medical advice or guarantee treatment; it is an intake and registration tool. Do not state or imply that submitting it creates a physician-patient relationship or replaces an in-person evaluation.
* Have a clinician review the intake questions to confirm the information gathered is appropriate for your urgent care workflow before publishing.
