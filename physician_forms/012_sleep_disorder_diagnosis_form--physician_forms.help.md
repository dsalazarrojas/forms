# Sleep Disorder Diagnosis Form - Help Guide

## Purpose

Captures the clinical history a physician needs when evaluating a patient for sleep problems: current sleep habits and quality, relevant medical history, environment, daytime symptoms such as excessive sleepiness, and details like prior sleep studies or treatments. It organizes the record into a sequence a clinician can follow during a consultation, then summarizes it into a working diagnosis and a plan for further investigation, treatment, and follow-up. The form is a documentation aid — the clinical assessment itself is made, and remains owned, by the licensed professional who completes it.

## How to complete this form

1. Fill in the general information and the sections on sleep habits, quality, environment, and medical history from the patient interview and your chart.
2. Add the specific symptom fields (time to fall asleep, night wakings, daytime sleepiness, snoring or breathing pauses, restless legs) that apply to this patient; skip any that do not.
3. Record relevant history such as prior sleep studies, previous treatments, family history, and lifestyle factors.
4. Close with your working and differential diagnosis, the planned investigations, treatment and follow-up, then add your name and the record date.

## Field guide

- **Patient General Information** (`general_information`, text, optional): Patient name, date of birth, sex, and internal identifier from your chart.
- **Sleep Habits** (`sleep_habits`, text, optional): Usual bedtime, sleep time, and schedule consistency.
- **Medical History** (`medical_history`, text, optional): Diagnoses, medications, and conditions relevant to sleep.
- **Sleep Quality** (`sleep_quality`, text, optional): Reported quality, including trouble falling or staying asleep.
- **Sleep Environment** (`sleep_environment`, text, optional): Noise, light, temperature, or shared sleeping space.
- **Working Sleep Diagnosis** (`sleep_diagnosis`, text, optional): Suspected diagnosis and supporting reasoning.
- **Chief Sleep Complaint** (`chief_complaint`, text, optional): Reason for visit in the patient's own words.
- **Time to Fall Asleep** (`sleep_latency`, text, optional): Typical minutes to sleep onset.
- **Night Wakings** (`night_wakings`, text, optional): Frequency and reason for nighttime awakenings.
- **Early-Morning Waking** (`early_wakings`, text, optional): Waking earlier than intended.
- **Daytime Sleepiness** (`daytime_sleepiness`, text, optional): Sleepiness, fatigue, or unintended napping, with scale score if used.
- **Snoring and Breathing Pauses** (`snoring_breathing`, text, optional): Reported snoring or witnessed breathing pauses.
- **Restless Legs and Movement** (`restless_legs`, text, optional): Leg discomfort or movements at rest.
- **Sleep Schedule and Shift Work** (`sleep_schedule`, text, optional): Irregular or shifting work schedules.
- **Caffeine, Alcohol, and Substances** (`caffeine_alcohol`, text, optional): Intake relevant to sleep.
- **Sleep-Relevant Medications** (`medications`, text, optional): Current prescribed or OTC medications.
- **Previous Sleep Studies** (`previous_sleep_studies`, text, optional): Findings from prior sleep studies or actigraphy.
- **Previous Treatments** (`previous_treatments`, text, optional): CPAP, oral appliances, CBT-I, or medications tried.
- **Family History of Sleep Disorders** (`family_history`, text, optional): Sleep disorders in immediate family.
- **Mood, Anxiety, and Stress** (`mood_and_stress`, text, optional): Mood and stress factors.
- **Assessment Summary** (`assessment_summary`, text, optional): Overall clinical impression.
- **Differential Diagnosis** (`differential_diagnosis`, text, optional): Diagnoses considered.
- **Investigations Plan** (`investigations_plan`, text, optional): Planned sleep studies or laboratory tests.
- **Treatment Plan** (`treatment_plan`, text, optional): Recommended lifestyle, therapy, or medication options.
- **Referral Plan** (`referral_plan`, text, optional): Referrals to other providers.
- **Follow-Up Plan** (`follow_up_plan`, text, optional): When and how to review the patient.
- **Physician Name** (`physician_signature`, text, optional): Physician completing the form.
- **Record Date** (`record_date`, date, required): Date the evaluation record was completed.
- **Physician Notes** (`physician_notes`, text, optional): Additional clinical notes.
- **Additional Notes** (`additional_notes`, text, optional): Administrative or follow-up notes.

## Before publishing

- Confirm each free-text field and any requested detail matches how your own clinic documents a sleep history — tailor the wording to your workflow and privacy policy.
- Review the finished record with the documenting physician before relying on it, and if the form is used to guide diagnosis, keep it consistent with your clinic's actual diagnostic workup. The template does not perform or claim a diagnosis and is not a certified medical device.
- Handle the record as protected health information: restrict access, store it on approved systems, and follow your organization's retention rules. Do not expose patient identifiers or other protected details in any public-facing content or export.
- Customize or replace the listed symptoms and fields to match the sleep questionnaire instruments your practice actually uses; adjust option lists and labels before sharing this form publicly.

Test the complete submission path, confirmation message, notification destination, export, and any workflow handoff with non-production data before sharing the public URL.