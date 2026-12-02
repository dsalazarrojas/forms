# Medical Procedure Assessment Form — Help Guide

## Purpose

This form documents a structured pre-procedure assessment — who performed the review, when it was completed, the procedure and its indication, relevant history, medications, allergies, preparation checks, anesthesia plan, site, risk concerns, and the decision to proceed, modify, postpone, or cancel. It is used by clinical staff as an assessment record and handoff tool, not as the procedure note itself, and it captures only the information needed to support a safe, well-communicated plan.

## How To Complete This Form

Complete the form at the time of the assessment using the chart as your source — do not copy an entire record into free-text fields. Verify consent, site, time-out, equipment, and labs/imaging where applicable by checking the preparation items that were actually completed, then select an outcome and describe follow-up so the next clinician knows what is expected.

## Field-by-Field Explanation

* **Assessor Name** (`assessor_name`, `text`, required): Clinician documenting this assessment.
* **Assessor Role** (`assessor_role`, `text`, required): Professional role for accountability and routing.
* **Assessment Date** (`assessment_date`, `date`, required): Date the assessment was documented.
* **Procedure Name** (`procedure_name`, `text`, required): Exact procedure name being assessed.
* **Procedure Date** (`procedure_date`, `date`, optional): Scheduled or actual procedure date.
* **Indication for Procedure** (`indication_for_procedure`, `text`, required): One- to two-sentence reason for the procedure.
* **Relevant Medical History** (`relevant_history`, `text`, optional): Focused history pertinent to procedural risk.
* **Current Medications** (`current_medications`, `text`, optional): Meds that affect bleeding, sedation, or interaction risk.
* **Allergies** (`allergies`, `text`, optional): Allergies and reactions, or No known allergies.
* **Pre-Procedure Preparation Completed** (`preparation_completed`, `select_multiple`, optional): Checklist of verified steps; check only what was actually verified.
* **Anesthesia Type** (`anesthesia_type`, `select_one`, optional): Planned or used anesthesia, or Not applicable if this is an assessment without anesthesia.
* **Surgical or Procedure Site** (`surgical_site`, `text`, optional): Site and laterality in plain language when relevant.
* **Patient Tolerance or Risk Concerns** (`patient_tolerance_concerns`, `text`, optional): Concerns such as frailty, anticoagulation, or anxiety that affect planning.
* **Assessment Outcome** (`assessment_outcome`, `select_one`, required): Whether to proceed, modify, postpone, or cancel.
* **Follow-Up Plan** (`follow_up_plan`, `text`, optional): Next steps, monitoring, or referrals.
* **Additional Notes** (`additional_notes`, `text`, optional): Any other observations to retain with this record.

## Before publishing

This form is an internal assessment workflow and does not by itself establish medical necessity, informed consent, or regulatory compliance — keep the signed consent, operative note, and orders in their designated systems and do not imply that completing this checklist satisfies HIPAA, Joint Commission, or payer requirements. Store responses as protected health information with access limited to the care team, retain them per your medical-record policy, and ensure a clinician reviews any response that postpones or cancels a procedure before the patient is notified. Verify that the preparation checklist matches your facility's current site-marking and time-out policy rather than relying on the sample items verbatim, and remove any field your workflow does not need so staff are not prompted to enter duplicate data.

## Tips

* Keep free-text fields concise — this is a handoff summary, not a full history and physical.
* Require only the outcome decision; make medications, allergies, and history optional with clear None/No known allergies guidance so staff are not forced to enter placeholders.
