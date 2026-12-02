# Employee Injury Report Form - Help Guide

## Purpose
This form documents a workplace injury so that supervisors, HR, and safety teams can record what happened, ensure the employee receives appropriate care, and investigate corrective actions. It captures who was injured, when and where the incident occurred, the nature of the injury, and who reported it.

## How To Complete This Form
1. Enter the injured employee's name, the report date, and the incident date and time.
2. Describe the location, how the injury occurred, the injury type, body part affected, and any witnesses.
3. Note medical attention provided, who is filing the report, and whether the supervisor has been notified.

## Field-by-Field Explanation
* **Employee Name** (`employee_name`, text, required): Full name of the injured employee.
* **Report Date** (`report_date`, date, required): Date the report is filed.
* **Incident Date** (`incident_date`, date, required): Date the injury occurred.
* **Incident Time** (`incident_time`, time, optional): Approximate time of the incident.
* **Incident Location** (`incident_location`, text, required): Specific location of the incident.
* **Description of Injury and How It Occurred** (`injury_description`, text, required): Narrative of the incident and injury.
* **Injury Type** (`injury_type`, select_one, required): Cut / Laceration, Sprain / Strain, Bruise / Contusion, Fracture, Burn, Repetitive Strain, or Other.
* **Body Part Affected** (`body_part`, text, optional): Specific body part injured.
* **Witness Name** (`witness`, text, optional): Witness or None.
* **Medical Attention Provided** (`medical_attention`, text, optional): First aid or medical care details.
* **Reported By** (`reported_by`, text, required): Person completing the report.
* **Supervisor Notified?** (`supervisor_notified`, select_one, required): Yes or No — Will Notify Immediately.

## Tips
* File the report as soon as possible after the incident while details are still fresh.
* Be factual and specific — describe what the employee was doing and what caused the injury without assigning blame.

## Before Publishing
* **This form is an internal record; it does not by itself satisfy regulatory or workers' compensation requirements.** Reportable injuries must still be handled through your organization's formal incident-reporting, OSHA, or workers' compensation process and by notifying the appropriate authorities within required time frames.
* **Keep injury information confidential.** Store completed reports securely, limit access to HR, safety, and management personnel with a need to know, and do not use the form to collect more medical detail than needed for the initial report.
* **Follow up with an investigation.** Use the report to trigger a safety review and corrective actions rather than filing it as a completed compliance step.
