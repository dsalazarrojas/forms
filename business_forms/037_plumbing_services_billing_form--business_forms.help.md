# Plumbing Services Billing Form - Help Guide

## Purpose

This form creates a billing record for plumbing work done at a customer's property. It is used by plumbers, office staff, or contractors after a service visit to capture who was served, what work was done, what it cost, and how payment will be handled. The completed record serves as the basis for an invoice or receipt.

## How To Complete This Form

1. Enter the customer's name, contact details, and the address where the work was performed.
2. Describe the service in plain language and enter the service date and total cost.
3. Select the payment method and the current payment status; if the bill is unpaid, add a due date.
4. Use the notes field for warranty terms, follow-up instructions, or any other billing detail the customer should see.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, text, required): Who is being billed.
* **Customer Email** (`customer_email`, email, optional): For sending the invoice.
* **Customer Phone** (`customer_phone`, text, optional): For billing follow-up.
* **Service Address** (`service_address`, text, required): Location where work was done.
* **Service Description** (`service_description`, text, required): What plumbing work was performed.
* **Service Date** (`service_date`, date, required): When the work was completed.
* **Service Cost** (`service_cost`, number, required): Total charge before any separate tax line.
* **Payment Method** (`payment_method`, select_one, optional): How payment was or will be made.
* **Payment Status** (`payment_status`, select_one, required): Whether the bill is paid, partially paid, unpaid, or overdue.
* **Payment Due Date** (`payment_due_date`, date, optional): Due date if payment is still outstanding.
* **Invoice Notes** (`invoice_notes`, text, optional): Extra billing or warranty notes.

## Before Publishing

* This form is a billing record, not a payment processor. Do not collect credit card numbers, bank details, or other sensitive payment credentials directly in this form — use a PCI-compliant payment service for actual charges.
* Verify that the service cost reflects your real pricing including parts, labor, and any tax. Have your pricing or tax treatment reviewed by your finance team before invoicing from these records.
* Keep customer contact and address information access-controlled and retain billing records according to your local business and tax retention rules.
* A submitted form does not by itself create a legally binding invoice or guarantee payment. Generate your formal invoice from this data and follow your usual collections and receipt process.
