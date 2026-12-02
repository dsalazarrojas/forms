# Monthly Payment Submission Form - Help Guide
## Purpose
This form records a monthly payment made by a customer so accounting and support teams can reconcile the amount to the correct account and period. It is used by customers and staff to document who paid, how much, when, and by what method. The form captures customer identity, payment details, and the billing period the payment applies to.

## How To Complete This Form
Enter the customer name and account ID exactly as they appear on the statement, then add the payment amount, date, and method. Enter the payment period this submission covers and the reference or confirmation number if you have one. Add any additional notes before submitting and keep a copy of your confirmation.

## Field-by-Field Explanation
* **Customer Name** (`customer_name`, text, required): Full name or account holder name.
* **Customer or Account ID** (`customer_id`, text, required): Account number or customer ID from the statement.
* **Payment Amount** (`payment_amount`, number, required): Amount submitted, numbers only.
* **Payment Date** (`payment_date`, date, required): Date the payment was made.
* **Payment Method** (`payment_method`, select_one, required): Bank Draft, Check, Credit Card, or Online Transfer.
* **Payment Period** (`payment_period`, text, required): Month and year covered, for example April 2026.
* **Reference or Confirmation Number** (`reference_number`, text, optional): Transaction, check, or confirmation number if available.
* **Additional Notes** (`additional_notes`, note, optional): Extra details or questions about the payment.

## Before Publishing
This form is a payment notification record; it does not move funds or confirm receipt — actual processing happens in your payment or banking system. Do not collect full card numbers, bank account numbers, or CVV codes through this form; use a PCI-compliant payment channel for the transaction itself and use this form only to record it. Ensure the payment period and method options match your billing cycle and that reference numbers are validated against your accounting records before marking a payment as received.
