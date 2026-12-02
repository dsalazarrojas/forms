# Dental Health Assessment Form - Help Guide

## Purpose

This form captures a focused dental history and screening assessment for a routine visit, new-patient intake, or hygiene recall. It is used by dental clinicians and hygienists to record the patient's chief complaint, dental and medical history, habits, current symptoms, and preventive needs. Responses guide the clinical examination and help create a personalized preventive and treatment plan without replacing the examination itself.

## How To Complete This Form

Complete the form with the patient at the start of the appointment, verifying name and date of birth first. Ask each question exactly as written and record answers in the patient's own words where indicated; for clinical findings, the clinician completes those fields after examination. Leave optional fields blank only when information is genuinely unavailable, and confirm allergies and medications aloud before proceeding.

## Field-by-Field Explanation

* **Patient Name** (`patient_name`, text, required): Full legal name matching the dental record.
* **Date of Birth** (`date_of_birth`, date, optional): YYYY-MM-DD for identification and age-appropriate care.
* **Assessment Date** (`assessment_date`, date, required): Date of this dental assessment.
* **Chief Complaint or Reason for Visit** (`chief_complaint`, text, optional): Main concern phrased by the patient, for example sensitivity to cold on the upper right.
* **Dental History** (`dental_history`, text, optional): Prior treatments, frequency of cleanings, and any ongoing concerns.
* **Relevant Medical History** (`medical_history`, text, optional): Conditions that affect dental management; share only what the patient volunteers as relevant.
* **Current Medications** (`medications`, text, optional): All prescriptions, over-the-counter drugs, and supplements, or None.
* **Allergies** (`allergies`, text, optional): Specific allergen and reaction, or None.
* **Tobacco Use** (`smoking_status`, select_one, optional): Single best match for current tobacco habits.
* **Oral Hygiene Routine** (`oral_hygiene`, select_one, optional): Current brushing and flossing frequency as reported.
* **Current Oral Symptoms** (`current_symptoms`, select_multiple, optional): Check every symptom present today; choose No current symptoms if the patient reports none.
* **Last Dental Visit** (`last_dental_visit`, text, optional): Approximate date or interval, for example March 2025 or about six months ago.
* **Clinician Findings** (`clinician_findings`, text, optional): Findings from the clinical examination; completed by the clinician only.
* **Recommended Treatment and Preventive Plan** (`recommended_treatment`, text, optional): Proposed treatments, preventive advice, and recall timing.
* **Assessor Name and Credentials** (`assessor_name`, text, required): Clinician accountable for the assessment.

## Before publishing

This form is a screening and intake aid, not a diagnosis, treatment authorization, or proof of compliance with any dental standard or infection-control regulation. A completed form does not replace a clinical examination, radiographic assessment where indicated, or individualized advice from a qualified dental provider. Store responses as protected health information with access limited to the care team, retain per your practice's record-retention policy, and have your supervising dentist review the medical-history and symptom options to ensure they fit your patient population before routine use.
