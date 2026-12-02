# Equipment Failure Incident Report - Help Guide

## Purpose

This form captures a single equipment failure incident for maintenance and safety follow-up. It is used by operators, technicians, supervisors, or anyone who witnesses a failure to document what happened, where and when it occurred, and how severe it is. The report creates a clear record that maintenance teams can use to investigate, repair, and prevent recurrence.

## How To Complete This Form

1. Enter your name and the report date, then the date and time the failure occurred.
2. Identify the equipment by name, model, serial number, and location.
3. Describe the failure in detail and note any suspected cause.
4. Assess severity, priority, and current status so the right team responds at the right urgency.
5. Record immediate actions taken and any additional notes before submitting.

## Field-by-Field Explanation

* **Reported By** (`reporter_name`, text, required): Person submitting the report.
* **Report Date** (`report_date`, date, required): When you file the report.
* **Incident Date** (`incident_date`, date, required): When the failure happened.
* **Incident Time** (`incident_time`, time, optional): Approximate time of failure.
* **Equipment Name** (`equipment_name`, text, required): Name or description of the equipment.
* **Equipment Model** (`equipment_model`, text, optional): Model designation.
* **Equipment Serial Number** (`equipment_serial`, text, optional): Serial from the nameplate.
* **Equipment Location** (`equipment_location`, text, required): Where the equipment is located.
* **Failure Description** (`failure_description`, text, required): What failed and what the equipment was doing.
* **Suspected Cause** (`failure_cause`, text, optional): Your best assessment, or Unknown.
* **Severity** (`incident_severity`, select_one, required): Impact of the failure.
* **Priority for Response** (`incident_priority`, select_one, required): Urgency for follow-up.
* **Current Status** (`incident_status`, select_one, required): Present state of the incident.
* **Immediate Actions Taken** (`actions_taken`, text, optional): Containment or safety steps.
* **Additional Notes** (`additional_notes`, text, optional): Photos, witnesses, or extra context.

## Tips

* Report promptly — details fade quickly, and early reporting helps prevent secondary damage.
* Be factual: describe what you observed rather than diagnosing the root cause; the maintenance team will determine that.
* One incident per form — do not bundle multiple failures.

## Before publishing

* This is an incident reporting tool, not a root-cause analysis or safety certification. Link it to your formal investigation and work-order process rather than treating the form itself as resolution.
* Make clear that immediate safety hazards should be reported by phone or emergency channel first; a form submission does not substitute for an urgent verbal report.
* Restrict access to incident reports — they may contain sensitive operational or safety information — and retain them per your safety and equipment-history policy.
* Review the severity and priority options against your actual escalation matrix so responders know what each level triggers.
