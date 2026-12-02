# Organizational Risk Management Assessment Form - Help Guide

## Purpose
This form records a single risk assessment for one identified risk in your organization. Risk owners and managers use it to describe the risk, score its probability and impact, set an overall risk level, and agree on how the organization will treat it (accept, mitigate, transfer, or avoid). It also tracks who owns the risk and when it should be reviewed again, so the risk register stays current instead of going stale.

## How To Complete This Form
Fill out one copy of this form for each risk you are assessing. Start with who is completing the assessment and the date, then describe the risk in plain terms. Choose the category, probability, and impact from the options, and record the resulting overall risk level. Select a treatment approach and list the concrete actions being taken, then set a review frequency and next review date so the risk does not slip out of sight.

## Field-by-Field Explanation
* **Assessed By** (`assessed_by`, text, required): The person completing this assessment, for accountability and follow-up.
* **Assessment Date** (`assessment_date`, date, required): When the assessment was done. Important because risk levels change over time.
* **Risk Owner** (`risk_owner`, text, required): The person or role responsible for managing this specific risk.
* **Department or Team** (`department`, text, optional): The part of the business the risk belongs to, which helps sort the risk register by area.
* **Risk Description** (`risk_description`, text, required): What could go wrong and what it would affect. Write enough detail that someone new to the risk understands it without a meeting.
* **Risk Category** (`risk_category`, multiple choice, required): Whether the risk is financial, operational, compliance, strategic, IT or cybersecurity, safety, or other.
* **Probability of Occurrence** (`risk_probability`, multiple choice, required): How likely the event is, from rare to almost certain.
* **Potential Impact** (`risk_impact`, multiple choice, required): How severe the consequences would be, from negligible to severe.
* **Assessed Risk Level** (`risk_level`, multiple choice, required): The overall level (Low, Medium, High, or Critical) you reach by combining probability and impact. Use your organization's risk matrix if one exists.
* **Planned Treatment** (`risk_treatment`, multiple choice, required): The strategy: Accept the risk as-is, Mitigate it with controls, Transfer it (for example via insurance), or Avoid it by changing the plan.
* **Mitigation Actions** (`mitigation_actions`, free text, optional): The specific steps being taken to manage the risk, with owners and dates if possible.
* **Review Frequency** (`review_frequency`, multiple choice, optional): How often this risk should be re-assessed, matching your organization's risk-review cycle.
* **Next Review Date** (`next_review_date`, date, optional): The date the risk should be looked at again.
* **Status** (`status`, multiple choice, optional): Whether the risk is Open, In progress, or Closed.
* **Comments** (`comments`, free text, optional): Additional context, references, or reviewer notes.

## Before Publishing
* **Align with your organization's risk matrix.** If you already have an approved scale for probability, impact, and risk level, use those same definitions so assessments are comparable across departments. The form's options are a reasonable default but may not match your framework.
* **Do not let the form be the whole risk process.** An assessment is only useful if someone reviews it, assigns actions, and follows up. Decide who reads each submission and how next-review dates are tracked before publishing.
* **Be careful with safety and compliance risks.** If the form is used for workplace safety or regulatory risks, make clear that completing the form does not by itself satisfy a legal or regulatory requirement - an authorized review must confirm the assessment.
* **Do not imply the assessment certifies safety.** A risk "level" is a judgment, not a guarantee. Avoid wording that suggests a Low or Medium rating means an activity is proven safe.
* **Restrict who can submit and view results.** The form may contain information about vulnerabilities. Control access so risk data is visible only to managers and risk owners, and define how long records are retained.
