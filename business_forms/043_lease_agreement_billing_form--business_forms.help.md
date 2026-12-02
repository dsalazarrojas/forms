# Lease Agreement Billing Record — Help Guide

## Purpose
This form records a single lease-billing entry so property managers and tenants share a clear, auditable history of what was charged, when, and how it was paid. It is used by leasing offices, owner-operators, and accounting staff to track rent due per period without pulling the full lease document. Each submission captures tenant, unit, dates, amount, method, and payment status for one billing period.

## How To Complete This Form
1. Enter the Tenant ID and Unit ID exactly as they appear in your property system.
2. Add the landlord or management company if the name should appear on the record, then set lease start and end dates and the billing period label.
3. Enter the rent amount due, choose the payment method and current status, add the payment due date if applicable, and note any adjustments or invoice references.

## Field-by-Field Explanation

* **Tenant ID** (`tenant_id`, text, required): Unique tenant account code.
* **Unit ID** (`unit_id`, text, required): Unit or suite identifier.
* **Landlord or Management Company** (`landlord_name`, text, optional): Payee name on record.
* **Lease Start Date** (`lease_start_date`, date, required): Lease term start.
* **Lease End Date** (`lease_end_date`, date, required): Lease term end.
* **Billing Period** (`billing_period`, text, required): Month or period invoiced.
* **Rent Amount Due** (`rent_amount`, number, required): Numeric amount for this period.
* **Payment Method** (`payment_method`, select_one, required): Bank transfer, card, check, cash, or portal.
* **Payment Status** (`payment_status`, select_one, required): Paid, partial, due, overdue, or waived.
* **Payment Due Date** (`due_date`, date, optional): When funds must arrive.
* **Billing Notes** (`notes`, note, optional): Late fees, credits, or reference numbers.

## Before publishing

Confirm this billing record matches your lease language on due dates, late fees, and acceptable payment methods, and have counsel review any automated late-fee or overdue wording. This is an internal tracking record and does not replace the signed lease or create a legal invoice on its own — customize amounts, taxes, and disclosures per property. Restrict access to tenant IDs and payment details, avoid collecting full bank account numbers here, and retain entries per your accounting retention schedule.

