# Mental Health Billing Form - Help Guide

## Purpose
This form documents billing information for mental health services so that administrative and finance staff can process payment, track claim status, and maintain accurate records. It is used by clinicians or billing staff to record who was seen, when, what service was provided, how it is being paid for, and the current payment status. The form is an administrative record and does not itself authorize or guarantee payment.

## How To Complete This Form
1. Enter the client's name and chart ID exactly as they appear in the clinical record.
2. Select the date of service and the billing submission date, then choose the service type being billed.
3. Select the payment method and the current payment status, and enter the total amount billed.
4. Enter the billing provider name and add any authorization numbers, session details, or denial reasons in Billing Notes before submitting.

## Field-by-Field Explanation

* **Client Name** (`client_name`, text, required): Full name for accurate record matching. Avoid nicknames.
* **Client ID** (`client_id`, text, required): Chart or record number that links billing to the clinical file.
* **Date of Service** (`service_date`, date, required): When the service was delivered. This drives eligibility and timely-filing checks.
* **Billing Date** (`billing_date`, date, required): When the bill is being submitted.
* **Service Type** (`service_type`, select_one, required): The clinical service category being billed.
* **Payment Method** (`payment_method`, select_one, required): How payment is expected to be made.
* **Payment Status** (`payment_status`, select_one, required): Current state of the claim or payment.
* **Total Amount Billed** (`payment_total`, number, required): Amount billed for this service line.
* **Billing Provider Name** (`billing_provider_name`, text, required): Clinician or organization of record for this bill.
* **Billing Notes** (`billing_notes`, text, optional): Authorization numbers, session length, or context for denials or refunds.

## Tips
* Verify the client ID and date of service before submitting; mismatches are the most common reason bills are returned.
* Use Billing Notes to capture information reviewers will ask for later, such as prior authorization numbers or payer correspondence references.
* Do not include detailed clinical notes or diagnoses in this billing form beyond what your payer requires; keep protected health information to the minimum necessary.

## Before publishing
Tailor this form to your actual billing workflow and have your billing manager and privacy officer review it before use. This template does not ensure compliance with HIPAA, payer-specific billing rules, or any reimbursement guarantee — payment depends on coverage, authorization, and accurate coding performed outside this form. Limit access to completed forms to staff with a need to know, store them securely, and retain records according to your medical-records and financial-retention policies. Do not collect full credit-card numbers, bank account numbers, or other sensitive payment credentials in this form; process payments through a PCI-compliant system. If you bill insurance, ensure claims are generated from your practice-management or EHR system rather than from this standalone form.
