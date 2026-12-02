# Landlord Rent Certificate Form - Help Guide

## Purpose

This form creates a signed certificate confirming that a landlord or property manager received rent from a tenant for a specific rental period. Landlords, property managers, or their lawyers use it to give tenants written proof of payment — commonly for housing assistance programs, tax records, security deposit disputes, or court proceedings. It records the tenant and landlord names, the rental property address, how many months the payment covers, the total amount received, and the dates the payment was made and the certificate was signed.

## How To Complete This Form

1. Enter the **Tenant Name** with the full legal name of the tenant who paid the rent.
2. Enter the **Landlord Name** with the full legal name of the landlord or property manager who received it.
3. Provide the **Rental Property Address** of the unit the payment covers.
4. Enter the **Number of Months Covered** (for example, 12 for a full year).
5. Enter the **Total Rent Received** in dollars for that period.
6. Enter the **Certificate Issue Date** — the date you are issuing this certificate.
7. Enter the **Date Payment Received** — when the tenant actually paid.
8. The lawyer who prepared or witnessed the certificate signs in **Lawyer Signature**.
9. The tenant confirms the details are correct by signing in **Tenant Signature**.
10. Enter the **Date Signed by Lawyer** and **Date Signed by Tenant**.
11. Add the **Certificate Number** if your office has assigned one; otherwise leave it blank for later numbering.

## Field-by-Field Explanation

* **Tenant Name** (`tenant_name`, text, required): Full legal name of the tenant who paid the rent.
* **Landlord Name** (`landlord_name`, text, required): Full legal name of the landlord or property manager who received the rent.
* **Rental Property Address** (`address`, text, required): Street address of the rental unit this payment covers.
* **Number of Months Covered** (`period_of_time`, number, required): How many months of rent this certificate covers (for example, 12 for a full year).
* **Total Rent Received** (`received_rent`, number, required): Total amount of rent received for the period above, in dollars (numbers only).
* **Certificate Issue Date** (`date_signed`, date, required): Date this certificate is being issued.
* **Date Payment Received** (`date_received`, date, required): Date the tenant actually made the rent payment.
* **Lawyer Signature** (`signature_of_lawyer`, note, required): Signature of the lawyer who prepared or witnessed this certificate.
* **Tenant Signature** (`signature_of_tenant`, note, required): Signature of the tenant confirming the payment details above are correct.
* **Date Signed by Lawyer** (`date_signed_lawyer`, date, required): Date the lawyer signed this certificate.
* **Date Signed by Tenant** (`date_signed_tenant`, date, required): Date the tenant signed this certificate.
* **Certificate Number** (`certificate_number`, text, optional): Unique reference number for this certificate, if your office has assigned one. Leave blank if it will be numbered later.

## Before Publishing

* Check the total amount and number of months against your rent ledger or receipts before issuing — a certificate with wrong figures can create problems in a later dispute.
* Make sure both the lawyer and the tenant sign and date their own copies; an unsigned certificate is usually not accepted by housing agencies or courts.
* Keep a copy with your rent payment records, and give the tenant their copy the same day they sign.
* This certificate is a factual record of rent received only. It is not legal advice and does not by itself prove compliance with any lease, program, or local rent regulation — check your local jurisdiction's requirements before relying on it.
