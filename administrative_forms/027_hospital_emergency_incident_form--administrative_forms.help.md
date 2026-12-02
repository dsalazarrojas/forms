# Hospital Emergency Incident Report Form - Help Guide

## Purpose
This form lets hospital staff document an emergency incident - such as a fall, medication error, or equipment failure - at the time it happens. Nurses, physicians, and other employees complete it to record what occurred, who was involved, and what actions were taken. Risk management and department leadership use the reports to investigate, identify root causes, and reduce the chance of similar events.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the date, time, and specific location of the incident.
2. Describe what happened, who was involved, and what was done in response.
3. Select the incident type and rate its severity.
4. If a patient was involved, provide identifying details so the correct record can be matched. These fields are optional.
5. Enter your name and role, and list any witnesses.
6. Describe immediate actions taken and whether a supervisor was notified.
7. Indicate whether follow-up is needed and add any additional comments.

## Field-by-Field Explanation

* **Incident Date** (incident_date, `date`, required): The day the incident occurred.
* **Incident Time** (incident_time, `time`, required): The time the incident occurred, as accurately as you can.
* **Incident Location** (incident_location, `text`, required): Be specific, for example "3 West nursing station" or "ER triage bay 2".
* **Incident Description** (incident_description, `text`, required): A factual account of what happened, who was involved, and the response. Stick to what you observed or know directly.
* **Incident Type** (incident_type, `select_one`, required): The category that best fits the event. Choose "Other" if none match.
* **Severity Level** (severity, `select_one`, required): How severe the outcome was, including the potential for harm.
* **Patient First Name** (patient_first_name, `text`, optional): The patient's first name if a patient was involved.
* **Patient Last Name** (patient_last_name, `text`, optional): The patient's last name if a patient was involved.
* **Patient Date of Birth** (patient_dob, `date`, optional): Helps match the correct patient record.
* **Patient Medical Record Number** (patient_medical_record_number, `text`, optional): The most reliable way to link the report to the right chart.
* **Name of Person Reporting** (reported_by_name, `text`, required): The staff member filing this report.
* **Role or Department** (reported_by_role, `text`, required): For example, RN, physician, lab technician, or security officer.
* **Witnesses** (witnesses, `text`, optional): Anyone who saw the incident, with their role if known.
* **Immediate Actions Taken** (immediate_action, `text`, required): What was done right after the incident, such as first aid or notifying the charge nurse.
* **Was a Supervisor Notified?** (supervisor_notified, `select_one`, required): Who was notified, if anyone.
* **Is Follow-Up Needed?** (follow_up_needed, `select_one`, required): Whether follow-up such as root cause analysis or equipment repair is planned.
* **Additional Comments** (additional_comments, `text`, optional): Any other details relevant to the incident.

## Tips
* Complete the report as soon as possible after the incident while details are fresh.
* Describe facts and observations rather than assigning blame or offering opinions about motives.
* Include both the patient's name and medical record number when available so the report is matched to the right record.
* If you are unsure what to include, document what happened, what you saw, and what was done - do not leave sections blank.

## Before publishing
* This form may be used as part of a hospital's quality or risk management process. Check with your risk management and legal departments before publishing, because incident reporting may be protected under state and institutional peer review or quality improvement laws, and how the form is routed matters.
* This form is a reporting tool and does not constitute legal advice, an admission of liability, or a substitute for the hospital's required incident reporting procedures.
* Patient information collected here is protected health information. Confirm that submissions are stored and transmitted securely in line with applicable privacy laws such as HIPAA.
* Replace placeholder policies with your own escalation rules before use, and train staff on who receives incident reports.
