# General Health Assessment Form

## Purpose

This form helps a clinic or care team collect a concise health snapshot during an initial or periodic visit. It is completed by the patient, a caregiver, or the assessing clinician and captures identification, history, current medications, allergies, chronic conditions, and consent for the assessment so the care team can plan appropriate follow-up.

## How to Complete This Form

1. Enter the patient's name, date of birth, and the assessment date.
2. Summarize medical history, list current medications and allergies, and select any chronic conditions that apply.
3. Record consent to proceed and add assessment notes on observations or recommended next steps.

## Field-by-Field Explanation

* **Patient Name** (`patient_name`, text, required): Full name of the person being assessed.
* **Date of Birth** (`date_of_birth`, date, optional): Used to confirm identity; leave blank if the patient prefers not to share on this form.
* **Assessment Date** (`assessment_date`, date, required): The date the assessment is performed.
* **Medical History Summary** (`medical_history`, text, optional): Prior illnesses, surgeries, or hospitalizations relevant to current care.
* **Current Medications** (`current_medications`, text, optional): All regular medications with doses and frequency.
* **Allergies and Reactions** (`allergies`, text, optional): Allergens and the type of reaction experienced.
* **Chronic Conditions** (`chronic_conditions`, select multiple, optional): Check all diagnosed conditions that apply.
* **Other Conditions or Details** (`other_conditions`, text, optional): Free text for conditions not in the list.
* **Consent to Health Assessment** (`consent_to_assess`, select one, required): Confirms the patient has been informed and agrees to be assessed.
* **Assessment Notes** (`assessment_notes`, text, optional): Clinician's observations, screening results, or referrals.

## Tips

* Complete medications and allergies as accurately as possible so the care team can avoid interactions or allergen exposure.
* If the patient is completing this alone, leave clinical notes blank for staff to fill in after review.

## Before Publishing

* This form collects health information and must be stored securely with access limited to authorized staff. Apply your privacy and retention policies and obtain consent before sharing data.
* This template does not diagnose, treat, or certify any medical condition and does not make your process compliant with health-privacy or clinical regulations on its own — have a qualified clinician review assessments and confirm that your workflow meets applicable local laws.
* Do not collect more identifying detail than you need for triage. Offer a paper or private-entry alternative if patients are concerned about entering health history online.
* Review the condition list and consent language with your clinical lead before first use so they match the populations you serve.
