# Workplace Safety Inspection Form - Help Guide

## Purpose
This form documents a workplace safety inspection so managers and auditors have a consistent record of what was checked, what was found, and what must be fixed. It is used by site supervisors, safety officers, or internal auditors during routine audits or follow-ups after an incident. The record captures the location, hazard area, findings, risk level, and assigned corrective action.

## How To Complete This Form
1. Enter the inspector name, inspection date, site location, and inspection type at the top — these identify the record.
2. Describe the findings in plain language, select the hazard category and risk level, and note any corrective action, responsible person, and target date.
3. Review the summary for accuracy and type your full name as a signature confirmation before submitting.

## Field-by-Field Explanation
- **Inspector Name** (`inspector_name`, text, required): Person who performed the walkthrough. Use the full name.
- **Inspection Date** (`inspection_date`, date, required): Date the inspection occurred.
- **Site or Location Inspected** (`site_location`, text, required): Specific area inspected, e.g., Warehouse B — loading dock.
- **Inspection Type** (`inspection_type`, select_one, required): Routine audit, follow-up, incident follow-up, pre-shift check, or external audit.
- **Area or Hazard Category** (`hazard_category`, select_one, optional): Primary hazard area reviewed, e.g., fire safety or PPE.
- **Findings Summary** (`findings_summary`, text, required): What was observed, including hazards and any compliant conditions.
- **Risk Level** (`risk_level`, select_one, required): Overall risk — low, medium, high, or critical.
- **Corrective Action Required** (`corrective_action`, text, optional): What must be done to address the finding. Be specific.
- **Person Responsible for Corrective Action** (`responsible_person`, text, optional): Owner of the follow-up task.
- **Target Completion Date** (`target_completion_date`, date, optional): Deadline for the corrective action.
- **Photo or Evidence Reference** (`photo_evidence`, text, optional): Reference to any photos or attachments stored outside the form.
- **Inspector Signature (Type Full Name)** (`inspector_signature`, text, required): Typed confirmation that the record is accurate.

## Tips
- Write findings as observable facts, not assumptions about cause.
- Assign one owner and one date per corrective action so follow-up is traceable.
- Attach or reference photos separately; do not embed sensitive system paths.

## Before publishing
This form creates an internal inspection record, not a certification of regulatory compliance — do not label it as proof of OSHA, ISO, or other standards compliance. Route completed inspections through your normal review and retention process and restrict access to safety and management staff. Verify that hazard categories and risk levels match the terminology your organization actually uses, and pair this record with qualified follow-up inspections where required by local safety rules. A typed name is an acknowledgment, not a legally binding electronic signature unless your system provides compliant e-signature controls.
