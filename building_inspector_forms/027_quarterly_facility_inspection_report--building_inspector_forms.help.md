# Quarterly Facility Inspection Report - Help Guide

## Purpose
This form documents a scheduled quarterly inspection of a building or site. It is used by building inspectors, facility managers, or maintenance staff to record the condition of the structure, safety systems, and mechanical equipment at regular intervals. The report captures findings, ratings, and corrective actions so management can track maintenance needs and follow up between inspections.

## How To Complete This Form
1. Identify the facility, address, inspection date, inspector name, and the quarter being covered.
2. Select the facility type and provide overall condition and safety-system ratings based on what you observed.
3. Describe structural, exterior, and mechanical findings, list any corrective actions, note whether prior issues were resolved, and add any remaining notes.

## Field-by-Field Explanation
* **Facility Name** (`facility_name`, text, required): Name of the building or site on record.
* **Facility Address** (`facility_address`, text, required): Physical location of the inspection.
* **Inspection Date** (`inspection_date`, date, required): Date you walked and inspected the facility.
* **Inspector Name** (`inspector_name`, text, required): Person accountable for the observations in this report.
* **Quarter Covered** (`quarter`, select_one, required): The three-month period this report covers.
* **Facility Type** (`facility_type`, select_one, required): Building category — drives which systems are most relevant to check.
* **Overall Facility Condition** (`overall_condition`, select_one, required): High-level rating. Use "Poor" only when significant repair or management escalation is needed.
* **Safety Systems Review** (`safety_systems`, select_one, required): Rating for fire and life-safety systems. Choose "Major Deficiencies" only when immediate action or re-inspection is warranted.
* **Structural and Exterior Findings** (`structural_exterior`, text, optional): Narrative of roof, façade, windows, grounds, and parking conditions.
* **Mechanical Systems Findings** (`mechanical_systems`, text, optional): Narrative of HVAC, plumbing, electrical, and elevator performance.
* **Corrective Actions Required** (`corrective_actions`, text, optional): What needs to be fixed, who owns it, and by when.
* **Previous Quarter Issues Resolved?** (`previous_issues_resolved`, select_one, optional): Close the loop on the last report's action items.
* **Additional Notes** (`additional_notes`, text, optional): References to photos, work orders, or attachments filed with this report.

## Before Publishing
This report is a routine operational record, not a code-compliance certification or a licensed engineering assessment — state clearly that findings reflect conditions observed on the inspection date only and do not certify compliance with building codes, fire codes, or accessibility standards. Require that any "Major Deficiencies" result triggers your organization's escalation workflow (notify management, restrict access if unsafe, and schedule qualified follow-up) rather than relying on the form alone. Ensure only trained or authorized staff complete and sign the report, retain completed reports according to your facility's record-retention schedule, and attach or reference supporting photos and work orders instead of embedding sensitive personal data. Customize the facility type and rating options to match your portfolio so inspectors are not forced into inaccurate choices.
