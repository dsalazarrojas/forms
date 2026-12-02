# Risk Assessment Audit Form - Help Guide

## Purpose

This form documents a single risk entry as part of an internal risk assessment. It is used by auditors, managers, or designated assessors to record what the risk is, where it applies, how likely and impactful it is, what controls exist, and what further actions are recommended. Responses feed a risk register that teams use to prioritize, track, and review risks over time.

## How To Complete This Form

1. Enter the organization or business unit, the audit date, and your name and email.
2. Select the risk category and write a concise description of the risk and the affected area or process.
3. Rate the likelihood and potential impact given current controls, then describe existing controls and their effectiveness.
4. List recommended actions, the owner responsible, a target completion date, and the expected residual risk.
5. Add any supporting notes or evidence references and submit one form per distinct risk.

## Field-by-Field Explanation

* **Organization or Business Unit** (`organization_unit`, text, required): The team, site, or function being assessed.
* **Audit Date** (`audit_date`, date, required): When this entry was assessed.
* **Auditor or Assessor Name** (`auditor_name`, text, required): Person accountable for this entry.
* **Auditor Email** (`auditor_email`, email, required): Contact for clarifications or review follow-up.
* **Risk Category** (`risk_category`, select_one, required): Primary domain of the risk, such as operational or information security.
* **Risk Description** (`risk_description`, text, required): What could happen, under what conditions, and why it matters.
* **Affected Area or Process** (`affected_area`, text, optional): Specific location, system, or workflow where the risk would materialize.
* **Likelihood** (`likelihood`, select_one, required): Estimate of how likely the risk is with current controls in place.
* **Potential Impact** (`impact`, select_one, required): Severity if the risk occurred, from negligible to severe.
* **Existing Controls or Mitigations** (`current_controls`, text, optional): Controls already in place, or None if not yet mitigated.
* **Control Effectiveness** (`control_effectiveness`, select_one, optional): Assessor's judgment of how well current controls work.
* **Recommended Actions** (`recommended_actions`, text, optional): Steps to further reduce, transfer, monitor, or accept the risk.
* **Action Owner** (`action_owner`, text, optional): Person or role responsible for carrying out recommendations.
* **Target Completion Date** (`target_completion_date`, date, optional): Due date for actions or next review.
* **Residual Risk After Proposed Actions** (`residual_risk`, select_one, optional): Expected risk level after recommendations are implemented.
* **Additional Notes** (`additional_notes`, text, optional): References to evidence, prior incidents, or assessment method.

## Before Publishing

Customize the risk categories, likelihood, impact, and residual-risk scales to match your own risk matrix — do not publish scales that do not align with how your organization actually rates and prioritizes risks. This form is an internal documentation aid; it does not certify regulatory compliance, provide legal or financial advice, or constitute a formal audit opinion, and likelihood/impact ratings are assessor judgments, not predictions. Route completed entries to a defined register owner and review cadence, and restrict access to the register so sensitive operational or security details are not broadly exposed. Avoid entering highly sensitive personal data, credentials, or detailed system vulnerabilities in free-text fields — reference secure evidence locations instead. Have your risk-management or legal contact confirm retention, escalation, and reporting expectations before collecting submissions.
