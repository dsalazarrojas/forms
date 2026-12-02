# Gear Safety Inspection Form - Help Guide

## Purpose
This form records a safety inspection of personal protective equipment and work gear, such as harnesses, helmets, ropes, and tools. It is used by inspectors, safety officers, and team leaders to document the condition of each item, note defects, and track actions taken. The form collects inspection details, equipment identification, condition, defects, and follow-up.

## How To Complete This Form
1. Enter the inspection date and your name as inspector.
2. Identify the equipment with its asset tag and type, and add any descriptive details like brand or serial number.
3. Assess the overall condition, select any defects found, and describe them in detail with a photo reference if available.
4. Record the immediate action taken, assign follow-up if needed, and set a due date with outcome notes.

## Field-by-Field Explanation
- **Inspection Date** (`inspection_date`, date, required): When the physical check was carried out.
- **Inspector Name** (`inspector_name`, text, required): Person who performed the inspection and is accountable for the record.
- **Equipment ID or Asset Tag** (`equipment_id`, text, required): The identifier that ties this record to a specific item in the register.
- **Equipment Type** (`equipment_type`, select_one, required): Category of gear, e.g., harness, helmet, or rope.
- **Equipment Description** (`equipment_description`, text, optional): Brand, model, serial, or other distinguishing detail.
- **Overall Equipment Condition** (`equipment_condition`, select_one, required): Pass, Pass with Observations, Fail (remove from service), or Not Applicable.
- **Defects or Issues Found** (`defects_found`, select_multiple, optional): All defects observed — wear, cracks, corrosion, missing labels, or expired certification.
- **Issue Details** (`issue_details`, text, optional): Free-text description of where and how severe each defect is.
- **Photo Reference** (`issue_photo`, text, optional): File name or link to supporting photos.
- **Immediate Action Taken** (`action_taken`, select_one, required): What happened to the gear — returned to service, tagged for repair, quarantined, disposed, or referred.
- **Assigned To for Follow-Up** (`assigned_to`, text, optional): Who owns the repair or re-inspection.
- **Follow-Up Due Date** (`follow_up_date`, date, optional): Deadline for the next action.
- **Follow-Up Notes** (`follow_up_notes`, text, optional): Result of repair or re-inspection and any closing comments.

## Before Publishing
This form documents a visual and functional inspection; it does not certify that gear meets any specific standard or regulation by itself. A "Pass" means the item passed this inspection only — it does not replace manufacturer service intervals, statutory inspections, or competent-person sign-off. Gear marked "Fail" must be physically tagged and removed from service until cleared; do not rely on the form alone to prevent use. Keep inspection records for the retention period required by your safety management system and restrict access to safety and management personnel. If your operation is subject to occupational safety regulations, have a qualified person review the inspection criteria before deployment.
