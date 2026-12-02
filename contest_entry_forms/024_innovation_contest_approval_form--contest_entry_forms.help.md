# Innovation Contest Approval Form - Help Guide

## Purpose
This form is the contest review panel's record of how an innovation entry was evaluated and decided. It captures the entry's core facts (title, submitter, stage, materials), the reviewer's assessment of how well it fits the contest theme, and the final approval decision with written reasoning. One form is completed per entry so every decision in the contest has a consistent, auditable trail.

## How To Complete This Form
1. Record the entry's title, lead submitter, and the date it was received.
2. Summarize what the innovation does and link any supporting materials you reviewed.
3. Note the development stage and complete your theme-alignment rating.
4. Write your reviewer notes explaining the decision, then record the decision itself.
5. Submit the completed record before the round's judging deadline.

## Field-by-Field Explanation
### Innovation Title
* **Innovation Title** (`innovation_title`, text, required): The entry name exactly as submitted, so this record matches the public entry list.

### Lead Submitter Name
* **Lead Submitter Name** (`lead_submitter_name`, text, required): Who receives the decision and any follow-up questions.

### Submission Date
* **Submission Date** (`submission_date`, date, required): When the contest received the entry; confirms it met the round deadline.

### Innovation Summary
* **Innovation Summary** (`innovation_summary`, text, required): A short restatement of the concept, problem solved, and intended users, in the reviewer's own words.

### Team Members
* **Team Members** (`team_members`, text, optional): Additional contributors and their roles, if the entry names any.

### Supporting Materials Link
* **Supporting Materials Link** (`supporting_materials_link`, text, optional): Links to the deck, demo, video, or prototype you actually reviewed.

### Development Stage
* **Development Stage** (`development_stage`, select_one, required): From concept only through piloted-with-users; judges weighting favor demonstrated progress.

### Reviewer Name
* **Reviewer Name** (`reviewer_name`, text, required): The panel member accountable for this evaluation.

### Review Date
* **Review Date** (`review_date`, date, required): The date the evaluation was recorded, which may differ from the submission date.

### Alignment With Contest Theme
* **Alignment With Contest Theme** (`theme_alignment`, select_one, required): Your rating of how well the entry fits the current theme and rules.

### Reviewer Notes
* **Reviewer Notes** (`reviewer_notes`, text, required): Strengths, concerns, and any conditions attached to approval. Write these knowing the summary may be shared with the submitter.

### Approval Decision
* **Approval Decision** (`approval_decision`, select_one, required): Approved, Approved With Conditions, Revise and Resubmit, or Rejected.

## Before Publishing
- Restrict this form to the review committee; it records internal deliberation and should not be exposed to contestants.
- Do not publish decisions or notes until every submitter for the round has been notified directly; share reviewer-note summaries, not raw notes, when giving feedback.
- Keep the theme-alignment wording synchronized with the published contest rules for the current year so ratings stay comparable across reviewers.
- Require reviewers to recuse themselves and log the recusal when they have a personal or financial stake in an entry.
- Retain completed approval records for at least one full contest cycle so appeals or disputes can be checked against the original reasoning.
- This form documents a contest decision only; it grants no intellectual-property rights and does not constitute endorsement of the innovation's safety or market viability.
