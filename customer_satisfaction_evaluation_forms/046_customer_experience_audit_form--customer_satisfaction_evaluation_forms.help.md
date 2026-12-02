# Customer Experience Audit — Help Guide

## Purpose

This audit is an internal quality review of a single customer interaction — a support ticket, a sales call, a billing exchange, or similar. It is completed by a team lead or QA reviewer, not by the customer, and records how the interaction was handled against your service standards: response timing, resolution, tone, accuracy, and process adherence. Each audit ends with concrete improvement actions so the exercise changes something rather than just scoring it.

## How To Complete This Form

1. Record the audit date, your name, the area being audited, and the channel it happened on.
2. Pull up the interaction (using its ticket or order reference) and check whether the first-response target was met and where it ended.
3. Enter the customer's own satisfaction score if one was captured, then rate tone, accuracy, and process adherence.
4. Note what went well, write specific improvement actions with an owner and due date, and flag any follow-up.

## Field-by-Field Explanation

* **Audit Date** (`audit_date`, `date`, **required**): When you are performing this review.
* **Reviewer Name** (`reviewer_name`, `text`, **required**): Who completed the audit, for accountability and calibration.
* **Area Audited** (`area_audited`, `select_one`, **required**): The journey stage the interaction belongs to — sales enquiry, onboarding, support ticket, billing, delivery or fulfilment, or cancellation/win-back.
* **Ticket Or Order Reference** (`interaction_reference`, `text`, **optional**): The interaction's reference number so findings can be traced back to the record.
* **Channel** (`channel`, `select_one`, **required**): Phone, email, live chat, in person, or social media.
* **First-Response Target Met** (`first_response_met`, `select_one`, **optional**): Yes or No against your published first-response target; choose Not Recorded when timing was not logged.
* **Resolution Outcome** (`resolution_outcome`, `select_one`, **required**): Resolved at first contact, resolved after follow-up, escalated to another team, or still unresolved.
* **Customer-Reported Satisfaction** (`satisfaction_signal`, `number`, **optional**): The customer's own 1–5 rating of this interaction, if one exists. This is their signal, not your judgment.
* **Tone And Empathy Rating** (`tone_and_empathy`, `select_one`, **optional**): Excellent, Good, Adequate, or Needs Improvement.
* **Accuracy Of Information Rating** (`accuracy_of_information`, `select_one`, **optional**): Whether the customer was given correct and complete information.
* **Process Adherence** (`process_adherence`, `select_one`, **optional**): Followed fully, minor deviations, major deviations, or not assessable from the records.
* **What Went Well** (`strengths`, `text`, **optional**): Specific moments worth recognizing in coaching.
* **Improvement Actions** (`improvement_actions`, `text`, **required**): What should change, who owns it, and by when. Required because an audit without actions is just commentary.
* **Follow-Up Needed** (`follow_up_needed`, `select_one`, **optional**): Yes (with owner and due date noted in the actions field) or No.

## Before publishing

* Run reviewer calibration before relying on the ratings: two reviewers auditing the same interaction should land within one rating point, or the scales need tightening.
* Define the first-response target numerically before auditing against it — "met" means nothing without a published number.
* Decide how audits are used in performance management. As drafted this is a coaching tool; using it as the sole basis for discipline will poison honest scoring.
* Agree a sampling approach (for example, 5 interactions per agent per month) rather than auditing everything, and say who picks the sample.
* Share themes from audits with frontline staff regularly — findings that never reach the team being audited change nothing.
