# Antimicrobial Therapy Assessment - Help Guide
## Purpose
The Antimicrobial Therapy Assessment form is used by a qualified clinician (such as a pharmacist or physician in an antimicrobial stewardship program) to review a patient's antibiotic therapy. It captures the patient's key details, the infection being treated, the current regimen, and the reviewer's assessment of drug selection, dosing, route, and duration against local guidelines. The reviewer uses it to document whether an intervention (for example, de-escalation, dose change, or IV-to-oral conversion) is recommended and whether the provider accepted it. The completed form becomes part of the patient's medical record and supports stewardship reporting.

## How To Complete This Form

1. Confirm the patient's identity and have the medical record available before you begin.
2. Enter the patient ID, age, gender, and the assessment date.
3. Record the facility, unit or department, admitting diagnosis, and the type and site of infection.
4. Document the current antibiotic regimen, the therapy start date, whether the indication is documented, and what cultures and susceptibility results are available.
5. Assess drug selection, dosing, renal adjustment, route, IV-to-oral candidacy, and duration, selecting the option that best reflects your clinical judgment.
6. Note drug interactions and any adverse effects observed.
7. If an intervention is recommended, select the type, add details, and record the provider's response.
8. Enter the follow-up timing, the patient's clinical outcome, and complete the reviewer fields.

## Field-by-Field Explanation

* **Patient ID** (`patient_id`, `text`, required): The patient's medical record number.
* **Patient Age** (`patient_age`, `number`, required): The patient's age in years.
* **Patient Gender** (`patient_gender`, `select_one`, required): The patient's gender.
* **Assessment Date** (`assessment_date`, `date`, required): The date of the review.
* **Facility Name** (`facility_name`, `text`, required): The hospital or clinic where the patient is being treated.
* **Unit or Department** (`unit_or_department`, `select_one`, required): Where the patient is located (for example, ICU or internal medicine).
* **Admitting Diagnosis** (`admitting_diagnosis`, `text`, required): The primary diagnosis on admission.
* **Type of Infection** (`infection_type`, `select_one`, required): The category of infection, or "No infection" if none.
* **Specific Infection Site** (`infection_site`, `text`, optional): The specific location of the infection, if applicable.
* **-- Antimicrobial Therapy --** (section note): Details about the current antibiotic therapy.
* **Current Antibiotic Regimen** (`current_antibiotics`, `text`, required): All antibiotics currently prescribed.
* **Therapy Start Date** (`start_date`, `date`, required): When the antibiotic was started.
* **Indication Documented** (`indication_documented`, `select_one`, required): Whether the reason for antibiotics is documented in the record.
* **Cultures Obtained** (`culture_obtained`, `select_one`, required): Whether cultures were taken before starting antibiotics.
* **Culture Results** (`culture_results`, `text`, optional): Culture results, if available.
* **Organism Identified** (`organism_identified`, `text`, optional): The pathogen name, if known.
* **Susceptibility Testing Done** (`susceptibility_testing`, `select_one`, required): Whether susceptibility results are available, pending, or not done.
* **-- Therapy Appropriateness --** (section note): Rating of how well the therapy fits the patient.
* **Drug Selection Appropriateness** (`drug_selection`, `select_one`, required): Whether the drug choice fits the infection and local guidelines.
* **Dosing Appropriateness** (`dosing_appropriateness`, `select_one`, required): Whether the dose and frequency are correct.
* **Renal Dose Adjustment** (`renal_adjustment`, `select_one`, required): Whether a renal dose adjustment was needed and made.
* **Route Appropriateness** (`route_appropriateness`, `select_one`, required): Whether the IV or oral route is appropriate.
* **Candidate for IV to Oral Conversion** (`iv_to_oral_candidate`, `select_one`, required): Whether the patient can switch to oral therapy.
* **Duration Assessment** (`duration_assessment`, `select_one`, required): Whether the planned duration is appropriate, too long, or too short.
* **Recommended Duration** (`recommended_duration`, `number`, optional): The recommended duration in days.
* **De-escalation Opportunity** (`de_escalation_opportunity`, `select_one`, required): Whether therapy can be narrowed.
* **De-escalation Recommendation** (`de_escalation_recommendation`, `text`, optional): The suggested narrower agent, if any.
* **Drug Interactions** (`drug_interactions`, `select_one`, required): The level of any interactions identified.
* **Adverse Effects Observed** (`adverse_effects`, `select_one`, required): The severity of any side effects observed.
* **Adverse Effects Description** (`adverse_effects_description`, `text`, optional): Description of any adverse effects.
* **-- Stewardship Interventions --** (section note): Recommended next actions.
* **Intervention Recommended** (`intervention_recommended`, `select_one`, required): Whether a stewardship intervention is needed.
* **Type of Intervention** (`intervention_type`, `select_multiple`, required): All interventions recommended (discontinue, de-escalate, change dose, IV-to-oral, shorten duration, switch agent, obtain cultures, or none).
* **Intervention Details** (`intervention_details`, `text`, optional): Description of the recommended intervention.
* **Provider Response** (`provider_response`, `select_one`, optional): Whether the provider accepted, partially accepted, or rejected the intervention.
* **Follow-up Needed** (`follow_up_needed`, `select_one`, required): When an additional review is needed.
* **Clinical Outcome** (`clinical_outcome`, `select_one`, required): The patient's response to therapy.
* **Reviewer Name** (`reviewer_name`, `text`, required): The name of the clinician completing the assessment.
* **Reviewer Credentials** (`reviewer_credentials`, `text`, required): The reviewer's professional title or credentials.
* **Assessment Completion Date** (`assessment_complete_date`, `date`, required): The date the assessment was completed.

## Tips

* Enter accurate and complete information; the form may become part of the patient's medical record.
* If you are unsure about any information, consult the patient's healthcare team before recording it.
* Complete the assessment as soon as practical after the patient's admission or a change in condition, and update it if the therapy changes.
* For "Unable to assess" options, note the reason in the appropriate text field so the record is clear.

## Before Publishing

- This form documents a clinician's assessment for an antimicrobial stewardship program; it is not a substitute for a clinician's independent judgment, and it does not make, validate, or guarantee any treatment decision. Recommendations recorded here must be made by qualified staff following your facility's stewardship policy and current local or national guidelines.
- The form collects protected health information (patient ID, diagnosis, infection details, therapy). Ensure the workflow stores, transmits, and retains it in line with applicable privacy law (for example HIPAA or GDPR) and your organization's records policy.
- The "Appropriate / Inappropriate" ratings reflect the reviewer's judgment against institutional guidelines — do not present them as regulatory compliance or as an official quality certification.
- Confirm that the staff completing the form have the required credentials to assess therapy, and that the intervention/response fields feed into your stewardship workflow rather than being left as static notes.
