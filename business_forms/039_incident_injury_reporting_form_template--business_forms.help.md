# Workplace Incident and Injury Report Form - Help Guide
## Purpose
This form documents workplace incidents and injuries — when and where something happened, who was affected, and what was done immediately afterward. It is used by employees, supervisors, and safety coordinators to create a timely factual record for internal review and follow-up. The form collects the essential details needed to investigate causes and decide next steps.

## How To Complete This Form
1. Enter the date of the report and the date and time the incident occurred.
2. Record the location and the type of incident, then write a clear, step-by-step description of what happened.
3. Identify the injured person if any, describe the injury and any first aid or medical care provided, and list witnesses with contact details.
4. Enter your name as the reporter, the supervisor or manager notified, and any immediate corrective action taken to make the area safe.

## Field-by-Field Explanation
* **Report Date** (`report_date`, date, required: true): The day you are submitting this report.
* **Incident Date** (`incident_date`, date, required: true): When the incident happened.
* **Incident Time** (`incident_time`, time, required: false): Approximate time of the incident.
* **Location of Incident** (`location`, text, required: true): The specific place — building, floor, room, or site.
* **Type of Incident** (`incident_type`, select_one, required: true): Category such as injury, near miss, property damage, or exposure.
* **Description of What Happened** (`incident_description`, text, required: true): Factual account in sequence, including equipment or materials involved; avoid opinions about fault.
* **Name of Injured Person** (`injured_person_name`, text, required: false): Full name, or N/A if no one was injured.
* **Nature and Extent of Injury** (`injury_description`, text, required: false): What the injury was and which body part was affected.
* **First Aid or Medical Treatment Provided** (`treatment_provided`, text, required: false): Care given, by whom, and whether outside medical attention was sought.
* **Witnesses** (`witnesses`, text, required: false): Names and contact details of witnesses.
* **Reported By** (`reported_by_name`, text, required: true): The person completing the report.
* **Supervisor or Manager Notified** (`supervisor_name`, text, required: true): Who was informed about the incident.
* **Immediate Corrective Action Taken** (`corrective_action`, text, required: false): Steps taken to secure the area or prevent recurrence.

## Before Publishing
This form creates an internal factual record — it does not determine legal liability, workers' compensation outcomes, or regulatory compliance on its own, and must not be presented as satisfying OSHA or other reporting requirements. Keep completed reports confidential and limit access to safety, HR, and management staff who need them; store them securely with a defined retention period. Advise filers to seek prompt medical attention for injuries and to report serious incidents through the employer's official safety channel in addition to this form. Review the field set with your safety or legal advisor to align with your organization's incident-investigation workflow.

## Tips
* Write facts you observed, not conclusions about cause or blame — investigators will determine that separately.
* File the report as soon as possible while details are fresh; add a supplemental note later if new information emerges.
