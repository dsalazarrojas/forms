# Invoice Processing Authorization and Consent Form - Help Guide

## Purpose

This form authorizes a designated person or company to process invoices on behalf of your business. It is used by business owners, finance managers, or authorized signatories who need to delegate invoice handling — submission, approval, or payment — to an internal employee or external provider. The form records who is authorized, the scope and limits of that authorization, and the client's explicit consent.

## How To Complete This Form

1. Enter your business name and the name of the authorized contact signing the form.
2. Provide the full details of the invoice processor you are authorizing, including address and contact information.
3. Specify the processing frequency, amount limit, and the exact scope of what the processor may do.
4. Set the effective date and, if applicable, an end date for the authorization.
5. Confirm your consent, type your full name as a signature, and date the form.

## Field-by-Field Explanation

* **Client Business or Organization Name** (`client_business_name`, text, required): The legal business name granting the authorization.
* **Client Contact Name** (`client_contact_name`, text, required): The person signing on behalf of the client.
* **Authorized Invoice Processor Name** (`authorized_processor_name`, text, required): The person or company being authorized.
* **Authorized Processor Address** (`authorized_processor_address`, text, required): Their business address.
* **Authorized Processor Phone** (`authorized_processor_phone`, text, optional): Phone number for the processor.
* **Authorized Processor Email** (`authorized_processor_email`, email, required): Email for correspondence about invoices.
* **Invoice Processing Frequency** (`invoice_frequency`, select_one, required): How often invoices will be handled.
* **Maximum Invoice Amount Authorized** (`invoice_amount_limit`, number, optional): Per-invoice dollar cap, if you want one.
* **Scope of Authorization** (`authorization_scope`, text, required): What actions are authorized — e.g., submit to AP, approve for payment, pay directly.
* **Authorization Effective Date** (`authorization_effective_date`, date, required): When the authorization begins.
* **Authorization End Date** (`authorization_end_date`, date, optional): When it expires; leave blank for ongoing.
* **Consent Acknowledgment** (`consent_acknowledgment`, select_one, required): Your explicit authorization decision.
* **Authorized Signature** (`signature_name`, text, required): Type your full legal name.
* **Signature Date** (`signature_date`, date, required): Date of signing.

## Tips

* Be precise about scope: "authorized to submit and track invoices up to $5,000" is clearer than a blanket authorization.
* Set an end date for temporary delegation and issue a new form to renew or revoke.

## Before publishing

* This is an internal authorization record, not a payment guarantee or legal certification of invoice validity. Do not imply that signing guarantees payment.
* Store this form securely — it contains business contact information and signing authority. Limit access to finance and management.
* Describe your revocation process: how the client can withdraw authorization and how quickly processing stops after revocation.
* If the processor is an external vendor, ensure your vendor agreement and data-handling terms are consistent with what this form authorizes.
* A typed name is a convenience signature; if your policy or jurisdiction requires a qualified electronic signature for financial authorizations, use your approved signing workflow instead.
