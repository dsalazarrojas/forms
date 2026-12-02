# Payment Authorization Form - Help Guide

## Purpose
This form authorizes a one-time payment and creates a record of who approved it, for how much, and when it should be processed. It is used by customers, clients, or account holders giving a business permission to charge or collect a payment. The form captures payer contact, amount, purpose, timing, method, and a signed acknowledgment.

## How To Complete This Form
1. Enter your name, email, and billing address, plus the amount and a short description of what the payment is for.
2. Select the authorized payment date and payment method, then review the amount and description for accuracy.
3. Check the authorization acknowledgment and type your full legal name to sign before submitting.

## Field-by-Field Explanation
- **Payer Name** (`payer_name`, text, required): Person or business authorizing the charge. Use the legal name.
- **Payer Email** (`payer_email`, email, required): Where the confirmation or receipt will be sent.
- **Payer Phone Number** (`payer_phone`, text, optional): Contact number for any payment questions.
- **Billing Address** (`billing_address`, text, optional): Address on file for the payment method.
- **Authorized Payment Amount** (`payment_amount`, number, required): Specific dollar amount authorized. Enter numbers only, e.g., 250.00.
- **Payment For** (`payment_for`, text, required): What the payment covers — invoice number, service, or order reference.
- **Authorized Payment Date** (`payment_date`, date, required): Date the payee is permitted to process the charge.
- **Payment Method** (`payment_method`, select_one, required): How the payment should be taken — card on file, ACH, check, cash, or other.
- **Authorization Acknowledgment** (`authorization_acknowledgment`, select_one, required): Confirmation that you authorize the payment as described.
- **Authorizer Signature (Type Full Name)** (`authorizer_signature`, text, required): Typed legal name serving as your signature.

## Tips
- Double-check the amount and invoice or order reference before signing — this is the record the payee will rely on.
- Use a payment method that matches what the business actually has on file for you.
- Keep a copy of the submitted authorization until you see the charge and receipt.

## Before publishing
This form documents payer authorization; it does not itself process a payment or store payment credentials. Never collect full card numbers, bank account numbers, or CVV codes directly in this form — use your PCI-compliant payment processor for that. State your refund, charge-timing, and receipt policies alongside the form so authorizers know when and how the charge will appear. A typed name is an acknowledgment, not a legally binding electronic signature unless your system provides compliant e-signature controls, and this template is not legal advice — have your payment authorization language reviewed for your jurisdiction.
