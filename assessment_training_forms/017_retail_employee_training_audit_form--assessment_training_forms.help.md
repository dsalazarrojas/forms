# Retail Employee Training Audit Form - Help Guide

## Purpose

This form records an audit of a single retail employee's training for a specific session and location. It is used by store managers, trainers, or quality auditors to document who was trained, when and where, what type of training was delivered, the observed outcome, and any follow-up needed. The record supports consistent coaching and verifies that required training was delivered to standard.

## How To Complete This Form

Complete the form shortly after observing the training, while details are fresh. Start with employee and store identifiers, then record training and evaluation dates, trainer and auditor names, and select the training type and outcome that best match what you observed. Add concise findings and any corrective actions, and include a follow-up date only when further coaching or retraining is required.

## Field-by-Field Explanation

* **Employee Name** (`employee_name`, text, required): Full name of the employee whose training is being audited.
* **Employee ID** (`employee_id`, text, optional): Company ID or badge number; use N/A if your store does not assign one.
* **Store Location** (`store_location`, text, required): Store name or address; be specific enough to distinguish between nearby locations.
* **Training Date** (`training_date`, date, required): Date the training session occurred.
* **Trainer Name** (`trainer_name`, text, required): Person who delivered the training.
* **Training Type** (`training_type`, select_one, required): Single best category for the session content.
* **Training Outcome** (`training_outcome`, select_one, required): Overall judgment; choose Satisfactory, Needs improvement, or Unsatisfactory and explain in findings.
* **Evaluation Date** (`evaluation_date`, date, optional): Date you are recording this audit, if different from the training date.
* **Evaluation Score** (`evaluation_score`, number, optional): Numeric score 0-100 when your program uses scoring; leave blank if you use outcome ratings only.
* **Audit Findings** (`audit_findings`, text, optional): What you observed against the training checklist, noting strengths and specific gaps.
* **Corrective Actions Required** (`corrective_actions`, text, optional): Concrete next steps, owner, and timeline, or None if no action is needed.
* **Auditor Name** (`auditor_name`, text, required): Person accountable for this audit record.
* **Auditor Email** (`auditor_email`, email, optional): Contact email for clarification about this audit.
* **Follow-Up Date** (`follow_up_date`, date, optional): Scheduled date to verify corrective actions; leave blank if no follow-up is planned.

## Before publishing

This form creates an internal training record and does not certify regulatory compliance, employment eligibility, or qualification to perform any licensed or safety-critical task. Do not use audit outcomes alone to make disciplinary, promotion, or termination decisions without your HR review process. Limit personal data to what your audit needs, retain records per your HR and training-retention policy, and restrict access to managers and the training team. Customize the training-type options and score scale to match your actual curriculum, and ensure trainers and auditors are identified by role so the record is attributable.
