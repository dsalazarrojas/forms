# Risk Assessment Approval Application - Help Guide
## Purpose
This form requests approval for a documented risk assessment — describing a risk, its likelihood and potential impact, existing controls, and a proposed mitigation plan. It is used by project leads, department heads, and risk owners who need a decision from an approving manager or risk committee. The information supports a review of whether the risk is understood and whether the mitigation approach is proportionate and actionable.

## How To Complete This Form
1. Enter your name, email, and department or business unit.
2. Provide a concise risk title, select its category, and write a clear description of what could happen and what could cause it.
3. Rate the likelihood and potential impact, describe existing controls, and outline your proposed mitigation plan with responsible owners.
4. Identify the risk owner, set a target completion date, and add any additional comments or references to supporting documents.

## Field-by-Field Explanation
* **Applicant Name** (`applicant_name`, text, required: true): Person submitting the application.
* **Applicant Email** (`applicant_email`, email, required: true): For the review decision and follow-up.
* **Department or Business Unit** (`department`, text, required: true): Team submitting the assessment.
* **Risk Title** (`risk_title`, text, required: true): Short descriptive title.
* **Risk Category** (`risk_category`, select_one, required: true): The risk domain — operational, financial, compliance, reputational, technical, or health and safety.
* **Risk Description** (`risk_description`, text, required: true): What could happen, where, and contributing causes.
* **Likelihood** (`likelihood`, select_one, required: true): How likely the risk is before mitigation.
* **Potential Impact** (`impact`, select_one, required: true): Severity if the risk occurs.
* **Existing Controls** (`existing_controls`, text, required: false): Measures already in place.
* **Proposed Mitigation Plan** (`proposed_mitigation`, text, required: true): Steps to further reduce the risk, with owners.
* **Risk Owner** (`risk_owner`, text, required: true): Person accountable for monitoring the risk.
* **Target Completion Date** (`target_date`, date, required: false): When mitigation should be completed.
* **Additional Comments** (`additional_comments`, text, required: false): Supporting information or references.

## Before Publishing
This form facilitates an internal risk review — it does not certify that a risk is fully mitigated, that controls are adequate, or that the activity is compliant with any standard or regulation, and must not be presented as providing such assurance. Route completed applications to the designated approver or committee and make clear who decides, what criteria are used, and the expected turnaround time. Keep risk records confidential with access limited to those who need them for governance and mitigation, and ensure approved mitigations are tracked to completion separately. Have the workflow reviewed by the team accountable for risk management to ensure it aligns with your organization's risk appetite and escalation process.

## Tips
* Describe cause, event, and consequence together — for example "Vendor delay (cause) leads to late delivery (event) impacting client commitments (consequence)."
* Assign a single clear owner for each mitigation action to avoid diffusion of responsibility.
