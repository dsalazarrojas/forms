# Onsite Dynamic Risk Assessment Form - Help Guide

## Purpose

This form supports a quick, point-in-time risk check by the person accountable for safety at a specific location and task. It is used by site supervisors, event leads, or field staff to name the hazard they see, judge likelihood and consequence before and after controls, and record what must be done right now to make the work safe. The completed form creates a time-stamped record of the decision to proceed, proceed with controls, or stop work.

## How To Complete This Form

Complete the form onsite before the task starts or as soon as conditions change, while you can still see the hazard. Identify the site, date, and task first, describe one hazard per form submission, then rate likelihood and consequence, note existing controls, and write the specific additional actions, owner, and residual risk. End by making an explicit can-proceed decision and do not start work if you mark stop.

## Field-by-Field Explanation

* **Site Name or Location** (`site_name`, text, required): Where the work is happening; be specific enough for another person to find the spot.
* **Assessment Date** (`assessment_date`, date, required): Date of this dynamic check, not the project start date.
* **Assessor Name** (`assessor_name`, text, required): Person making the judgment and accountable for the decision.
* **Task or Activity Being Assessed** (`task_description`, text, required): What is being done right now, for example unloading deliveries at the north entrance.
* **Hazard Identified** (`hazard_identified`, text, required): One clear hazard per form; submit a separate form for each distinct hazard.
* **Risk Level Before Controls** (`risk_level`, select_one, required): Overall rating before new controls.
* **Likelihood of Harm** (`likelihood`, select_one, required): How likely harm is without further action.
* **Consequence if Harm Occurs** (`consequence`, select_one, required): Worst realistic outcome, not the most optimistic one.
* **Existing Controls in Place** (`controls_in_place`, text, optional): Barriers, procedures, or PPE already in use.
* **Additional Actions Required** (`additional_actions`, text, required): Concrete steps to be taken immediately, with enough detail to verify completion.
* **Action Owner** (`action_owner`, text, optional): Person responsible for the additional actions by name, not just a role.
* **Residual Risk After Actions** (`residual_risk`, select_one, optional): Expected risk once the additional actions are done.
* **Can Work Proceed?** (`can_proceed`, select_one, required): Explicit go, go-with-controls, or stop decision.

## Before publishing

This form captures a judgment made with the information available at the time and does not certify that a site is safe, compliant with any health and safety regulation, or free from liability. It is not a substitute for a formal risk assessment, method statement, or advice from a qualified safety professional, and the rating scales must be calibrated to your organization's risk matrix before use. Require that stop-work decisions are respected without penalty, that forms are retained per your safety-management policy, and that supervisors are trained to recognize when conditions exceed this dynamic check and a full reassessment is needed. Customize hazard examples and action-owner requirements to match your sector's hazards.
