# Product Spec Creation Form - Help Guide

## Purpose

This form captures new product specifications so design and engineering have a clear, reviewable record. It is used by product managers, designers, or engineers proposing or updating a spec, and by the team leads who review and approve the work. The form collects the spec's identity, priority, status, key requirements, ownership, and target timing.

## How To Complete This Form

1. Enter your name and email so reviewers and assignees can reach you about this spec.
2. Identify the product and spec with a concise title, product type, description, and version if applicable.
3. Set the priority and current status, then describe key requirements or acceptance criteria.
4. Assign ownership, note the team lead and target date, add any related links, and submit.

## Field-by-Field Explanation

* **Requester Name** (`requester_name`, text, required): The person submitting this spec.
* **Requester Email** (`requester_email`, email, required): For status updates and review questions.
* **Product Name** (`product_name`, text, required): The product or feature area the spec belongs to.
* **Product Type** (`product_type`, select one, required): Whether the spec describes a service or a physical product.
* **Spec Title** (`spec_title`, text, required): A short, specific title for the specification.
* **Spec Description** (`spec_description`, text, required): A 2–4 sentence summary of what the spec defines and why.
* **Priority** (`spec_priority`, select one, required): Relative urgency — Critical, High, Medium, or Low.
* **Spec Status** (`spec_status`, select one, required): Draft, In Review, Approved, or Cancelled.
* **Spec Version** (`spec_version`, text, optional): Version number, such as 1.0 or 2.1.
* **Key Requirements** (`requirements`, text, optional): Must-have requirements or acceptance criteria.
* **Assigned To** (`assigned_to`, text, optional): The person or team drafting or reviewing the spec.
* **Team Lead** (`team_lead`, text, optional): The lead responsible for sign-off.
* **Target Completion Date** (`target_date`, date, optional): When the spec needs to be finalized.
* **Related Documents or Links** (`related_links`, text, optional): Links to designs, tickets, or prior versions.
* **Notes** (`notes`, text, optional): Additional context for reviewers.

## Before Publishing

Map the status values and assignment fields to your actual review workflow — adjust owner fields to match how your team tracks drafts and approvals. Decide whether you want version tracking inside this form or in your document system and remove the field you do not need. Keep access limited to contributors who should see pre-release product details, and confirm that submitting this form does not by itself authorize work or spend. Link any related design or engineering tracking so completed specs are traceable.
