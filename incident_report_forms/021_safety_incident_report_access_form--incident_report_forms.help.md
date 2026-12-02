# Workplace Safety Incident Report Request - Help Guide

## Purpose
This form lets employees report a workplace safety incident so their organization's safety team can review it, assign an investigation, and follow up. It collects the reporter's contact and department details, the date, time, and location of the incident, a description of what happened, and any witnesses or damage. The optional investigation fields at the end help safety staff track each case from assignment through closure.

## How To Complete This Form
1. Enter your name, company email, and phone number so the safety team can follow up.
2. Add your department and job title.
3. Enter the date and time of the incident and describe where it happened.
4. Choose the category that best fits the incident type.
5. Describe what happened, including the order of events, the people and equipment involved, and any hazards you noticed.
6. Optionally list any witnesses and note any injuries or property damage.
7. If you are the investigator or the person closing the case, complete the investigation fields at the end.

## Field-by-Field Explanation
* **Employee Name** (`employee_name`, `text`, required): Your full name as it appears on your employee record.
* **Employee Email** (`employee_email`, `email`, required): Your company email address so the safety team can follow up.
* **Employee Phone** (`employee_phone`, `text`, required): The best phone number to reach you during work hours.
* **Department** (`employee_department`, `text`, required): The department or team you belong to.
* **Job Title** (`employee_position`, `text`, required): Your current job title or position.
* **Incident Date** (`incident_date`, `date`, required): The date the incident took place.
* **Incident Time** (`incident_time`, `time`, optional): The time of day the incident occurred, if you know it.
* **Incident Location** (`incident_location`, `text`, required): Where the incident happened, such as a building, floor, area, or piece of equipment.
* **Incident Type** (`incident_type`, `select_one`, required): The category that best fits the incident.
* **What Happened** (`incident_description`, `text`, required): A description of the sequence of events, the people and equipment involved, and any hazards you noticed.
* **Witnesses** (`incident_witnesses`, `text`, optional): Names of coworkers who saw the incident, separated by commas.
* **Injuries or Damage** (`incident_injuries`, `text`, optional): Any injuries or property damage that resulted from the incident.
* **Investigator** (`incident_investigator`, `text`, optional): Name of the person assigned to investigate.
* **Investigation Status** (`investigation_status`, `select_one`, optional): Current stage of the investigation.
* **Investigation Date** (`investigation_date`, `date`, optional): The date the investigation began or was completed.
* **Investigation Findings** (`investigation_notes`, `text`, optional): What the investigation found and any corrective actions recommended.
* **Investigation Closed By** (`investigation_closed_by`, `text`, optional): Name of the person who closed the investigation.
* **Investigation Closed Date** (`investigation_closed_date`, `date`, optional): The date the investigation was closed.

## Before publishing
- This form is a voluntary internal reporting tool, not a promise that any particular investigation outcome or corrective action will follow. Route submissions promptly to whoever owns safety investigations in your organization.
- Do not promise confidentiality you cannot provide. If reports may be shared with supervisors, insurers, or regulators, say so clearly before employees submit.
- Filing this form does not satisfy any regulatory reporting duty your organization may have (for example, to workplace safety authorities), and it must never delay emergency response or medical care. Have someone with EHS or legal expertise confirm which external reports are required.
- Consider adding an anonymous submission option if employees are reluctant to report incidents, and make the reporter fields optional if your workflow allows.
- Before going live, check the incident type dropdown and date format, and make sure the submission inbox is monitored by the right team.
