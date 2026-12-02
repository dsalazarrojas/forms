# Site Maintenance Team Task Risk Assessment — Help Guide

## Purpose

This form records a task-level risk assessment for site maintenance work so the team can identify hazards, evaluate risk before and after controls, and document the measures that must be in place before work starts. It is used by the person planning or supervising the task — often with the crew — to capture the site, the task, who is assigned, how long it will take, the hazards and risk ratings, controls, PPE and permits, and the approval decision.

## How To Complete This Form

Describe the specific task in plain language, not a broad job category. Walk the area or review the method statement before selecting hazards, then rate risk before controls honestly, describe real controls that will actually be used (not just PPE), and rate residual risk after controls. Choose a task status that reflects whether the job may proceed, and do not start work until the status is Approved to proceed or Approved with conditions and those conditions are met.

## Field-by-Field Explanation

* **Assessor Name** (`assessor_name`, `text`, required): Person completing the assessment.
* **Assessment Date** (`assessment_date`, `date`, required): Date the assessment was completed.
* **Site Location** (`site_location`, `text`, required): Building or area for locating the task.
* **Task Description** (`task_description`, `text`, required): Specific description of the maintenance task.
* **Task Type** (`task_type`, `select_one`, required): Category from routine inspection to corrective repair.
* **Assigned Team** (`assigned_team`, `text`, optional): Crew or team assigned.
* **Estimated Duration** (`estimated_duration`, `text`, optional): Expected time needed, with unit.
* **Hazards Identified** (`hazards_identified`, `select_multiple`, optional): Hazards such as height, electrical, manual handling, or chemicals.
* **Risk Level Before Controls** (`risk_level_before_controls`, `select_one`, required): Initial risk from Low to Very High.
* **Control Measures** (`control_measures`, `text`, required): Controls such as isolation, barriers, permits, or supervision that reduce risk.
* **Risk Level After Controls** (`risk_level_after_controls`, `select_one`, required): Residual risk after controls are applied.
* **PPE Required** (`ppe_required`, `select_multiple`, optional): PPE items that must be worn.
* **Permit or Authorization Required** (`permit_required`, `select_one`, optional): Permit type if the task needs authorization.
* **Task Status** (`task_status`, `select_one`, required): Whether the task is approved to proceed, approved with conditions, or not approved.
* **Reviewer Name** (`reviewer_name`, `text`, optional): Supervisor or safety reviewer who approves the assessment.
* **Additional Comments** (`additional_comments`, `text`, optional): Any other notes relevant to the task.

## Before publishing

This is a planning aid, not a guarantee of safety — completing the form does not by itself make a task safe or satisfy health-and-safety law, and a competent person must still verify that controls and permits are actually in place before work begins. Align the hazard list, risk scale, and permit options with your organization's own risk matrix and permit-to-work system rather than using the sample wording verbatim, and require a fresh assessment whenever the site, task, crew, or conditions change. Store completed assessments where your safety records are kept, limit access to those who need it, and review any task rated High or Very High before controls with a supervisor before authorizing work.

## Tips

* Keep control measures specific — name the isolation point, the barrier location, or the supervision arrangement rather than writing PPE alone.
* Use the before-and-after risk ratings to show that controls actually reduce risk; if residual risk is still High, reassess the method.
