# Pain Psychology Patient Questionnaire - Help Guide

## Purpose
This questionnaire gathers information from patients experiencing chronic or acute pain about their pain and their psychological symptoms, such as anxiety, stress, or low mood. Clinicians use the answers to understand how pain and emotional state interact and to shape a treatment plan tailored to the patient. It collects the patient's identifying details, a description of their pain (location, frequency, intensity, duration), their psychological and medical symptoms, and their current medications.

## How To Complete This Form
1. Enter your patient ID if you have one, then your full name and date of birth.
2. Describe your pain: how long you have had it, how often it occurs, and how intense it is on a 1-10 scale.
3. Select all the areas where you feel pain and any symptoms that come with it.
4. Select the psychological symptoms you are currently experiencing.
5. Provide your medical history, current medications, other medical symptoms, and any treatment plan.
6. Review your answers and submit the form.

## Field-by-Field Explanation
* **Patient ID** (`patient_id`, number, optional): Enter your patient ID, if you have one.
* **Patient Name** (`patient_name`, text, required): Enter your full name.
* **Date of Birth** (`patient_dob`, date, required): Enter your date of birth.
* **Pain Duration (Days or Weeks)** (`pain_duration`, number, required): Enter how long you have been experiencing pain, in days or weeks.
* **Pain Frequency** (`pain_frequency`, number, required): Enter how often you experience pain, for example daily, weekly, or monthly.
* **Pain Intensity (1-10)** (`pain_intensity`, number, required): Rate your pain on a scale of 1 (minimal) to 10 (worst possible).
* **Pain Locations** (`pain_locations`, select multiple, required): Select all the areas where you feel pain, such as the head, neck, back, abdomen, or pelvis.
* **Pain Symptoms** (`pain_symptoms`, select multiple, required): Select all the symptoms you experience along with your pain, such as headache, fatigue, nausea, or dizziness.
* **Psychological Symptoms** (`psychological_symptoms`, select multiple, required): Select all the psychological symptoms you are currently experiencing, such as anxiety, depression, stress, or sleeplessness.
* **Medical History** (`medical_history`, text, required): Describe relevant parts of your medical history, such as previous illnesses, surgeries, or allergies.
* **Current Medications** (`medication`, text, optional): List any medications you are currently taking, including dosages if you know them.
* **Other Medical Symptoms** (`medical_symptoms`, select multiple, optional): Select any other medical symptoms you are experiencing, such as nausea, dizziness, cough, or diarrhea.
* **Treatment Plan** (`treatment_plan`, text, optional): Describe your current treatment plan, if you have one.

## Before Publishing
This questionnaire is a screening and information-gathering tool, not a diagnostic instrument, so do not present its results as a diagnosis or a validated psychological assessment. Responses contain sensitive health information, so follow your organization's privacy and records-handling rules and restrict access to clinical staff. If a response indicates thoughts of self-harm, treat it as urgent and follow your clinic's escalation procedure, including directing the patient to a crisis line or emergency care.
