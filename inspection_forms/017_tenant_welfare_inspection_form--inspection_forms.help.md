# Tenant Welfare Inspection Form - Help Guide

## Purpose
This form is used by property managers and inspectors to record the outcome of a tenant welfare inspection, which checks both the condition of the property and the wellbeing of the tenant. It is filled out by the inspector during or right after the visit and captures the property condition, reported issues, any welfare concerns, and the action required. The record supports maintenance planning and follow-up visits, and helps flag tenants who may need additional support.

## How To Complete This Form
To complete this form, follow the steps below:

1. Enter the inspector's name, the inspection date, and the property address and unit.
2. Enter the tenant's name and assess the overall condition of the property.
3. Select any maintenance or safety issues found.
4. Assess the welfare of the tenant, note whether the tenant was present, and describe any concerns.
5. Select the action required and describe the specific actions planned.
6. Set a follow-up date if one is scheduled, add any comments, and submit the form.

## Field-by-Field Explanation

* **Inspector Name** (`inspector_name`, `text`, required: true): Enter the name of the person completing the inspection.
* **Inspection Date** (`inspection_date`, `date`, required: true): Select the date the inspection takes place.
* **Property Address And Unit** (`property_address`, `text`, required: true): Enter the address and unit number of the property being inspected.
* **Tenant Name** (`tenant_name`, `text`, required: true): Enter the name of the tenant who lives at the property.
* **Property Condition** (`property_condition`, `select_one`, required: true): Select the overall condition of the property at the time of inspection.
	+ Options: Good, Fair, Needs Repair, Poor
* **Reported Issues** (`reported_issues`, `select_multiple`, required: false): Select any maintenance or safety issues found during the inspection.
	+ Options: Plumbing, Electrical, Heating, Mould Or Damp, Security, Appliances, Other
* **Welfare Concern Level** (`welfare_concern_level`, `select_one`, required: true): Select the level of welfare concern observed for the tenant.
	+ Options: None, Minor Concern, Significant Concern, Urgent Concern
* **Welfare Concerns Description** (`welfare_concerns_description`, `text`, required: false): Describe any welfare concerns observed, such as the tenant's health, safety, or wellbeing.
* **Tenant Present** (`tenant_present`, `select_one`, required: true): Select whether the tenant was present and spoke with the inspector.
	+ Options: Yes, No, Not Available
* **Action Required** (`action_required`, `select_one`, required: true): Select the type of action needed following this inspection.
	+ Options: No Action, Schedule Repair, Schedule Follow-Up Visit, Refer To Support Services, Emergency Response
* **Actions Planned** (`actions_planned`, `text`, required: false): Describe the specific actions or repairs planned as a result of the inspection.
* **Next Follow-Up Date** (`follow_up_date`, `date`, required: false): Select the date for the next visit or repair check, if scheduled.
* **Comments** (`comments`, `text`, required: false): Add any additional observations or notes about the inspection.

## Before Publishing
Before publishing this form, note that welfare concerns about a tenant's health, mental state, or safety involve sensitive personal information, so store the records securely, limit access to staff who need them, and follow your local data protection rules and any safeguarding procedures your organization has. This form records observations and is not a medical or mental-health assessment; if you believe a tenant is at immediate risk of harm, contact emergency services rather than relying on this form, and escalate serious concerns to the appropriate authorities or support services as required by law and policy. Decide who receives urgent-concern results immediately so they are not only read at the next review. Confirm the reported-issues list matches the maintenance categories your team actually uses.

## Tips
Fill out the form as soon as possible after the visit while details are fresh. If you record a welfare concern, be factual and describe what you observed rather than drawing conclusions, and note whether the tenant was willing to accept support.
