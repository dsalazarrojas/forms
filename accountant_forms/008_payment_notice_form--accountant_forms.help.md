# Rent Payment Notice Form - Help Guide

## Purpose
This form is used by a landlord, property manager, or accounting office to notify a tenant that rent is due or overdue. It is completed by the issuing party and records the property, rent period, amount due, due date, and how to pay, so the tenant has a clear written notice.

## How To Complete This Form
Fill in the tenant name, property address, and issuing landlord or manager name, then enter the notice date, rent period, amount due, and payment due date. Select the current rent status and the accepted payment method, add payment instructions and bank details if a transfer is required, and provide contact information for questions before sending or posting the notice.

## Field-by-Field Explanation

* **Tenant Name** (`tenant_name`, text, required): Full name of the tenant receiving the notice.
* **Property Address** (`property_address`, text, required): Rental unit address the payment applies to.
* **Landlord or Property Manager Name** (`landlord_name`, text, required): Who is issuing the notice.
* **Notice Date** (`notice_date`, date, required): Date the notice is created.
* **Rent Period** (`rent_period`, text, required): Month or period covered, e.g. April 2026.
* **Amount Due** (`amount_due`, number, required): Total due including fees if applicable.
* **Payment Due Date** (`due_date`, date, required): Deadline for payment.
* **Rent Status** (`rent_status`, select_one, required): Whether rent is Due or Overdue.
* **Accepted Payment Method** (`payment_method`, select_one, optional): How the tenant should pay.
* **Payment Instructions** (`payment_instructions`, text, optional): Where and to whom to pay.
* **Bank Name** (`bank_name`, text, optional): Receiving bank for transfers.
* **Account Holder Name** (`account_holder_name`, text, optional): Name on the receiving account.
* **Account Number** (`account_number`, text, optional): Receiving account number.
* **Contact Email** (`contact_email`, email, optional): Email for tenant questions.
* **Contact Phone** (`contact_phone`, text, optional): Phone for tenant questions.
* **Additional Notes** (`additional_notes`, text, optional): Late-fee policy or next steps.

## Before publishing
This is a notice record, not a lease amendment, receipt, or legal filing — it does not by itself create late fees, eviction rights, or payment obligations beyond what the signed lease and local housing law provide. Have your lease language and local notice requirements reviewed before use, and do not include full bank account or routing numbers if the form will be emailed or stored insecurely; consider masking or providing them separately. Verify amount, period, and due date against your ledger before issuing, keep a dated copy of each notice, and do not present the form as compliant with any specific statute. Store tenant financial data only as long as needed and in a secure system.
