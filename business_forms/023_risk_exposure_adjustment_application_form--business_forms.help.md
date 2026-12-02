# Risk Exposure Adjustment Application Form - Help Guide

## Purpose
This form is for trading desks, portfolio managers, and risk owners who need to request an increase, decrease, or restructuring of an approved risk exposure limit. It collects applicant details, current and requested limits, effective dates, and the business justification so the risk function can review, approve, and document the change.

## How To Complete This Form
1. Identify yourself in **Applicant Name**, **Department or Trading Desk**, and **Applicant Email**.
2. Enter the **Current Exposure Limit** and the **Requested Exposure Limit** with the desired **Effective Date**.
3. Select a **Reason for Adjustment** and provide a full **Justification Details** including duration and controls.
4. List any enclosures in **Supporting Documents** and leave **Risk Approval Status** and **Reviewer Name** for the risk team to complete.

## Field-by-Field Explanation
* **Applicant Name** (`applicant_name`, text, required): Person accountable for the adjustment request.
* **Department or Trading Desk** (`department_or_desk`, text, required): Team requesting the limit change.
* **Applicant Email** (`applicant_email`, email, required): Contact for review outcomes.
* **Current Exposure Limit** (`current_exposure_limit`, number, required): Presently approved limit.
* **Requested Exposure Limit** (`requested_exposure_limit`, number, required): Proposed new limit.
* **Effective Date** (`effective_date`, date, required): Date the change should apply from.
* **Reason for Adjustment** (`adjustment_reason`, select_one, required): Primary driver (demand, new coverage, volatility, temporary increase, etc.).
* **Justification Details** (`justification`, text, required): Business rationale, expected duration, and mitigants.
* **Supporting Documents** (`supporting_documents`, text, optional): Description of attached analysis or memos.
* **Risk Approval Status** (`risk_approval_status`, select_one, optional): Review outcome — completed by the risk team.
* **Reviewer Name** (`reviewer_name`, text, optional): Assigned risk reviewer.
* **Additional Comments** (`additional_comments`, text, optional): Anything else reviewers should know.

## Before publishing
Tailor limit terminology, currencies, and units to your firm's risk policy and clarify that submitting the form does not authorize trading above the current limit — only an approved adjustment does. Ensure the workflow routes to the correct risk approvers and that supporting documents (stress tests, VaR summaries) are handled as confidential. Do not imply that an approved limit guarantees profitability or eliminates risk, and avoid any language that suggests regulatory compliance — this form is an internal governance tool. Include retention and access-control notes for sensitive exposure data.

## Tips
* Provide a quantitative justification: compare current utilization to the requested limit and name the controls (hedges, stop-losses, concentration caps) that will contain the additional exposure.
* Indicate whether the increase is temporary or permanent so reviewers can set the correct review or expiry date.
