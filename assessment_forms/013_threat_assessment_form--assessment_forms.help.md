# Threat Assessment Form — Help Guide

## Purpose

This form captures a structured judgment about a single potential threat and its associated risk. It is used by safety, security, or risk staff to document the scenario, its likely cause and type, an overall risk level, and a recommended action. It collects who assessed the threat, what was assessed, and what should happen next — not an automated risk score.

## How To Complete This Form

1. Identify the assessment: enter a brief title, your name, and the assessment date.
2. Describe the threat and its cause, select the threat types that apply, and choose a risk level; add frequency, probability, and impact if you have supporting information.
3. Note current controls, choose a recommended action, and add any assumptions or follow-up notes before submitting for review.

## Field-by-Field Explanation

* **Assessment Title** (`assessment_title`, text, required): Short title so this threat can be referenced among others.
* **Assessor Name** (`assessor_name`, text, required): Person conducting the assessment.
* **Assessment Date** (`assessment_date`, date, required): When the assessment was done.
* **Threat Description** (`threat_description`, text, required): The scenario or threat being assessed.
* **Threat Cause or Source** (`threat_cause`, text, optional): Trigger or source, if known.
* **Threat Type** (`threat_type`, select multiple, optional): Categories that apply, e.g., Cyber or Physical.
* **Risk Level** (`risk_level`, select one, required): Overall risk judgment — Low, Medium, High, or Critical.
* **Expected Frequency** (`threat_frequency`, select one, optional): How often this type of threat might occur.
* **Estimated Probability** (`threat_probability`, number, optional): Percentage likelihood if you have data to support it.
* **Potential Impact** (`potential_impact`, text, optional): What happens if the threat is realized.
* **Current Controls or Mitigations** (`current_controls`, text, optional): Existing safeguards already in place.
* **Recommended Action** (`recommendation`, select one, optional): Next step, from accepting risk to escalating for review.
* **Additional Comments** (`additional_comments`, text, optional): Assumptions, context, or follow-up.

## Before Publishing

* **This is a judgment-based worksheet, not a certified risk assessment or safety guarantee.** It records one person's or team's judgment at a point in time. Do not present a completed form as proof that a threat has been eliminated, that risk is accurately quantified, or that an activity is safe. High-consequence decisions should be reviewed by qualified risk, security, or safety professionals.
* **Do not treat probability as a validated forecast.** The percentage field is an estimate only; avoid implying statistical accuracy unless it is backed by verified data and methodology shared alongside the form.
* **Define who reviews and acts.** Route completed assessments to the appropriate owner (security, operations, or leadership) and track whether the recommended action was actually implemented — the form alone does not mitigate risk.
* **Handle sensitive details carefully.** Threat descriptions may contain security-sensitive information. Restrict access to authorized reviewers and retain forms according to your information-security and retention policy.
* **Keep language factual.** Describe threats and impacts without exaggeration or downplaying, and update the assessment if conditions change.

## Tips

* Complete one form per distinct threat rather than combining unrelated scenarios into a single submission.
* Be specific in the description — "Unauthorized access to server room via tailgating" is more actionable than "Security threat."
* Revisit the assessment after controls are added to see whether the risk level and recommendation should change.
