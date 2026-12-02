# SEO Services Payment Form - Help Guide
## Purpose
This form collects payment details for SEO services already agreed upon, so finance and account teams can match a payment to the correct client, services, and invoice. It is used by clients to report a payment they have made or are scheduling. The form captures who is paying, which services are covered, the amount and method, and any reference needed to reconcile the account.

## How To Complete This Form
Enter your name, email, and phone, then check all SEO services this payment covers. Enter the payment amount, method, and date, and add the invoice or reference number and billing address if available. Include any additional notes such as a purchase order number before submitting.

## Field-by-Field Explanation
* **Client Name** (`client_name`, text, required): Full name or company name on the account.
* **Client Email** (`client_email`, email, required): Email for the payment receipt.
* **Client Phone** (`client_phone`, text, optional): Phone for payment questions.
* **SEO Services Being Paid For** (`services_billed`, select_multiple, required): Keyword Research, On-Page Optimization, Off-Page Optimization, Content Creation, Content Strategy, Link Building, Technical SEO Audit, Reporting and Analytics.
* **Payment Amount** (`payment_amount`, number, required): Total amount paid, numbers only.
* **Payment Method** (`payment_method`, select_one, required): Bank Transfer, Credit Card, PayPal, or Stripe.
* **Payment Date** (`payment_date`, date, required): Date payment was made or is scheduled.
* **Invoice or Reference Number** (`invoice_reference`, text, optional): Invoice or project reference to match the payment.
* **Billing Address** (`billing_address`, text, optional): Address for the receipt.
* **Additional Notes** (`additional_notes`, note, optional): PO number or other instructions.

## Before Publishing
This form records a payment notification; it does not itself process card payments or verify funds — actual payment is handled through your payment provider. Do not collect full card numbers, CVV codes, or bank credentials through this form; use a PCI-compliant checkout or invoicing link instead. Ensure the service list matches packages you currently sell and that invoice references are reconciled against your accounting system. Store payment data per your retention and privacy policy.
