# Neuro Rehabilitation Assessment Form - Help Guide

## Purpose

This form documents a structured neuro rehabilitation intake assessment for a single patient encounter. It is used by rehabilitation clinicians, therapists, and coordinating nurses to capture the referring diagnosis, current neurological symptoms, examination findings, cognitive and functional status, and the agreed treatment and follow-up plan. The completed form creates a shareable clinical summary that supports handoffs between disciplines.

## How To Complete This Form

Complete the form during or immediately after the face-to-face assessment, using the medical record and patient or caregiver interview. Enter the patient identifiers and assessment date first, then mark all current neurological symptoms that apply, summarize medical history and medications, and record examination and cognitive findings. Finish by documenting goals, the recommended treatment plan, follow-up details, and the required assessor name.

## Field-by-Field Explanation

* **Patient Name** (`patient_name`, text, required): Full legal name matching the medical record. Use the name the patient uses for care, adding preferred name in parentheses if different.
* **Date of Birth** (`date_of_birth`, date, optional): YYYY-MM-DD. Used to confirm identity and calculate age-related norms.
* **Assessment Date** (`assessment_date`, date, required): Date the assessment is performed, not the referral date.
* **Referring Diagnosis** (`referring_diagnosis`, text, required): Primary neurological condition prompting rehabilitation, for example ischemic stroke, traumatic brain injury, or multiple sclerosis.
* **Current Neurological Symptoms** (`neurological_symptoms`, select_multiple, optional): Check every symptom the patient reports or you observe today; leave unchecked if not present.
* **Relevant Medical History** (`medical_history`, text, optional): Concise prior strokes, seizures, surgeries, and comorbidities that affect rehabilitation. Keep to clinically relevant facts.
* **Current Medications** (`current_medications`, text, optional): List drug, dose, and frequency, or write None if the patient takes no medications.
* **Neurological Examination Findings** (`neurological_examination`, text, optional): Free-text summary of motor strength, sensation, reflexes, coordination, and cranial nerves.
* **Cognitive Status** (`cognitive_status`, select_one, optional): Choose the single best global descriptor; use Not formally assessed if no screening was done.
* **Functional Mobility** (`functional_mobility`, select_one, optional): Current level of assistance for mobility in this setting.
* **Rehabilitation Goals** (`therapy_goals`, text, optional): Patient-centered short-term goals, ideally phrased with the patient.
* **Recommended Treatment Plan** (`treatment_plan`, text, optional): Planned disciplines, frequency, duration, and referrals; be specific enough for scheduling.
* **Follow-Up Plan** (`follow_up_plan`, text, optional): Next visit date, owner, and pending imaging or labs.
* **Patient or Guardian Acknowledgment** (`patient_signature`, text, optional): Typed name of the person confirming the information; this is an acknowledgment, not a legal signature.
* **Assessor Name and Credentials** (`assessor_name`, text, required): Name and credentials of the clinician accountable for the assessment (e.g., J. Smith, PT, DPT).
* **Assessor Signature Date** (`assessor_date`, date, optional): Date the assessor completes the form.

## Before publishing

This form is an internal clinical documentation aid, not a diagnostic instrument, order set, or proof of medical necessity. It does not certify any regulatory standard, disability determination, or insurance authorization, and a typed name is not a legal or electronic signature under HIPAA or e-signature rules. Do not use it to prescribe medication or to replace a full neurological examination by a qualified provider. Store completed forms as protected health information with access limited to the care team, retain per your organization's medical-record retention policy, and have your compliance or legal team review the language before routine clinical use. Customize the symptom and mobility options to match the populations you serve.
