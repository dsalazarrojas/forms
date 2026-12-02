# Tax Filing Verification Form - Help Guide

## Purpose
This form is used by a tax preparation office to verify and track a client's filing. The preparation or front-desk team fills it out to record the client's contact details, the tax year and filing status, where the return stands in the office workflow, and which source documents have been received. It also tracks the filing fee and any internal follow-up notes.

## How To Complete This Form
1. Enter the client's name, email, phone, and mailing address as shown on their return.
2. Record the tax year, filing status, and current return status.
3. Enter the submission date and expected refund amount if known.
4. Select the documents you have received and any that are still missing, then add verification notes.
5. Record the filing fee, confirm whether it has been paid, and add internal notes before submitting.

## Field-by-Field Explanation

### Client Information
* **Client Full Name** (`client_name`, text, required): Enter the client's name as shown on their tax return.
* **Email Address** (`client_email`, email, required): Enter the client's email address for correspondence.
* **Phone Number** (`client_phone`, text, optional): Enter a phone number where the client can be reached.
* **Mailing Address** (`client_address`, text, required): Enter the client's mailing address as shown on their return.

### Filing Details
* **Tax Year** (`tax_year`, number, required): Enter the tax year this filing is for.
* **Filing Status** (`filing_status`, select_one, required): Select the client's filing status for the year.
* **Return Status** (`return_status`, select_one, required): Select where the return currently stands in your workflow.
* **Submission Date** (`submission_date`, date, optional): Enter the date the return was submitted, if it has been.
* **Expected Refund Amount** (`refund_amount`, number, optional): Enter the expected refund amount if known; leave blank if the client owes.

### Document Verification
* **Documents Received** (`documents_received`, select_multiple, required): Select all documents you have received from the client so far.
* **Documents Still Missing** (`documents_missing`, select_multiple, optional): Select any required documents that have not been provided yet.
* **Verification Notes** (`verification_notes`, textarea, optional): Add notes about the documents received or any discrepancies found.

### Processing
* **Filing Fee** (`filing_fee`, number, required): Enter the fee charged for preparing and filing this return.
* **Fee Paid** (`fee_paid`, select_one, required): Has the client paid the filing fee?
* **Internal Notes** (`internal_notes`, textarea, optional): Add notes for the preparation team; keep client-facing information out of this field.

## Before publishing
- This form tracks a filing within your office; it does not file taxes or communicate with the tax authority. Make sure your team understands that a form submission is not a substitute for the actual e-file or mail-out step.
- Do not collect Social Security numbers or full bank details in this form; keep sensitive data out of free-text fields and follow your firm's rules for storing client tax records.
- Keep the document checklist in line with what your office actually requires each season, and review missing-document follow-ups so returns are not submitted incomplete.
- Make sure the return status options match your workflow, and define who updates the status once the return is submitted or rejected.
- Verify the fee field against your published fee schedule, and follow your firm's retention rules for how long you keep completed verification forms.
