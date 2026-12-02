# Fire Safety Plan Validation Form - Help Guide

## Purpose
This form records a periodic review of a building's fire safety plan by a designated reviewer. It is used by facility managers, safety officers, or fire marshals to document which version of the plan was checked, whether contacts and evacuation routes are current, and what corrective actions are required. The completed form creates an auditable validation record for internal follow-up.

## How To Complete This Form
Enter the site name and the version of the plan you are reviewing, along with your name and the validation date. Work through the verification items — emergency contacts, evacuation routes, and equipment — and note any findings. Select the overall outcome and set a next review date so updates do not lapse.

## Field-by-Field Explanation
* **Site or Building Name** (`site_name`, text, required): Facility and address the plan covers.
* **Validated By** (`validator_name`, text, required): Reviewer’s full name.
* **Role or Title** (`validator_role`, text, optional): Reviewer’s function.
* **Validation Date** (`validation_date`, date, required): When the check was performed.
* **Fire Safety Plan Version Reviewed** (`fire_safety_plan_version`, text, required): Title or version identifier.
* **Emergency Contacts Verified** (`emergency_contacts_verified`, select_one, required): Whether contacts are current or need update.
* **Emergency Contact Details** (`emergency_contact_details`, text, optional): Key contacts and coordinators.
* **Evacuation Routes and Exits Reviewed** (`evacuation_routes_reviewed`, select_one, required): Result of the route check.
* **Fire Equipment Checked** (`fire_equipment_checked`, select_multiple, optional): Items verified — extinguishers, alarms, sprinklers, lighting, signage.
* **Findings and Required Actions** (`findings`, text, required): Deficiencies or "None."
* **Validation Outcome** (`validation_outcome`, select_one, required): Approved, approved with corrections, or not approved.
* **Next Review Date** (`next_review_date`, date, optional): Scheduled re-review.

## Before publishing
This form is an internal review record — it does not certify compliance with fire codes, OSHA rules, or local fire marshal requirements, and completing it does not make a plan legally sufficient. Validation must be performed by someone qualified under your jurisdiction, and any deficiencies should be routed to a licensed professional or authority for remediation. Tailor the site, equipment, and outcome options to your facility type, and store records according to your retention policy. Do not add language that implies regulatory approval.

## Tips
* Attach or link the full fire safety plan document separately — this form summarizes the review, it does not replace the plan itself.
* If the outcome is "Not Approved," create a follow-up task with the next review date before closing the record.
