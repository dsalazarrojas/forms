# IT Security Incident Investigation Request Form - Help Guide

## Purpose

This form is used to request an investigation of a suspected IT security incident. Any employee or contractor who notices a potential phishing attempt, malware, unauthorized access, or data disclosure uses it to alert the security team. It collects who is reporting, what happened and when, which systems are affected, and how urgent the matter appears, so the team can triage and assign the investigation.

## How To Complete This Form

Report what you observed as soon as you can — do not wait until you have every detail. Describe the incident in plain language, include the date, time, and location or system, and note whether the threat has been isolated. Use your best judgment on priority and leave evidence references as ticket or file pointers rather than pasting sensitive data into the form.

## Field-by-Field Explanation

* **Requester Name** (`requester_name`, required): Your full name so investigators know whom to contact for follow-up.
* **Requester Email** (`requester_email`, required): Work email for status updates and clarifying questions.
* **Department** (`requester_department`, required): Your department or team — helps route the ticket and assess business context.
* **Incident Date** (`incident_date`, required): Date the incident was first noticed or reported.
* **Incident Time** (`incident_time`, optional): Approximate time, with time zone if you are outside headquarters.
* **Incident Location or System** (`incident_location`, required): Where it occurred — a building, host, application, URL, or asset identifier.
* **Incident Type** (`incident_type`, required): Category that fits best. Choose Other when none apply and explain in the description.
* **Incident Description** (`incident_description`, required): Factual account — what happened, how it was discovered, who or what was affected, and what you have done so far.
* **Affected Systems or Assets** (`affected_assets`, optional): Hostnames, IPs, accounts, or applications believed to be involved, if known.
* **Has the Incident Been Contained** (`containment_status`, required): Whether the threat is isolated, partially contained, not yet contained, or unknown.
* **Business Priority** (`incident_priority`, required): Your assessment of impact — use Critical only when there is an active threat or data at risk.
* **Evidence or Ticket References** (`evidence_reference`, optional): Pointers to tickets, log locations, or file shares — never paste passwords, tokens, or other secrets into the form.
* **Additional Context** (`additional_context`, optional): Anything else the investigation team should know before triaging, such as ongoing customer impact or executive visibility.

## Before publishing

Route submissions to a staffed security queue with a published triage time and make sure the form clearly states how to report an active emergency by phone in addition to this ticket — a web form is not an emergency hotline. Do not collect passwords, private keys, or raw sensitive logs through this form; reference them by ticket or secure share instead and restrict form access to authenticated staff. This request starts an investigation workflow; it does not guarantee a finding, a disclosure determination, or any regulatory outcome, and the confirmation page should say so. Retain investigation records per your incident-response and data-retention policies, and have the security team review the published categories so they match the taxonomy your SIEM and ticketing system actually use.

## Tips

* Submit one form per distinct incident — combining unrelated events slows triage and assignment.
* If you are unsure whether something is a security incident, submit it anyway and let the security team decide rather than waiting.
* After submitting, do not delete logs, emails, or files that might be evidence until the investigation team advises you.
