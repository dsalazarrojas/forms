# Cross-Border Transaction Approval Request - Help Guide

## Purpose

Use this form to request approval for a transaction that crosses national borders or currencies. It is for employees, finance teams, or business units that need authorization before funds move internationally. The form captures transaction specifics, approval scope, and requester details so approvers can assess compliance, risk, and timing in one place.

## How To Complete This Form

1. Enter the transaction date, amount, and three-letter currency code, plus a detailed purpose description.
2. Add the requested approval date and the amount requiring explicit authorization if it differs from the full transaction.
3. Explain why cross-border approval is needed and note any sanctions, tax, or regulatory considerations in the justification field.
4. Enter the requester name, email, and phone for the approval decision and any urgent follow-up.

## Field-by-Field Explanation

* **Transaction Date** (`transaction_date`, date, required): Date the transaction was initiated or is scheduled.
* **Transaction Amount** (`transaction_amount`, number, required): Total amount in the original currency.
* **Transaction Currency** (`transaction_amount_currency`, text, required): Three-letter code (e.g. USD, EUR, JPY, GBP).
* **Transaction Purpose and Details** (`transaction_description`, note, required): Purpose, counterparties, jurisdictions, and nature of the funds movement.
* **Requested Approval Date** (`approval_date`, date, optional): Date by which a decision is needed.
* **Amount Requiring Approval** (`approval_amount`, number, optional): Amount explicitly needing authorization, if different from the total.
* **Approval Amount Currency** (`approval_amount_currency`, text, optional): Currency code for the approval amount.
* **Approval Justification** (`approval_description`, note, optional): Why cross-border approval is required and any risk or compliance notes.
* **Requester Full Name** (`requester_name`, text, required): Full name of the person submitting the request.
* **Requester Email** (`requester_email`, email, required): Email where the decision should be sent.
* **Requester Phone** (`requester_phone`, text, optional): Phone for urgent follow-up.

## Before Publishing

Map the fields to your actual approval workflow — add approver selection, transaction reference ID, and attachment support for invoices or contracts if your process requires them. If this form is used for regulated transfers, add a clear statement that submission does not guarantee approval and that transactions must comply with applicable anti-money-laundering, sanctions, and foreign-exchange regulations. Ensure sensitive financial data is transmitted and stored securely and only retained as long as policy requires.

## Tips

* Use ISO 4217 currency codes (USD, EUR, GBP, JPY) consistently to avoid routing errors.
* Describe the transaction purpose concretely — counterparty, country, and business reason — so approvers can assess it without follow-up.
