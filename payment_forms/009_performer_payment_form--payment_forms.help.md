# Performer Payment Form — Help Guide

## Purpose

Record the payments owed to and made to performers so an event organizer or production company has one consistent financial record per engagement. It is filled out by the organizer or the finance team when setting up or settling a payment, and it captures the performer, the engagement, the amount, the payment method, and the status for accounting and follow-up.

## What it collects

The template contains 11 focused fields. Required questions capture the performer, the engagement, the amount, the method, and the status needed to act on the payment; optional questions cover the performer's email, an invoice or reference number, the payment date, the approver, and notes. Labels, hints, and choice lists are written for the person completing the record rather than as internal placeholders.

## When to use it

Use when setting up a performer payment or updating it through the payment cycle (requested, processing, paid, partial). It records the financial transaction for internal accounting; it does not process the payment itself and does not handle tax withholding or other payroll obligations.

## Field guide

- **Performer name** (`performer_name`): Enter the full name of the performer receiving payment. Type: `text`; required.
- **Performer email** (`performer_email`): Enter the performer's email address for payment confirmation. Type: `email`; optional.
- **Engagement or event** (`engagement_name`): Enter the event, show, or engagement this payment is for. Type: `text`; required.
- **Engagement date** (`engagement_date`): Choose the date the performance or engagement took place. Type: `date`; required.
- **Invoice or reference number** (`invoice_reference`): Enter an invoice, contract, or reference number, if one exists. Type: `text`; optional.
- **Payment amount** (`payment_amount`): Enter the amount to be paid for this engagement. Type: `number`; required.
- **Payment method** (`payment_method`): Choose how the payment will be made. Type: `select_one`; required. Choices: Bank transfer, Check, Cash, PayPal, Venmo, Zelle, Other.
- **Payment status** (`payment_status`): Choose the current status of this payment. Type: `select_one`; required. Choices: Not yet paid, Payment requested, Processing, Paid, Partial payment.
- **Payment date** (`payment_date`): Choose the date the payment was made or is scheduled to be made. Type: `date`; optional.
- **Approved by** (`approved_by`): Enter the name of the approver, if approval is required before paying. Type: `text`; optional.
- **Payment notes** (`payment_notes`): Add any notes about the payment, such as deductions, fees, or agreements. Type: `text`; optional.

## Before publishing

- Confirm your tax and reporting obligations for payments to performers separately; this form records amounts and does not withhold, report, or remit taxes.
- Verify payee details and amounts with a second person before transferring money, and keep payment information restricted to the staff who need it.
- Keep status labels consistent with your actual workflow so "Processing" or "Partial payment" means the same thing to everyone using the form.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
