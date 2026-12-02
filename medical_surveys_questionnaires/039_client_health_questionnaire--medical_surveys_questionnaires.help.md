# Client Health Questionnaire - Help Guide

## Purpose

This questionnaire collects a client's medical history and current health status before an appointment or as part of an intake process. It gathers basic demographics (name, date of birth, gender), the reason for the visit, current symptoms, pain, diagnosed conditions, medications, allergies, surgeries, family history, and lifestyle habits such as smoking, alcohol, exercise, diet, and sleep. Healthcare providers use the responses to prepare for the appointment, understand the client's background, and document their history in the medical record.

## How To Complete This Form

1. Enter your personal details, including your first and last name, email address, and phone number.
2. Provide your date of birth and gender.
3. Describe the reason for your visit, your current symptoms, and any pain you are experiencing.
4. List your current medications, allergies, past surgeries and hospitalizations, and family medical history.
5. Answer the questions about your lifestyle habits (smoking, alcohol, exercise, diet, sleep).
6. Confirm that all information provided is accurate, then enter today's date and submit.

## Field-by-Field Explanation

* **First Name** (`patient_first_name`, text, required): Enter your legal first name.
* **Last Name** (`patient_last_name`, text, required): Enter your legal last name.
* **Email Address** (`patient_email`, email, required): Enter your primary contact email address.
* **Phone Number** (`patient_phone`, text, required): Enter the best phone number where you can be reached.
* **Date of Birth** (`date_of_birth`, date, required): Enter your date of birth in MM/DD/YYYY format.
* **Gender** (`gender`, select_one, required): Select your gender. This is part of the standard medical record.
* **Height** (`height`, text, required): Enter your height in feet and inches or centimeters.
* **Weight** (`weight`, text, required): Enter your weight in pounds or kilograms.
* **Chief Complaint** (`chief_complaint`, text, required): Describe the main reason for your visit.
* **Current Symptoms** (`current_symptoms`, text, required): Describe the symptoms you are currently experiencing.
* **When Did Symptoms Start?** (`symptom_onset`, date, optional): Enter the date when your symptoms started, if you know it.
* **How Often Do Symptoms Occur?** (`symptom_frequency`, select_one, required): Select how often your symptoms occur.
* **What Triggers Your Symptoms?** (`symptom_triggers`, text, optional): Describe anything that makes your symptoms worse, if you know it.
* **What Relieves Your Symptoms?** (`symptom_relief`, text, optional): Describe anything that makes your symptoms better, if anything does.
* **Current Pain Level** (`pain_level`, select_one, required): Select your current pain level from no pain (0) to very severe (9-10).
* **Where Is the Pain Located?** (`pain_location`, text, optional): Describe the body area where you feel pain.
* **Current Medical Conditions** (`medical_conditions`, text, required): List any diagnosed medical conditions you currently have.
* **Chronic Conditions** (`chronic_conditions`, select_multiple, required): Select any long-term conditions that apply to you.
* **Current Medications** (`current_medications`, text, required): List any medications you are currently taking, including dosages.
* **Do You Take Medications as Prescribed?** (`medication_adherence`, select_one, optional): Select how often you take your medications as prescribed.
* **Drug Allergies** (`drug_allergies`, text, optional): List any medication allergies you have, or write None.
* **Food Allergies** (`food_allergies`, text, optional): List any food allergies you have, or write None.
* **Previous Surgeries** (`previous_surgeries`, text, optional): List any surgeries you have had, with dates if possible.
* **Previous Hospitalizations** (`hospitalizations`, text, optional): List any hospitalizations, with dates and reasons if possible.
* **Family Medical History** (`family_history`, text, required): Describe relevant medical conditions in your parents, siblings, or children.
* **Immunization Status** (`immunization_status`, select_one, required): Select whether your immunizations are up to date.
* **Smoking Status** (`smoking_status`, select_one, required): Select your tobacco use status.
* **Alcohol Use** (`alcohol_use`, select_one, required): Select how often you drink alcohol.
* **Recreational Drug Use** (`recreational_drug_use`, select_one, required): Select your recreational drug use status, or Prefer Not to Answer.
* **Exercise Habits** (`exercise_habits`, text, optional): Describe how often and how you exercise.
* **Typical Diet** (`diet_description`, text, optional): Describe your typical eating habits.
* **Sleep Patterns** (`sleep_patterns`, text, optional): Describe your usual hours and quality of sleep.
* **Mental Health Concerns** (`mental_health_concerns`, text, optional): Describe any depression, anxiety, or other mental health concerns.
* **For Women - Are You Pregnant or Breastfeeding?** (`women_health`, select_one, optional): Select the option that applies, if you wish to answer.
* **Additional Health Information** (`additional_health_info`, text, optional): Share anything else relevant to your care.
* **I Confirm All Information Is Accurate** (`information_accuracy`, select_one, required): Confirm that the information you provided is accurate and truthful.
* **Questionnaire Date** (`questionnaire_date`, date, required): Enter today's date.

## Before publishing

- **Make sure the right staff will see the data**: This form collects sensitive health information. Restrict access to the clinical team that needs it, store submissions securely, and follow your jurisdiction's health-privacy rules (for example, HIPAA in the United States).
- **Let clients skip what they can skip**: Questions about drug use, alcohol, pregnancy, and mental health are sensitive. The form marks several of them optional or includes a Prefer Not to Answer option — keep those choices available and don't force answers that the care workflow doesn't require.
- **Block submission if the client does not confirm**: The accuracy question offers "I Confirm" and "I Do Not Confirm." Set the form to block or flag submission unless the client confirms, so no record is stored against a stated disclaimer.
- **Review the medical-language claims**: This is a data-collection form. It does not diagnose, calculate a BMI, or assess risk on its own — make sure any accompanying copy does not imply that filling it out replaces a medical evaluation.
- **Confirm the required fields match your intake process**: Several history fields are marked required. Confirm the ones your clinic actually needs before going live, and decide whether self-reported "None" answers are acceptable for allergies and conditions.
- **This is a template, not medical advice**: Have a clinician and your compliance team review the questions and the disclaimer before publishing.

Note: This help guide is based on the provided YAML fields, and explanations are provided for every field to make the user understand the purpose and usage of each field.
