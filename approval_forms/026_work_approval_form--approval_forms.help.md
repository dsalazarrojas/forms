# Work Approval Form

## Purpose
This form lets employees, contractors, or team leads request formal approval to begin, continue, or complete a work activity. It is used by the requester to describe the work, its priority and timeline, and any cost or resource needs, and by the approver to record a decision. Managers use the submission to assess scope, budget, and timing before authorizing the work.

## How to Complete This Form
1. Enter your full name, email address, and department.
2. Provide a short work activity title and a detailed description of the scope and deliverables.
3. Select the priority, expected completion date, and estimated cost or hours if known.
4. Add any supporting details, then submit for review.
5. Approvers: complete the Approval Decision, Reviewer Comments, and Reviewed By fields when processing.

## Field-by-Field Explanation
* **Requester Full Name** (`requester_name`, text, required): Person requesting the work approval.
* **Requester Email Address** (`requester_email`, email, required): Where the decision will be sent.
* **Department or Team** (`department`, text, optional): Your team for routing.
* **Work Activity Title** (`work_activity`, text, required): Short title, e.g., "Warehouse Safety Upgrade".
* **Work Description** (`work_description`, text, required): Scope, deliverables, and location if relevant.
* **Priority** (`priority`, select one, required): Low, Medium, High, or Urgent.
* **Expected Completion Date** (`expected_completion_date`, date, required): Deadline for the work.
* **Estimated Cost or Hours** (`estimated_cost`, text, optional): Budget or effort estimate.
* **Supporting Details** (`supporting_details`, text, optional): Links, document references, or dependencies.
* **Approval Decision** (`approval_decision`, select one, optional): Approver selects Approved, Approved with Conditions, Denied, or Pending More Information.
* **Reviewer Comments** (`reviewer_comments`, text, optional): Conditions or rationale.
* **Reviewed By** (`reviewed_by`, text, optional): Approver name.

## Before Publishing
Configure the approval workflow before launch: define who can approve, where submissions are routed, and how requesters are notified, and restrict approval fields to authorized reviewers. Remove or replace the department and cost fields if your approval process uses different routing or budgeting systems, and state whether approval through this form authorizes spending or simply permits work to begin. This form records an internal decision — it does not by itself convey legal, safety, or regulatory compliance, so note any separate permits, inspections, or budget authorizations still required. Keep work and cost details visible only to those involved in the approval chain.
