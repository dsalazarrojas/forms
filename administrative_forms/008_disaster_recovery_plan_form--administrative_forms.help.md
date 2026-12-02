# Disaster Recovery Plan Form - Help Guide

## Purpose
This form documents an organization's disaster recovery plan for a specific department or business unit. It is completed by plan owners, IT leads, or continuity managers. The form captures who owns the plan, which critical services are protected, recovery targets and backup methods, and when the plan was last tested.

## How To Complete This Form
1. Enter the plan title, department, and the owner name and email.
2. List the critical services covered and select the recovery time objective.
3. Describe the backup strategy and emergency communication approach.
4. Enter the last test date and any additional notes about gaps or next steps.

## Field-by-Field Explanation

* **Plan Title** (plan_title, text, required): Descriptive name so the plan can be found later, for example "Finance Systems Recovery Plan 2026."
* **Department or Business Unit** (department, text, required): Team, location, or system scope this plan applies to.
* **Plan Owner Name** (plan_owner_name, text, required): Person accountable for keeping the plan current.
* **Plan Owner Email** (plan_owner_contact, email, required): Contact for questions or activation of the plan.
* **Critical Services Covered** (critical_services, text, required): Core applications, equipment, or operations that must be restored first.
* **Recovery Time Objective** (recovery_objective, select_one, optional): Target restoration window — Less than 4 hours, 4 to 24 hours, 1 to 3 days, or More than 3 days.
* **Backup Strategy** (backup_strategy, text, optional): Where backups live, how often they run, and how they will be restored.
* **Emergency Communication Plan** (communication_plan, text, optional): Channels and contacts for notifying staff, leadership, and customers during a disruption.
* **Last Test Date** (last_tested_date, date, optional): Most recent drill or tabletop exercise date.
* **Additional Notes** (notes, text, optional): Assumptions, dependencies, or follow-up actions.

## Tips

* Keep descriptions concise and specific to what staff would actually do in an outage.
* Attach the full plan document elsewhere if needed — this form is the summary record.

## Before publishing

This form records internal planning information; it does not certify compliance with any standard such as ISO 22301, SOC 2, or NIST, and a completed form does not mean the plan has been tested or will succeed. Verify that recovery targets, service lists, and contacts match your current continuity documentation before publishing, and restrict access to the collected data because it contains operational details. Schedule a real test or tabletop exercise after publishing and keep the plan accessible offline for use during an actual outage.
