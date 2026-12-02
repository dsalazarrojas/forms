# Antidepressant Informed Consent Form - Help Guide

## Purpose

This form documents that a patient understands and voluntarily agrees to treatment with a prescribed antidepressant. It records the patient's identifying details, the diagnosis, the prescribed medication and its class, the purpose and expected benefits of treatment, and the common and serious risks discussed — including the black box warning about suicidal thoughts. It also documents the drug interactions, monitoring and follow-up plan, discontinuation plan, and alternative treatments that were reviewed. The completed, signed form provides the clinical record that informed consent was obtained before treatment began.

## How To Complete This Form

1. Enter your full name, date of birth, medical record number, the consent date, and your prescribing provider.
2. Select your diagnosis, the prescribed medication, and its medication class.
3. In the Purpose of Treatment section, describe why the medication is being prescribed, the expected benefits, and the expected timeline for effect.
4. In the Risks and Side Effects section, select the common side effects and serious risks that your provider discussed with you, and confirm whether the black box warning was covered.
5. In the Drug Interactions section, confirm what was reviewed about your current medications, alcohol and substance use, and dietary restrictions.
6. In the Monitoring and Follow-up section, describe the monitoring plan, follow-up schedule, and whether a discontinuation plan was discussed.
7. In the Alternative Treatments section, select the alternatives that were reviewed.
8. Confirm your questions were answered, that you understand the treatment, that consent is voluntary, and that you consent to treatment.
9. Sign and date the form. If you are a minor, your parent or guardian also signs; your provider and (if required) a witness sign as well.

## Field-by-Field Explanation

* **Patient Full Name** (`patient_name`, text, required): Enter your full name as it appears on your medical record.
* **Date of Birth** (`patient_dob`, date, required): Enter your date of birth.
* **Patient ID or MRN** (`patient_id`, text, required): Enter your medical record number (MRN) or other unique identifier.
* **Consent Date** (`consent_date`, date, required): Enter the date you gave consent for treatment.
* **Prescribing Provider** (`prescribing_provider`, text, required): Enter the name of your prescribing healthcare provider.
* **Diagnosis** (`diagnosis`, select_one, required): Select the primary diagnosis for your treatment.
* **Prescribed Medication** (`medication_name`, select_one, required): Select the name of the prescribed medication.
* **Medication Class** (`medication_class`, select_one, required): Select the type of medication (for example, SSRI, SNRI, or atypical antidepressant).
* **Purpose of Treatment** (`purpose_section`, note, optional): A section header for describing why the medication is prescribed.
* **Purpose of Medication** (`treatment_purpose`, text, required): Describe the purpose of the medication.
* **Expected Benefits** (`expected_benefits`, text, required): Describe the expected benefits of the treatment.
* **Timeline for Effect** (`timeline_for_effect`, text, required): Describe when you can expect improvements in your condition.
* **Common Side Effects** (`common_side_effects`, select_multiple, required): Select all common side effects that were discussed with your healthcare provider.
* **Serious Risks** (`serious_risks`, select_multiple, required): Select all serious side effects that were discussed with your healthcare provider.
* **Black Box Warning** (`black_box_warning`, select_one, required): Indicate if the black box warning about suicidal thoughts was discussed.
* **Current Medications Reviewed** (`current_medications`, select_one, required): Confirm if all your current medications were reviewed.
* **Alcohol and Substance Use Discussed** (`substance_use_discussed`, select_one, required): Indicate whether alcohol and substance interactions were discussed with your provider.
* **Dietary Restrictions** (`dietary_restrictions`, select_one, required): Confirm whether any dietary restrictions or interactions were discussed.
* **Monitoring Plan** (`monitoring_plan`, text, required): Describe how you will be monitored for treatment effectiveness and side effects.
* **Follow-up Schedule** (`follow_up_schedule`, text, required): Describe when follow-up appointments are scheduled.
* **Discontinuation Plan Discussed** (`discontinuation_plan`, select_one, required): Confirm if a plan for stopping the medication safely was discussed.
* **Alternative Treatments** (`alternatives_discussed`, select_multiple, required): Select all alternative treatments that were discussed with your healthcare provider.
* **Patient Questions** (`patient_questions`, select_one, required): Confirm if all patient questions were answered.
* **Patient Understanding** (`patient_understanding`, select_one, required): Indicate if you understand the treatment and its implications.
* **Voluntary Consent** (`voluntary_consent`, select_one, required): Confirm if consent was given voluntarily.
* **Patient Consent** (`patient_consent`, select_one, required): Confirm if you consent to treatment.
* **Patient Signature** (`patient_signature`, text, required): Type or draw your signature to confirm the details above.
* **Signature Date** (`signature_date`, date, required): Enter the date you signed the form.
* **Parent or Guardian Signature** (`guardian_signature`, text, optional): If you are a minor, enter your parent or guardian's signature.
* **Provider Signature** (`provider_signature`, text, required): Your healthcare provider's signature.
* **Witness Signature** (`witness_signature`, text, optional): If required, enter the witness's signature.

## Before publishing

- **Have it reviewed by legal and clinical staff**: This form documents a medical consent discussion and may become part of the medical record. Have your organization's legal and clinical reviewers confirm the risk lists, consent questions, and signatures meet your practice requirements before use.
- **Block submission on non-consent**: The patient consent question offers "Yes, I consent," "No, I do not consent," and "I need more time to decide." Set the form to block or flag submission unless the patient selects "Yes, I consent," so no signed consent is recorded when the patient declined.
- **Handle the "under pressure" answer carefully**: The voluntary-consent question includes "No, under pressure." Confirm with your reviewers how that answer should be routed — it should trigger a follow-up rather than being ignored.
- **Confirm the risk and medication lists match your practice**: The medication names, side effects, and serious risks listed are examples. Update them to the specific products and warnings your clinicians prescribe before publishing, and confirm the black box warning reflects current guidance.
- **Protect the health data**: This form contains diagnosis and mental-health information. Store it securely, limit access to authorized clinical staff, and follow your jurisdiction's health-privacy rules.
- **This is a template, not a substitute for a consent discussion**: The form records the discussion; it does not by itself ensure the consent was informed or legally sufficient. Clinicians must still conduct the discussion in person.

Note: This help guide is based on the provided YAML fields, and explanations are provided for every field to make the user understand the purpose and usage of each field.
