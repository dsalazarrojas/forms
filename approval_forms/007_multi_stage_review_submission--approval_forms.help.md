# Multi-Stage Review Submission Form - Help Guide

## Purpose

This form collects submissions that move through a multi-stage review process, such as draft, revision, and final approval. It is used by submitters to send work for the next stage, direct it to the right reviewer, and provide context on what changed. It is also used by reviewers to acknowledge receipt and record feedback before the project advances to the next stage.

## How To Complete This Form

1. Enter your name, email, and the title of the document or project you are submitting.
2. Select the review stage you are submitting for and, if you have a preference, the assigned reviewer.
3. Summarize what changed since the last stage, provide a brief submission summary, and include a link to the document.
4. Add any specific questions for the reviewer, then have the reviewer print their name and date if acknowledging receipt on the same submission.

## Field-by-Field Explanation

- **Submitter Name** (`submitter_name`, text, required): The person submitting this work for review.
- **Submitter Email** (`submitter_email`, email, required): Where feedback and stage decisions will be sent.
- **Project or Document Title** (`project_title`, text, required): The title of the work moving through review.
- **Review Stage** (`stage`, select_one, required): Initial review, revised draft review, or final approval.
- **Assigned Reviewer** (`reviewer`, select_one, optional): The reviewer to route this stage to, or no preference.
- **What Changed Since Last Stage** (`stage_details`, text, optional): Summary of revisions since the previous round.
- **Submission Summary** (`submission_details`, text, required): What is being submitted and why it is ready for this stage.
- **Document Link** (`document_link`, text, optional): A link to the file or folder, or a note that the file is attached elsewhere.
- **Specific Feedback Requested** (`feedback_request`, text, optional): Focused questions for the reviewer to address.
- **Reviewer Name (Signature)** (`reviewer_signature`, text, optional): Printed name to acknowledge receipt; not a legal signature on this record form.
- **Review Date** (`review_date`, date, optional): The date the review is acknowledged or completed.

## Before publishing

Route each stage to the correct reviewer and set clear expectations about turnaround times — a submission does not imply approval, only that it is ready for the next review. Remove or replace the placeholder reviewer names with your actual team or a free-text field if routing is dynamic. Handle file storage and access permissions outside this form; do not assume a link pasted here controls document security. Keep the typed name as a simple acknowledgment, not a substitute for a formal approval signature where your process requires one. Retain submission and feedback records only as long as your project or quality-control retention policy requires.

## Tips

- Always note the stage explicitly so reviewers do not re-review early-draft criteria on a final submission.
- Link to a versioned document so reviewers can reference the exact draft you submitted.
- Ask one or two focused questions when you need targeted feedback rather than a general read.
