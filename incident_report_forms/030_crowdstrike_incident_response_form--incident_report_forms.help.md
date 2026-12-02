# CrowdStrike Incident Response Form - Help Guide

## Purpose
This form is used by staff to report a security incident that was detected, such as a phishing attack, malware, or unauthorized access. It is filled out by the person who first spots the incident, whether an employee or a member of the response team, and captures the detection date, incident type, affected assets, impact, and any response actions already taken. The information lets the incident response team triage quickly and keeps a structured record of how each incident was handled.

## How To Complete This Form
To complete this form, follow the steps below:

1. Enter your name and work email so the response team can follow up.
2. Give the incident a short title and select the date it was detected.
3. Select the incident type and describe what happened in detail.
4. Set the impact level, list the affected hosts or systems, and count the affected endpoints if you can.
5. Add the CrowdStrike Falcon alert ID if one exists.
6. Set the current status, describe any containment actions already taken, and note the suspected root cause.
7. Outline the response plan and any additional notes before submitting.

## Field-by-Field Explanation

* **Reporter Name** (`reporter_name`, `text`, required: true): Enter the name of the person reporting the incident.
* **Reporter Email** (`reporter_email`, `email`, required: true): Enter your work email so the response team can follow up with you.
* **Incident Summary** (`incident_summary`, `text`, required: true): Give the incident a short, descriptive title for the record.
* **Detection Date** (`detection_date`, `date`, required: true): Select the date the incident was detected.
* **Incident Type** (`incident_type`, `select_one`, required: true): Select the type of security incident you are reporting.
	+ Options: Phishing, Malware, Ransomware, Unauthorized Access, Data Exfiltration, Insider Threat, Denial of Service, Other
* **Incident Description** (`incident_description`, `text`, required: true): Describe what happened in detail, including timelines and observations.
* **Impact Level** (`impact_level`, `select_one`, required: true): Select the overall severity of the incident.
	+ Options: Critical, High, Medium, Low
* **Affected Assets Or Hosts** (`affected_assets`, `text`, required: true): List the affected hosts, servers, or systems using their hostnames or IP addresses.
* **Number Of Affected Endpoints** (`affected_endpoints_count`, `number`, required: false): Enter how many endpoints appear to be affected, if known.
* **CrowdStrike Alert ID** (`crowdstrike_alert_id`, `text`, required: false): Enter the associated Falcon alert or detection ID if one exists.
* **Current Status** (`incident_status`, `select_one`, required: true): Select the current state of the incident.
	+ Options: Open, In Progress, Contained, Resolved, Closed
* **Initial Response Actions Taken** (`initial_actions_taken`, `text`, required: false): Describe any containment or mitigation steps already taken.
* **Suspected Root Cause** (`suspected_root_cause`, `select_one`, required: false): Select the likely cause of the incident, if known.
	+ Options: Phishing Email, Unpatched Vulnerability, Weak Credentials, Malicious Download, Unknown, Other
* **Response Plan And Next Steps** (`response_plan`, `text`, required: false): Outline the planned investigation, remediation, and recovery steps.
* **Additional Notes** (`additional_notes`, `text`, required: false): Add any other information relevant to the incident.

## Before Publishing
Before publishing this form, note that it documents incidents for internal response but does not replace your organization's incident response policy, your legal obligations, or any regulatory breach-notification requirements, which vary by jurisdiction and must be checked with counsel. Access to submitted incident details should be restricted to the response team, and files should not be uploaded to this form, since it only collects structured incident data. Do not claim that this form or the presence of CrowdStrike detections guarantees that every threat is found; the response team should still follow its standard investigation and escalation procedures for any report.

## Tips
Be as specific as possible in the incident description, including timestamps and exact error or alert text, so the response team does not have to re-ask. If a CrowdStrike alert is still open in Falcon, note the alert ID here and confirm the endpoint was not marked as resolved before the investigation was complete.
