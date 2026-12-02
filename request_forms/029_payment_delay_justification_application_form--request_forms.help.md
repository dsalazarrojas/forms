# Payment Delay Justification Form - Help Guide

## Purpose
This form lets a payer formally request a later payment date and explain why the delay is needed. It is used when an invoice, loan installment, rent, or other scheduled payment cannot be met on time. The applicant identifies the payment, proposes a new date, justifies the delay, and attaches supporting documents so the payee can decide whether to grant an extension. Submitting the form is a request, not an automatic approval.

## How To Complete This Form
1. Enter your name, email, the invoice or account reference, the original due date, the new date you are requesting, and the amount due.
2. Select the reason category, write a detailed justification, and indicate which supporting documents you are attaching.
3. Describe any prior communication about this payment, confirm the declaration, type your name as a signature, and select the signature date before submitting.

## Field-by-Field Explanation
* **Applicant Name** (`applicant_name`, text, required): Person or organization requesting the delay.
* **Applicant Email** (`applicant_email`, email, required): Where the decision on this request will be sent.
* **Invoice or Account Reference** (`invoice_reference`, text, required): Invoice, contract, or account number for the payment in question.
* **Original Due Date** (`original_due_date`, date, required): The contractually scheduled due date.
* **Requested New Payment Date** (`requested_new_date`, date, required): The proposed new date for payment.
* **Amount Due** (`amount_due`, number, required): Total amount owed.
* **Reason for Delay** (`reason_category`, select one, required): Category best describing the cause.
* **Detailed Justification** (`justification_details`, text, required): 2-4 sentence explanation with relevant dates and circumstances.
* **Supporting Documents** (`supporting_documents`, select multiple, optional): Types of documents attached to support the request.
* **Prior Communication** (`previous_communication`, text, optional): Summary of any earlier discussion with the payee, or "None."
* **Declaration** (`declaration`, select one, required): Confirmation that the information is accurate.
* **Signature** (`signature`, text, required): Type your full name as an electronic signature.
* **Signature Date** (`signature_date`, date, required): Date of signing.

## Before Publishing
Make clear that submitting this form requests — but does not guarantee — an extension, and that original terms (including any late fees or interest) continue to apply until the payee formally agrees in writing. Route supporting-document uploads through your secure file-handling system and limit access to staff who decide or process these requests; do not collect sensitive bank credentials in form fields. Customize the reason categories and instruction text to match your actual payment terms, grace periods, and hardship policies, and link to the full terms so applicants understand the consequences of a delay. A typed name in this form is a convenience for intake — if your jurisdiction or contract requires a legally binding signature for payment-term changes, obtain a proper executed amendment through counsel rather than relying on this form alone.
