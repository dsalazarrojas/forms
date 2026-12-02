# Vendor Invoice Submission Form - Help Guide

## Purpose
This form lets external vendors submit an invoice for payment and tracking. It is used by vendors, suppliers, and contractors who have delivered goods or services and need to be paid against a purchase order or contract. The form captures vendor contact details, invoice identification, amounts, and a description so accounts payable can verify, approve, and process payment efficiently.

## How To Complete This Form
1. Enter the vendor contact name, company name, and address, plus an email and optional phone for payment updates.
2. Provide the invoice number, purchase order reference if you have one, invoice date, total amount, and currency.
3. Describe the goods or services delivered and add any additional notes about payment terms, then submit. Accounts payable will confirm receipt and approval status at the email you provided.

## Field-by-Field Explanation
* **Vendor Contact Name** (`vendor_name`, text, required): Person responsible for this submission who can answer questions about the invoice.
* **Vendor Company Name** (`vendor_company_name`, text, required): Business name matching the invoice header and PO vendor record.
* **Vendor Address** (`vendor_address`, text, optional): Remittance address for check or payment correspondence.
* **Vendor Email Address** (`email`, email, required): Where payment confirmations and follow-up questions will be sent.
* **Vendor Phone Number** (`phone_number`, text, optional): For urgent clarification about the invoice.
* **Invoice Number** (`invoice_number`, text, required): Must be unique per vendor — verify you have not already submitted this number.
* **Purchase Order Number** (`purchase_order_number`, text, optional): Links this invoice to an approved PO when applicable.
* **Invoice Date** (`invoice_date`, date, required): Date printed on the invoice.
* **Invoice Total** (`invoice_total`, number, required): Full amount due. Enter numbers only.
* **Currency** (`currency`, select_one, required): Denomination for the total above.
* **Description of Goods or Services** (`description_of_goods`, text, required): What was delivered, so the approver can match it to receipt or completion.
* **Additional Notes** (`notes`, text, optional): Discount terms or payment instructions. Never include full bank account or routing numbers in this field.

## Before Publishing
Do not use this form to collect sensitive banking credentials — keep bank account and routing numbers out of form submissions and collect them only through your established vendor-master process with access controls and encryption, if needed at all. Limit access to submitted invoices to accounts payable and approvers, validate each invoice number for duplicates, and reconcile totals against the PO and receiving record before approving payment. State your payment terms, approval timeline, and how vendors will be notified of approval, rejection, or need for correction so expectations are clear. Retain completed submissions according to your accounting record-retention policy and ensure the form is served over HTTPS with appropriate data-privacy disclosures.
