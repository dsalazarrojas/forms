# Utility Bill Verification Request - Help Guide

## Purpose

Use this form to submit a utility bill for verification by the managing office or service provider. It is designed for tenants, homeowners, or account holders who need to confirm billing accuracy, prove residency, or resolve a discrepancy. The form collects account, address, and bill details so verification can be completed without follow-up.

## How To Complete This Form

1. Enter your full name exactly as it appears on the bill and select the bill date.
2. Choose the service provider (Electricity, Gas, Water, Cable, Internet, or Phone) and enter the bill amount.
3. Provide the billing address and, if different, the service address where the utility is delivered.
4. Add your email and phone so the reviewer can contact you if clarification is needed.
5. Use the additional details field for reference numbers, meter readings, or a brief note about the issue.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, text, required): Full name on the account. Must match the bill to avoid verification delays.
* **Bill Date** (`bill_date`, date, optional): Statement date printed on the bill.
* **Bill Amount** (`bill_amount`, number, required): Total amount due as shown on the statement.
* **Service Provider** (`service_provider`, select_one, required): Utility type — Electricity, Gas, Water, Cable, Internet, or Phone.
* **Customer Email** (`customer_email`, email, optional): Email for confirmation of the verification result.
* **Customer Phone** (`customer_phone`, text, optional): Phone number for follow-up if documents are unclear.
* **Billing Address** (`billing_address`, text, required): Full billing address as printed on the statement.
* **Service Address** (`service_address`, text, optional): Physical address where service is delivered, if different from billing address.
* **Additional Bill Details** (`bill_details`, note, optional): Reference or account numbers, meter readings, or a short explanation of the verification reason.

## Before Publishing

Tailor the service-provider list to the utilities you actually verify and remove any that do not apply. If you use this form as proof of residency, add a file-upload field for the bill image and a consent statement explaining how the bill data will be stored and for how long. Do not imply that submitting this form guarantees billing adjustments or legal proof of address — verification is an administrative review, not a regulatory determination.

## Tips

* Attach or have ready a copy of the original bill so amounts and dates can be copied accurately.
* Double-check that billing and service addresses are not swapped if they differ.
