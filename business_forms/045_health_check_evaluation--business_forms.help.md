# Employee Health Check Evaluation - Help Guide

## Purpose

This form is a workplace wellness check used by managers and wellness coordinators to document brief, non-clinical health and wellbeing observations for employees. It is designed for administrative wellness tracking — not medical diagnosis — and helps decide whether routine follow-up or a referral to internal wellness resources is appropriate.

## How To Complete This Form

1. Enter the employee's name, department, the evaluation date, and your name as evaluator.
2. Select an overall wellness rating and note any work-environment concerns such as ergonomics, schedule, or stress factors.
3. Indicate whether follow-up is needed, describe the next steps, and capture any comments from the employee before signing off.

## Field-by-Field Explanation

* **Employee Name** (`employee_name`, text, required): Full name of the employee whose wellness check is being recorded.
* **Department** (`department`, text, optional): The employee's department or team.
* **Evaluation Date** (`evaluation_date`, date, required): The date the health check conversation or observation took place.
* **Evaluator Name** (`evaluator_name`, text, required): The manager or wellness coordinator conducting the check.
* **Overall Wellness Rating** (`overall_wellness_rating`, select_one, required): A general wellness tier from excellent to needs attention.
* **Work Environment Concerns** (`work_environment_concerns`, note, optional): Workplace factors that may affect wellbeing, or None if not applicable.
* **Follow-Up Needed** (`follow_up_needed`, select_one, optional): Whether and what kind of follow-up is recommended.
* **Follow-Up Details** (`follow_up_details`, note, optional): Specifics of the recommended action and expected timeline.
* **Employee Comments** (`employee_comments`, note, optional): Any comments the employee wishes to add.
* **Evaluator Signature Date** (`evaluator_signature_date`, date, optional): Date the evaluator confirms the record is complete.

## Before Publishing

This is an administrative wellness form, not a medical examination — do not use it to collect clinical history, symptoms, diagnoses, or license numbers, and do not imply it satisfies OSHA, HIPAA, or any medical compliance standard. Limit access to completed forms to authorized managers or HR, and review your organization's privacy and data-handling policy before deploying, since even non-clinical wellness notes are sensitive. Replace placeholder follow-up referral options with your actual internal resources and escalation contacts.
