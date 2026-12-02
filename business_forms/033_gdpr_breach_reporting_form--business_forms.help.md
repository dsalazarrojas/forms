# GDPR Breach Internal Reporting Form - Help Guide

## Purpose
This form is an internal tool for staff to report a suspected personal data breach so the organization's data protection officer and incident team can assess, contain, and decide on regulatory notifications. It captures who is reporting, when the breach was discovered, what data and systems are involved, and the current containment status.

## How To Complete This Form
1. Enter your name, the report date, and the date the potential breach was discovered.
2. Select the breach type and describe the location, data categories affected, estimated number of individuals, and a clear description of what happened.
3. Confirm the containment status, whether the Data Protection Officer has been notified, and add any additional context.

## Field-by-Field Explanation
* **Reported By** (`reporter_name`, text, required): Person filing the internal report.
* **Report Date** (`report_date`, date, required): Date of submission.
* **Date Breach Was Discovered** (`incident_date`, date, required): When the incident was first identified.
* **Breach Type** (`breach_type`, select_one, required): Confidentiality, Integrity, or Availability.
* **Breach Location / System** (`breach_location`, text, optional): System or location where the breach occurred.
* **Categories of Data Affected** (`affected_data`, text, required): Types of personal data involved.
* **Number of Individuals Potentially Affected** (`affected_individuals`, text, optional): Best estimate or Unknown.
* **Description of Incident** (`incident_description`, text, required): What happened and what has been done so far.
* **Containment Status** (`containment_status`, select_one, required): Contained, In Progress, or Not Yet Contained.
* **Data Protection Officer Notified?** (`dpo_notified`, select_one, required): Yes or No — Will Notify Immediately.
* **Additional Notes** (`additional_notes`, text, optional): Further risks, context, or next steps.

## Tips
* Report quickly even if details are incomplete — you can note Unknown where information is not yet available and update the report later.
* Be factual and specific in the description; include how the breach was discovered and any immediate containment actions.

## Before Publishing
* **This internal report does not satisfy GDPR notification obligations on its own.** Under GDPR, the controller must assess whether the breach must be reported to the supervisory authority within 72 hours and, where required, to affected individuals — that determination and any filing must be handled by the Data Protection Officer or legal team, not by submitting this form alone.
* **Do not include more personal data than needed to describe the breach.** Avoid pasting full records or identifiers into the form; refer to affected data categories and store evidence securely with restricted access.
* **Have the DPO review the form's routing and retention.** Ensure submissions go directly to the incident response team, are retained only as long as required, and that reporters understand the form is not legal advice and does not make the organization compliant by itself.
