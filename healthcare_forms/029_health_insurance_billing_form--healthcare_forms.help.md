# Health Insurance Billing Form — Help Guide

## Purpose

Track insurance billing for health services by recording the patient, the service provided, the amount charged, and the claim's progress from submission through payment or denial. It is filled out by billing staff at a practice or facility so the team has one consistent record of each claim and its current status for follow-up and reconciliation.

## What it collects

The template contains 13 focused fields. Required questions capture the patient, provider, service, charge, coverage level, and claim status needed to act on a record; optional questions cover account numbers, member IDs, submission dates, and notes without blocking entry when details are not yet available. Labels, hints, and choice lists are written for the billing staff rather than as internal placeholders.

## When to use it

Use when preparing or following up on an insurance claim after a service is provided. It records billing information for internal tracking; it does not guarantee claim approval, determine coverage, or replace the payer's own claim-submission process or requirements.

## Field guide

- **Patient full name** (`patient_name`): Enter the full name of the patient as shown on the insurance policy. Type: `text`; required.
- **Patient or account number** (`patient_account`): Enter the patient or account number used by your practice, if available. Type: `text`; optional.
- **Insurance provider** (`insurance_provider`): Enter the name of the insurance company or plan. Type: `text`; required.
- **Policy or member ID** (`member_id`): Enter the policy or member ID from the insurance card, if available. Type: `text`; optional.
- **Date of service** (`date_of_service`): Choose the date the service was provided. Type: `date`; required.
- **Service or procedure** (`procedure_description`): Describe the service or procedure being billed. Type: `text`; required.
- **Charge amount** (`charge_amount`): Enter the amount charged for the service before insurance adjustments. Type: `number`; required.
- **Coverage level** (`insurance_coverage`): Choose whether this is the primary, secondary, or tertiary coverage for the service. Type: `select_one`; required. Choices: Primary, Secondary, Tertiary.
- **Billing provider** (`billing_provider`): Enter the provider, facility, or practice responsible for billing. Type: `text`; required.
- **Claim submission date** (`submission_date`): Enter the date the claim was submitted to the insurer, if it has been submitted. Type: `date`; optional.
- **Claim ID** (`claim_id`): Enter the insurer's claim or reference number, if available. Type: `text`; optional.
- **Claim status** (`claim_status`): Choose the current status of the claim. Type: `select_one`; required. Choices: Pending, Submitted, Paid, Denied, In appeal.
- **Billing notes** (`billing_notes`): Add any notes relevant to the claim or its resolution. Type: `text`; optional.

## Before publishing

- Confirm with your compliance or privacy officer how protected health information in this form is stored, transmitted, and retained; only collect the minimum needed for billing.
- Verify the payer's required fields and codes separately; this form is a tracking record and does not replace a compliant claim submission.
- Do not present the form as a guarantee of coverage or payment, and keep status labels consistent with your actual workflow (for example, what "Denied" or "In appeal" means in your practice).

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
