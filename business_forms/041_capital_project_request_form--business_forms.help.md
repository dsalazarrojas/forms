# Capital Project Request Form - Help Guide

## Purpose

This form is used by employees to request funding and approval for a capital project, such as equipment, infrastructure, a technology upgrade, or a facility expansion. It is filled out by the person proposing the project and reviewed by their manager and the budget/finance team, and it collects the requester's contact details, the project's justification and expected benefits, a full cost analysis, a timeline, and an approval decision.

## How to complete this form

1. Complete the requester information section first (name, email, phone, department, direct manager, and the date of the request).
2. Describe the project: give it a clear name, describe what it involves, and choose the project type from the list.
3. Build the business case: explain why the project is needed, what benefits you expect, the estimated return on investment, the payback period if known, and how risks will be managed.
4. Fill in the cost analysis with real figures. All dollar amounts should use your organization's currency. Capital cost and total cost of ownership are required; operational cost and contingency amount are optional if not yet known.
5. Set the timeline with planned start and end dates, note any critical milestones, and rate the urgency.
6. Show your alternatives analysis: which options you evaluated and why the selected solution is best.
7. The budget director completes the final approval status field; this is normally not filled in by the requester.

## Field guide

- **First Name** (`first_name`, text, required): Your first name.
- **Last Name** (`last_name`, text, required): Your last name.
- **Email Address** (`email_address`, email, required): Your email address.
- **Phone Number** (`phone_number`, text, required): Your contact phone number.
- **Department** (`department`, text, required): Your department name.
- **Direct Manager** (`manager_name`, text, required): Your manager's name.
- **Request Date** (`request_date`, date, required): The date of the request.
- **Project Name** (`project_name`, text, required): The official project name.
- **Project Description** (`project_description`, text, required): A detailed description of the project.
- **Project Type** (`project_type`, select, required): Choose the category that best fits, from equipment purchase to software system or Other.
- **Strategic Alignment** (`strategic_alignment`, text, required): How the project supports the organization's goals.
- **Business Justification** (`business_justification`, text, required): Why the project is needed.
- **Expected Benefits** (`expected_benefits`, text, required): The benefits you expect the project to deliver.
- **Expected Return on Investment (ROI)** (`roi_expected`, text, required): Expected ROI as a percentage or dollar amount.
- **Estimated Payback Period** (`payback_period`, text, optional): Payback period in months or years, if known.
- **Risk Mitigation Strategy** (`risk_mitigation`, text, required): How risks will be managed.
- **Capital Cost** (`capital_cost`, number, required): Dollar amount for the assets involved.
- **Annual Operational Cost** (`operational_cost`, number, optional): Ongoing yearly costs, if known.
- **Total Cost of Ownership** (`total_cost_of_ownership`, number, required): Total cost over the project life.
- **Cost Breakdown** (`cost_breakdown`, text, required): An itemized list of the costs.
- **Contingency Amount** (`contingency_amount`, number, optional): A buffer for cost overruns, if applicable.
- **Proposed Funding Source** (`funding_source`, select, required): Where the money will come from, such as capital budget, loan, or grant.
- **Planned Start Date** (`planned_start_date`, date, required): When work is expected to begin.
- **Planned End Date** (`planned_end_date`, date, required): When work is expected to conclude.
- **Critical Milestones** (`critical_milestones`, text, optional): Key milestones and dates.
- **Project Urgency Level** (`urgency_level`, select, required): From Critical - Immediate to Can be delayed.
- **Alternatives Evaluated** (`alternatives_evaluated`, text, required): The other options you considered.
- **Why Selected Solution is Best** (`selected_solution`, text, required): How the selected option compares to the alternatives.
- **Budget Director Approval Status** (`budget_approval_status`, select, required): Completed by the budget director: pending review, conditionally approved, not approved, or not yet submitted.

## Before publishing

- Confirm the dollar amounts are in your organization's currency and that the cost figures (capital cost, total cost of ownership, contingency) reflect current quotes; this form feeds budget decisions.
- The approval status field should only be changed by the authorized budget director or finance approver, so set form permissions or a workflow so requesters cannot override a decision.
- Submitting this form is a request, not a commitment: make sure the guidance makes clear that funds are not committed until the project is formally approved through your organization's budget process.
- Decide who should receive the submission (manager, finance, budget office) before publishing, and test the submission path and notification with non-production data.
