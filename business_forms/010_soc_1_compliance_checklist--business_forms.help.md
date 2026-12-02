# SOC 1 Compliance Readiness Checklist - Help Guide
## Purpose
This checklist helps a service organization prepare for a SOC 1 examination by documenting controls relevant to financial reporting. It is used by control owners, internal audit, or compliance teams to record each control objective, what the control does, who owns it, how often it runs, and whether evidence shows it operated effectively during the period. It supports readiness tracking and gap remediation before an external auditor is engaged.

## How To Complete This Form
Enter the assessment date, your name, and the system or service in scope. Describe the control environment and then add one entry at a time for each control: objective, activity, owner, frequency, and your effectiveness assessment. Check the types of evidence available and describe any findings or gaps, adding a remediation plan with owner and target date where needed.

## Field-by-Field Explanation
* **Assessment Date** (`assessment_date`, `date`, required): The date you performed this readiness review.
* **Reviewer Name** (`reviewer_name`, `text`, required): The person accountable for the entries on this checklist.
* **System or Service in Scope** (`system_or_service`, `text`, required): The in-scope service, application, or process that affects user entities' financial reporting.
* **Control Environment Description** (`control_environment`, `text`, optional): High-level context on governance, roles, and control culture for this service.
* **Control Objective** (`control_objective`, `text`, required): The objective the control is intended to achieve.
* **Control Activity** (`control_activity`, `text`, required): The specific action performed, such as reconciliations, approvals, or access reviews.
* **Control Owner** (`control_owner`, `text`, required): The individual or role responsible for executing the control.
* **Control Frequency** (`control_frequency`, `select_one`, required): How often the control operates - Daily, Weekly, Monthly, Quarterly, or Annually.
* **Operating Effectiveness** (`operating_effectiveness`, `select_one`, required): Your assessment from Operating Effectively to Not Tested.
* **Evidence Available** (`evidence_available`, `select_multiple`, optional): The documentation you can produce, such as logs or signed approvals; choose No Evidence Yet if still being collected.
* **Findings and Gaps** (`findings`, `text`, optional): Exceptions or areas needing improvement identified during the review.
* **Remediation Plan** (`remediation_plan`, `text`, optional): Action, owner, and due date to close any gaps before the audit period.

## Before Publishing
This checklist is an internal readiness tool and does not certify SOC 1 compliance or replace an independent service auditor's examination under SSAE 18. Before publishing, confirm the control objectives and scope match what your auditor expects for SOC 1 Type I or Type II and remove any language that promises certification. Ensure control descriptions and evidence notes are accurate and complete, restrict access to sensitive control details, and have qualified compliance or audit personnel review the checklist before relying on it for readiness decisions.
