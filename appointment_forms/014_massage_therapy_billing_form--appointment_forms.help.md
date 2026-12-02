# Massage Therapy Billing Form - Help Guide

## Purpose
This form collects billing and session details for massage and physical therapy services so the studio can create accurate invoices and payment records. It is used by clients or front-desk staff to record who received treatment, what services were provided, and how payment will be handled. The information covers personal contact details, treatment dates and frequency, and payment type and amount.

## How To Complete This Form
Fill in the top section with your full legal name, date of birth, email, phone, and mailing address exactly as they should appear on the invoice. Next, describe the treatments: select the type of service, enter the number of sessions and their duration and frequency, and choose the start date for this billing period. Finally, complete the payment section by selecting the payment type, entering the amount, indicating whether payment is online or in office, and adding any notes such as insurance claim numbers.

## Field-by-Field Explanation
* **Client Name** (`patient_name`, text, Required): Your full legal name for the billing record.
* **Date of Birth** (`patient_dob`, date, Required): Used to verify identity and match insurance records.
* **Email Address** (`patient_email`, email, Required): Where invoices and receipts will be sent.
* **Phone Number** (`patient_phone`, text, Optional): Best number for follow-up about this invoice.
* **Mailing Address** (`patient_address`, text, Required): Street, city, state, and ZIP for the billing file.
* **Treatment Type** (`treatment_type`, select-one, Optional): Choose Massage Therapy, Physical Therapy, or Other Therapeutic Service.
* **Number of Sessions** (`num_sessions`, number, Required): Total sessions included in this bill.
* **Session Duration** (`session_duration`, text, Optional): Length of each session, for example 60 minutes.
* **Session Frequency** (`session_frequency`, text, Optional): How often sessions occurred, for example weekly.
* **Treatment Start Date** (`treatment_start`, date, Required): Date of the first session in this billing period.
* **Treatment Notes** (`treatment_notes`, note, Optional): Any clinical or scheduling notes the biller should know.
* **Payment Type** (`payment_type`, select-one, Required): Cash, Credit Card, or Insurance.
* **Payment Amount** (`payment_amount`, number, Required): Total amount due or already paid.
* **Payment Location** (`payment_method`, select-multiple, Required): Online, In Office, or both if split.
* **Additional Payment Notes** (`payment_notes`, text, Optional): Claim numbers, authorization codes, or instructions.

## Tips
* Double-check name spelling and date of birth before submitting to avoid mismatched insurance claims.
* If you select Insurance as the payment type, include the claim or authorization number in Additional Payment Notes.

## Before publishing
This form handles health-related and financial information. Store submissions securely and limit access to billing staff only; do not use it as a medical record or treatment authorization. No insurance reimbursement or HIPAA compliance is implied by the form itself — confirm your payment processing, email delivery, and storage meet your own privacy and data-handling obligations. If you accept insurance, add a disclaimer that submission does not guarantee coverage and that clients should verify benefits with their payer. Remove any fields you do not need and test that required fields match your actual billing workflow before going live.
