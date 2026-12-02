# Cross-Border Transaction Approval Request - Help Guide

## Purpose
This form collects the details needed to request internal approval for a cross-border payment or transfer before it is initiated. It is used by staff or finance teams seeking authorization and by approvers reviewing the transaction against internal policies. The information covers the requester, transaction type and amount, destination, beneficiary, timing, and business justification.

## How To Complete This Form
Enter your name and department, then select the transaction type and enter the amount, settlement currency, and destination country. Provide beneficiary and bank details, choose the requested transaction date, describe the business purpose, and list any supporting documents such as invoices or contracts that are attached through your usual approval workflow.

## Field-by-Field Explanation
* **Approval Request Information** (`intro_note`, note, Optional): Read this before submitting.
* **Requester Name** (`requester_name`, text, Required): The person submitting the approval request.
* **Department** (`requester_department`, text, Optional): Business unit or department.
* **Transaction Type** (`transaction_type`, select-one, Required): Wire Transfer, Vendor Payment, Intercompany Transfer, or Other.
* **Transaction Amount** (`transaction_amount`, text, Required): Amount and currency, for example 12500 USD.
* **Settlement Currency** (`currency`, text, Required): ISO code such as USD, EUR, or GBP.
* **Destination Country** (`destination_country`, text, Required): Country where funds will be sent.
* **Beneficiary Details** (`beneficiary_details`, text, Required): Recipient name and account or entity.
* **Bank or SWIFT Identifier** (`bank_identifier`, text, Optional): Bank name or SWIFT code.
* **Requested Transaction Date** (`transaction_date`, date, Required): Desired date if approved.
* **Business Purpose** (`business_purpose`, text, Required): Brief reason for the transaction.
* **Supporting Documentation** (`supporting_documents`, text, Optional): Invoices or contracts attached to justify the request.

## Tips
* Enter the exact beneficiary and amount as they appear on the invoice or agreement to avoid rework during review.
* Keep supporting documentation references consistent with files shared through your secure approval system rather than pasting sensitive account numbers in the form.

## Before publishing
This form facilitates an internal approval workflow; it does not itself ensure regulatory compliance, sanctions screening, or settlement. Do not imply that submission constitutes compliance with cross-border, tax, or banking regulations — those checks must be performed separately through your compliance and treasury processes. Limit access to approvers and finance staff, handle personal and financial data securely, and avoid collecting full account credentials through this form. Update the transaction types and workflow language to match your organization's actual approval chain before going live.
