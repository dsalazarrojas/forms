# Postpartum Health Evaluation Form - Help Guide
## Purpose
This form is used by healthcare providers to record a structured evaluation of a patient's health after childbirth. It captures the patient's identifying details, the status of their postpartum checkup, recovery trends, and any complications such as bleeding, mood concerns, or breastfeeding issues. Providers use the completed form to document the visit and plan follow-up care.

## How To Complete This Form
1. Enter the patient's name, date of birth, the evaluation date, and your own name and role.
2. Work through the clinical sections in order: checkup status, recovery trend, bleeding, mood signs, urinary concerns, and breastfeeding support.
3. Record any relevant medical history, medications, allergies, and complications in the free-text fields.
4. State whether follow-up care is needed, describe it, then review the form for completeness before submitting.

## Field-by-Field Explanation
* **Patient First Name** (`patient_first_name`, text, required): Enter the patient's first name.
* **Patient Last Name** (`patient_last_name`, text, required): Enter the patient's last name.
* **Date of Birth** (`date_of_birth`, date, required): Select the patient's date of birth.
* **Evaluation Date** (`evaluation_date`, date, required): Select the date this evaluation was completed.
* **Evaluated By** (`evaluated_by`, text, required): Enter the name and role of the healthcare provider completing this evaluation.
* **Postpartum Checkup Status** (`postpartum_checkup`, select one, required): Select whether the patient's postpartum checkup is Completed, Scheduled, or Not Yet Scheduled.
* **Recovery Trend** (`recovery_trend`, select one, required): Select the overall trend of the patient's recovery - Improving, Stable, or Deteriorating.
* **Postpartum Bleeding Level** (`postpartum_bleeding`, select one, required): Select the current level of postpartum bleeding - None, Light, Moderate, or Heavy.
* **Bleeding Frequency** (`bleeding_frequency`, select one, optional): Select how often the patient is experiencing bleeding.
* **Bleeding Duration** (`bleeding_duration`, select one, optional): Select how long the bleeding has lasted.
* **Signs of Postpartum Depression** (`depression_signs`, select one, required): Indicate whether signs of postpartum depression are present.
* **Signs of Postpartum Anxiety** (`anxiety_signs`, select one, required): Indicate whether signs of postpartum anxiety are present.
* **Urinary Tract Concern** (`uti_concern`, select one, required): Indicate whether there is a concern about a urinary tract infection.
* **Breastfeeding Support Needed** (`breastfeeding_support_needed`, select one, required): Select whether the patient needs breastfeeding support.
* **Breastfeeding Care Notes** (`breastfeeding_care_notes`, text, optional): Describe any breastfeeding concerns or care provided.
* **Medication Allergies** (`medication_allergies`, text, optional): List any known medication allergies.
* **Medication Side Effects** (`medication_side_effects`, text, optional): Describe any side effects from current medications.
* **Medical History** (`medical_history`, text, optional): Note relevant medical history that could affect postpartum recovery.
* **Current Medical Conditions** (`current_conditions`, text, optional): List any current medical conditions.
* **Postpartum Complications** (`postpartum_complications`, text, optional): Describe any complications observed during the postpartum period.
* **Follow-Up Care Needed** (`follow_up_care_needed`, select one, required): Select whether follow-up care is required.
* **Follow-Up Care Details** (`follow_up_care_details`, text, optional): Describe the follow-up care that is needed.
* **Additional Notes** (`additional_notes`, text, optional): Add any other observations relevant to the patient's recovery.

## Before publishing
This form records protected health information and should only be completed by authorized healthcare staff. Store submissions in systems that meet the privacy and security requirements that apply to your practice and jurisdiction, and retain the records for as long as your organization's policy requires. This form is a documentation tool - it records observations and does not establish a diagnosis or replace your clinical judgment, standard screening instruments, or facility protocols. Make sure patients have given consent for their information to be collected, and only share the form with staff involved in the patient's care.

## Tips
* Complete the evaluation during or immediately after the postpartum visit so observations are current.
* Record objective details (frequency, duration, level) in the structured fields and add context in Additional Notes.
* If follow-up care is needed, describe the referral or next appointment clearly so care is not delayed.
