# Confidential Morbidity Report Form - Help Guide
## Purpose
This form is for healthcare providers reporting patient morbidity information to a public health department, such as for reportable infectious diseases or other conditions of public health interest. It captures identifying and demographic patient details (initials, date of birth, address), clinical information (diagnosis, symptoms, hospitalization, outcome), and the reporting physician's certification. Public health staff use the submitted data for surveillance, contact tracing, and response decisions — so accuracy and completeness directly affect those efforts.

## How To Complete This Form
1. Fill in the required fields marked with an asterisk (\*).
2. Enter the correct information for each field, and make sure to select relevant options when presented with selection fields.
3. Review the form for completeness before submitting it.
## Field-by-Field Explanation
- **Physician Full Name** (`physician_name`, text, \*): Enter your name as a healthcare provider.
- **Medical License Number** (`physician_license`, text, \*): Enter your medical license number.
- **Medical Specialty** (`specialty`, select_one, \*): Select your area of specialization (e.g., Internal Medicine, Family Medicine, etc.).
- **Facility Name** (`facility_name`, text, \*): Enter the name of the facility where you are reporting from.
- **Facility Address** (`facility_address`, text, \*): Enter the full address of the facility.
- **Facility Phone** (`facility_phone`, text): Enter the contact number of the facility.
- **Report Date** (`report_date`, date, \*): Enter the date you are submitting this report.
- **Patient Initials** (`patient_initials`, text, \*): Enter the patient's initials (first and last only).
- **Patient Date of Birth** (`patient_dob`, date, \*): Enter the patient's date of birth in MM/DD/YYYY format.
- **Patient Gender** (`patient_gender`, select_one, \*): Select the patient's gender (Male, Female, Non-Binary, Other).
- **Patient Address** (`patient_address`, text, \*): Enter the patient's full address.
- **Patient Phone** (`patient_phone`, text): Enter the patient's contact number.
- **Date of Diagnosis** (`diagnosis_date`, date, \*): Enter the date the patient was diagnosed.
- **ICD-10 Diagnosis Code** (`diagnosis_code`, text, \*): Enter the primary diagnosis code.
- **Diagnosis Description** (`diagnosis_description`, text, \*): Provide a detailed description of the diagnosis.
- **Disease Category** (`disease_category`, select_one, \*): Select the category of the disease (Infectious Disease, Chronic Disease, etc.).
- **Is This a Reportable Condition?** (`reportable_condition`, select_one, \*): Select whether this is a reportable condition (Yes Required Report, No Not Reportable, Unsure).
- **Symptom Onset Date** (`onset_date`, date): Enter the date the patient's symptoms began.
- **Was patient admitted?** (`hospitalization_required`, select_one, \*): Select whether the patient was admitted to the hospital.
- **Admission Date** (`admission_date`, date): If admitted, enter the admission date.
- **Discharge Date** (`discharge_date`, date): If discharged, enter the discharge date.
- **Patient Outcome** (`outcome`, select_one, \*): Select the patient's current status (Recovered, Recovering, Condition Stable, etc.).
- **Complications** (`complications`, text): Enter any complications or issues related to the patient's condition.
- **Treatment Provided** (`treatment_provided`, text, \*): Provide a description of the treatment provided to the patient.
- **Medications Prescribed** (`medications_prescribed`, text): List the medications prescribed to the patient.
- **Laboratory Results** (`lab_results`, text): Enter key laboratory findings.
- **Imaging Results** (`imaging_results`, text): Enter imaging results (e.g., X-ray, CT, MRI).
- **Risk Factors** (`risk_factors`, select_multiple): Select any patient risk factors (e.g., Smoking, Alcohol Use, etc.).
- **Are contacts traceable?** (`contact_tracing`, select_one, \*): Select whether contacts can be traced.
- **Is there a public health concern?** (`public_health_concern`, select_one, \*): Select whether there is a broader public health concern.
- **Additional Clinical Notes** (`additional_notes`, text): Enter any additional information or context about the patient.
- **Physician Certification** (`physician_signature`, select_one, \*): Select whether you certify this report.
- **Signature Date** (`signature_date`, date, \*): Enter the date you signed this report.

## Before Publishing

* **Confirm the reportable-condition list with the health department**: The `Is This a Reportable Condition` field should reflect the health department's current reportable conditions. Verify the list and any reporting deadlines locally before using this form, and make sure the ICD-10 code field is validated against current codes.
* **Protect patient confidentiality**: This form contains sensitive clinical and identifying data. Store completed reports securely, restrict access to authorized public health staff, and follow your organization's rules for sharing patient information; do not imply that using this form by itself makes transmission compliant.
* **Clarify the reporting pathway**: Decide whether providers submit this directly to the health department or through a facility intermediary, and publish the correct submission instructions and contact so reports reach the right place quickly.
* **Distinguish this from emergency reporting**: If immediate telephone reporting is required for certain conditions (for example, suspected outbreaks), state that requirement on the page linking to this form; a written form should not replace urgent direct notification where required.
* **Don't overstate scope**: This form is a reporting template, not a substitute for a jurisdiction's official reporting form or legal requirements. Provide a disclaimer that providers must follow their local health authority's instructions.
