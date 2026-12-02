# Clinical Research Assessment Form - Help Guide

## Purpose
This form is used by medical professionals and researchers to assess a patient's eligibility for participation in a clinical trial. It collects study details, patient demographics, medical history, vital signs, and the assessor's judgment on inclusion and exclusion criteria. The completed assessment records whether a patient meets the study's requirements and documents the consent and baseline status.

## How To Complete This Form
To complete this form, please follow these steps:

1.  Enter the study ID or protocol number and study title.
2.  Record the assessment date and your name and credentials as the assessor.
3.  Enter the patient's identification and demographic details.
4.  Record the patient's vital signs and any relevant lab results.
5.  Document the primary diagnosis, medications, allergies, and medical history.
6.  Evaluate the inclusion and exclusion criteria and set the eligibility status.
7.  Record the informed consent status and baseline assessment status.
8.  Enter the assessor's recommendation and any additional notes.

## Field-by-Field Explanation
* **Study ID or Protocol Number** (`study_id`, required): The unique identifier assigned to the clinical study or protocol.
* **Study Title** (`study_title`, required): The official title of the clinical study.
* **Assessment Date** (`assessment_date`, required): The date the eligibility assessment is performed.
* **Assessor Name** (`assessor_name`, required): The name of the person completing the assessment.
* **Assessor Credentials** (`assessor_credentials`, optional): The assessor's professional credentials, such as MD or RN.
* **Patient ID or MRN** (`patient_id`, required): The patient's unique identifier or medical record number.
* **Patient Name** (`patient_name`, required): The patient's full name.
* **Date of Birth** (`date_of_birth`, required): The patient's date of birth.
* **Gender** (`gender`, required): The patient's gender, as recorded for the study.
  * Male
  * Female
  * Other
  * Prefer not to say
* **Ethnicity** (`ethnicity`, optional): The patient's ethnicity, if collected for the study.
  * Hispanic or Latino
  * Not Hispanic or Latino
  * Prefer not to say
* **Race** (`race`, optional): The patient's race, if collected for the study.
  * American Indian or Alaska Native
  * Asian
  * Black or African American
  * Native Hawaiian or Pacific Islander
  * White
  * Other
  * Prefer not to say
* **Height in cm** (`height_cm`, optional): The patient's height in centimeters.
* **Weight in kg** (`weight_kg`, optional): The patient's weight in kilograms.
* **BMI** (`bmi`, optional): The patient's BMI, calculated from height and weight.
* **Blood Pressure Systolic** (`vital_signs_bp_systolic`, optional): Systolic blood pressure in mmHg.
* **Blood Pressure Diastolic** (`vital_signs_bp_diastolic`, optional): Diastolic blood pressure in mmHg.
* **Heart Rate** (`vital_signs_heart_rate`, optional): Heart rate in beats per minute.
* **Temperature** (`vital_signs_temperature`, optional): Body temperature in degrees Celsius.
* **Respiratory Rate** (`vital_signs_respiratory_rate`, optional): Respiratory rate in breaths per minute.
* **Primary Diagnosis** (`primary_diagnosis`, required): The patient's primary diagnosis relevant to the study.
* **Date of Diagnosis** (`diagnosis_date`, optional): The date of the primary diagnosis.
* **Disease Stage or Severity** (`disease_stage`, optional): The disease stage or severity, if applicable to the study.
* **Current Medications** (`current_medications`, required): All current medications, including dosages.
* **Medication Allergies** (`medication_allergies`, required): Any known medication allergies.
* **Other Allergies** (`other_allergies`, optional): Other allergies, such as food or latex.
* **Relevant Medical History** (`medical_history`, required): Past surgeries, conditions, or other relevant history.
* **Family Medical History** (`family_medical_history`, optional): Family history relevant to the study.
* **Social History** (`social_history`, optional): Smoking, alcohol, or drug use relevant to the study.
* **Recent Laboratory Results** (`lab_results_recent`, optional): Recent lab results with dates and values.
* **Inclusion Criteria Met** (`inclusion_criteria_met`, required): How many inclusion criteria the patient meets.
  * Yes, all
  * Yes, most
  * Some
  * None
* **Any Exclusion Criteria Present** (`exclusion_criteria_present`, required): Whether any exclusion criteria are present.
  * None
  * Yes, one
  * Yes, multiple
* **Exclusion Criteria Details** (`exclusion_criteria_details`, optional): A description of any exclusion criteria present.
* **Eligibility Status** (`eligibility_status`, required): The patient's overall eligibility status.
  * Eligible
  * Potentially Eligible
  * Not Eligible
  * Pending Further Review
* **Informed Consent Status** (`consent_status`, required): The current informed consent status.
  * Signed
  * Pending
  * Declined
  * Not Yet Approached
* **Consent Date** (`consent_date`, optional): The date informed consent was signed, if applicable.
* **Baseline Assessments Completed** (`baseline_assessments_completed`, required): How complete the baseline assessments are.
  * All Complete
  * Partially Complete
  * Not Started
* **Eligible for Randomization** (`randomization_eligible`, optional): Whether the patient is eligible for randomization.
  * Yes
  * No
  * Not Applicable
* **Assessor Recommendation** (`assessor_recommendation`, required): The assessor's recommendation for enrollment.
  * Enroll Immediately
  * Enroll After Conditions Met
  * Do Not Enroll
  * Needs Second Opinion
* **Additional Notes** (`additional_notes`, optional): Any other relevant information about eligibility or medical history.

## Tips
- Complete the form only after you have the patient's medical records and relevant lab results at hand.
- Fill in all required fields, since they are needed to determine eligibility.
- Record exclusion criteria and eligibility status carefully — these decisions affect whether the patient can enter the study.
- Follow your institution's procedures for handling patient data and informed consent.

## Before Publishing
This form collects highly sensitive patient data (medical history, medications, vital signs, and demographic information), so it must be handled in accordance with applicable health-privacy regulations and your institution's data protection policies. It must not be published as a general web form — this assessment should only be completed by authorized study staff on approved systems with appropriate access controls. Do not present this form as certifying medical validity, determining final eligibility, or replacing a formal eligibility review; it documents the assessor's evaluation and must be reviewed by the study team. Confirm the inclusion and exclusion criteria fields match the approved study protocol, and ensure consent status is recorded only after informed consent has been obtained according to the study's ethics requirements.
