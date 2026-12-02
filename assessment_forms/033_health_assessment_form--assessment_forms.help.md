# Health Assessment Form - Help Guide

## Purpose

This form captures a general health history and screening snapshot for a single visit. It is used by clinic staff, nurses, or wellness coordinators to record identifying information, chief concern, allergies, medications, past and family history, lifestyle factors, and vital signs. The resulting summary supports preventive counseling and referral decisions without replacing a full clinical examination.

## How To Complete This Form

Complete the form with the patient present and verify identifiers before you begin. Record name, date of birth, and assessment date first, then work through medical history and lifestyle questions exactly as the patient reports them. Leave optional fields blank only when the information is truly not available, and review allergies and medications aloud with the patient before saving.

## Field-by-Field Explanation

* **Patient Name** (`patient_name`, text, required): Full legal name matching the patient's record; ask for spelling if unsure.
* **Date of Birth** (`date_of_birth`, date, required): YYYY-MM-DD; used to confirm identity and age-appropriate screening.
* **Assessment Date** (`assessment_date`, date, required): Date the history is taken.
* **Chief Concern or Reason for Visit** (`chief_concern`, text, optional): One or two sentences in the patient's own words, for example persistent headache for two weeks.
* **Allergies** (`allergies`, text, optional): List specific allergen and reaction, or write None or Unknown.
* **Current Medications** (`current_medications`, text, optional): Include prescription, over-the-counter, and supplements with doses, or None.
* **Past Medical History** (`past_medical_history`, select_multiple, optional): Check all that apply; choose None of the above if the history is negative.
* **Family History** (`family_history`, text, optional): Conditions in parents, siblings, or children with relationship noted.
* **Smoking Status** (`smoking_status`, select_one, optional): Single best match for current tobacco use.
* **Alcohol Use** (`alcohol_use`, select_one, optional): Single best match for drinking frequency.
* **Exercise Frequency** (`exercise_frequency`, select_one, optional): Average physical activity per week recently.
* **Vital Signs and Measurements** (`vital_signs_notes`, text, optional): Record numeric values with units when taken today, for example BP 122/78 mmHg.
* **Health Risk Screening** (`health_risks_screening`, select_multiple, optional): Check each risk factor identified during the visit.
* **Recent Test Results** (`test_results`, text, optional): Summarize labs or screenings, or write Pending if results are not yet available.
* **Assessor Notes and Plan** (`assessor_notes`, text, optional): Free text for observations and overall risk impression.
* **Follow-Up Instructions** (`follow_up_instructions`, text, optional): Clear next steps, referrals, and when to return.

## Before publishing

This is a health-history intake form, not a diagnostic tool, and completing it does not establish a diagnosis, treatment plan, or compliance with any clinical guideline or screening mandate. It does not replace history-taking, examination, or counseling by a qualified clinician. Store completed forms as protected health information with access limited to authorized care team members, never collect more detail than your workflow requires, and have your clinical lead confirm that the condition lists and lifestyle questions fit your population. If you collect results for more than one patient, ensure your privacy notice covers this intake and that retention follows your medical-record policy.
