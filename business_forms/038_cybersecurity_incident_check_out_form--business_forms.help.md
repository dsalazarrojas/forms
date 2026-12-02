# Cybersecurity Incident Report Form - Help Guide

## Purpose

This form lets employees and system users quickly report suspected cybersecurity incidents — such as phishing, malware, unauthorized access, or data exposure — to the security or IT team. It captures who observed the incident, when and where it occurred, what happened, and how severe it appears so responders can triage and act without delay.

## How To Complete This Form

Enter your name and email, then record when and where the incident was observed and select the incident type that best fits. Describe what happened in plain language, check any systems or data that may be affected, estimate severity, and note any steps you already took such as disconnecting a device or not clicking a suspicious link. Submit immediately; do not wait to gather perfect information.

## Field-by-Field Explanation

* **Your Name** (`reporter_name`, text, required): So the security team can follow up with you directly.
* **Your Email Address** (`reporter_email`, email, required): Best contact for clarifying questions.
* **Date Incident Was Observed** (`incident_date`, date, required): When you first noticed the suspicious activity.
* **Time Incident Was Observed** (`incident_time`, time, optional): Approximate time; helps correlate with logs.
* **Location or System Where Incident Occurred** (`incident_location`, text, required): Device, app, building, or network — be as specific as you can.
* **Incident Type** (`incident_type`, select_one, required): Choose the closest category; use Other and clarify in the description if none fits.
* **Description of What Happened** (`incident_description`, text, required): What you were doing, what you saw, and why it seemed suspicious.
* **Systems or Data Affected** (`affected_assets`, select_multiple, optional): Check all that may be impacted; choose None Known Yet if you are unsure.
* **Estimated Severity** (`severity_estimate`, select_one, required): Your best judgment — responders will make the final determination. Choose Unsure if you cannot tell.
* **Actions You Have Already Taken** (`actions_taken`, text, optional): Containment steps you already performed.
* **Additional Notes or Attachments Reference** (`additional_notes`, text, optional): Extra context or a note that you have a screenshot to share via a secure channel.

## Before Publishing

This form is an initial reporting and triage tool, not a forensic investigation or compliance attestation. It does not by itself satisfy breach-notification, regulatory reporting, or chain-of-custody requirements. Route submissions to a monitored security mailbox or ticketing system, restrict access to authorized responders, and follow your incident response plan for verification, containment, and any legally required notifications. Do not ask reporters to upload sensitive credentials, and avoid handling potential malware samples through the form itself — direct users to approved secure channels for attachments.

## Tips

* Report immediately even if you are unsure — early reports are easier to contain than delayed certainties.
* Do not click, forward, or delete suspicious messages after reporting; leave them for the security team.
* Note exact error messages or sender addresses verbatim in the description if you can.
