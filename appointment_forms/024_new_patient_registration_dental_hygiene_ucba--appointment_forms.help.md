# Dental Hygiene New Patient Registration - UCBA - Help Guide

## Purpose
This form registers new patients for dental hygiene services at the UCBA clinic, which is staffed by hygiene students under licensed supervision. It collects identification, contact, and health history so the team can prepare for your first visit, screen for conditions that affect treatment, and contact you or your emergency contact if needed. All clinical decisions will be made in person after the hygiene assessment.

## How To Complete This Form
Enter your legal name, date of birth, phone, email, and full mailing address for your chart. Add your emergency contact name, phone, and relationship, then list your primary physician, current medications, allergies, and medical conditions, using None where nothing applies. Describe your main dental concerns, approximate date of your last dental visit, and insurance information if any, then confirm that your information is accurate and that you consent to a hygiene assessment and cleaning. Submit one registration per patient.

## Field-by-Field Explanation
* **Patient Full Name** (`patient_full_name`, text, required): Full legal name for your clinic record.
* **Date of Birth** (`patient_date_of_birth`, date, required): YYYY-MM-DD. Verifies identity and age-related care considerations.
* **Phone Number** (`patient_phone`, text, required): Best number for reminders and schedule changes.
* **Email Address** (`patient_email`, email, required): Used for confirmations and pre-visit forms. Check spelling.
* **Street Address** (`home_address`, text, required): Mailing address for records.
* **City** (`city`, text, required): City for your address.
* **State or Province** (`state`, text, required): State or province, e.g., OH or Ontario.
* **ZIP or Postal Code** (`zip_code`, text, required): Postal code. Enter as text to preserve leading zeros.
* **Emergency Contact Name** (`emergency_contact_name`, text, required): Person to call if you need assistance during your visit.
* **Emergency Contact Phone** (`emergency_contact_phone`, text, required): Their best phone number.
* **Relationship to Emergency Contact** (`emergency_contact_relationship`, select_one, required): Choose Parent, Spouse or Partner, Child, Sibling, Friend, or Other.
* **Primary Care Physician** (`primary_physician`, text, optional): Your regular doctor's name and clinic, if any.
* **Current Medications** (`current_medications`, text, optional): List all medications and supplements, or write None. Important for bleeding and drug-interaction screening.
* **Allergies** (`allergies`, text, required): List drug, latex, food, or other allergies with reactions, or write None.
* **Medical Conditions** (`medical_conditions`, select_multiple, required): Select all that apply from the list, including None or Other.
* **Other Medical Details** (`medical_conditions_details`, text, optional): Describe any Other condition selected above.
* **Main Dental Concerns** (`dental_concerns`, text, optional): Your primary reasons for seeking hygiene care.
* **Date of Last Dental Visit** (`last_dental_visit`, date, optional): Approximate date if known. Leave blank if unsure.
* **Dental Insurance Provider** (`insurance_provider`, text, optional): Provider name or Self-Pay if uninsured.
* **Registration Acknowledgment** (`consent_acknowledgment`, select_one, required): Confirms your information is accurate and you consent to assessment and cleaning. If you need to discuss before consenting, staff will follow up and registration is not complete.

## Tips
* List medications and allergies completely — hygiene instructors review them before any treatment for your safety.
* Use None intentionally rather than leaving health fields blank so staff know you did not skip them.
* Bring your ID, insurance card, and medication list to your first appointment even after submitting this form.

## Before publishing
This is a dental hygiene intake for an educational clinic, not a medical diagnosis, treatment plan, or insurance determination. Have the clinic customize the medical-conditions list, allergy prompts, and emergency-contact requirements with its supervising faculty and privacy officer, and ensure the form is transmitted and stored with access controls appropriate for health information — this template alone does not make you HIPAA or FERPA compliant, and you should not claim such compliance. Hygiene care here is provided by students under supervision; include your supervision disclosure, scope of care, and referral path for needs outside hygiene scope. Clarify that submitting this registration does not guarantee an appointment slot and that insurance coverage, if any, is verified separately. The typed acknowledgment is an administrative consent to be assessed, not a full informed-consent or legal signature for treatment — obtain in-person informed consent before procedures. Retain records per your educational and health-records policy and offer a way to correct submitted information.
