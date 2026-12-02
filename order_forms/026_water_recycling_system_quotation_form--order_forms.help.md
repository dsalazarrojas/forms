# Water Recycling System Quotation Form - Help Guide

## Purpose

Sales and quoting staff use this form to prepare a quotation for a water recycling system. It collects the supplier details, the customer's site address and contact information, and the core quotation facts — issue date, due date, expected delivery date, total amount, and status. The form also gives space for notes, payment and delivery terms, and a list of attachments so the finished quotation can be sent to the customer with everything they need to review.

## How To Complete This Form

1. Enter the supplier's name and address, and optionally their phone, email, and any comments from the supplier.
2. Enter the customer's address, phone, and email, plus a contact person name if there is one.
3. Set the quotation date, and optionally the time, the due date for the customer's response, and the expected delivery date.
4. Enter the total quotation amount and select the quotation status.
5. Add quotation details, notes, payment and delivery terms, and list any attachments.
6. Review everything, then submit the quotation.

## Field-by-Field Explanation

### 1. Supplier Details
*   **Supplier Name** (`supplier_name`, text, required): The name of the supplier providing the system.
*   **Supplier Address** (`supplier_address`, text, required): The supplier's full business address.
*   **Supplier Phone** (`supplier_phone`, text, optional): The supplier's phone number.
*   **Supplier Email** (`supplier_email`, email, optional): The supplier's email for quotation correspondence.
*   **Supplier Comments** (`supplier_comments`, text, optional): Comments from the supplier to accompany the quotation.

### 2. Customer Details
*   **Customer Address** (`customer_address`, text, required): The customer's delivery or site address.
*   **Customer Phone** (`customer_phone`, text, required): The customer's phone number.
*   **Customer Email** (`customer_email`, email, required): The customer's email, where the quotation will be sent.
*   **Customer Contact Person** (`customer_contact`, text, optional): The contact person's name if it differs from the account holder.

### 3. Quotation Details
*   **Quotation Date** (`quotation_date`, date, required): The date the quotation is issued.
*   **Quotation Time** (`quotation_time`, time, optional): The time the quotation is issued, if recorded.
*   **Quotation Due Date** (`quotation_due_date`, date, optional): The date by which the customer should respond.
*   **Quotation Delivery Date** (`quotation_delivery_date`, date, optional): The expected delivery date for the system or materials.
*   **Quotation Amount** (`quotation_amount`, number, required): The total amount quoted.
*   **Quotation Status** (`quotation_status`, select_one, optional): The current status — Active, Inactive, or Cancelled.
*   **Quotation Details** (`quotation_details`, text, optional): The system configuration or scope of work covered by the quotation.
*   **Quotation Notes** (`quotation_notes`, note, optional): Additional notes for the customer.
*   **Quotation Terms** (`quotation_terms`, note, optional): Payment and delivery terms that apply.
*   **Quotation Attachments** (`quotation_attachments`, text, optional): A list of documents attached to the quotation.

## Before Publishing

This form produces a quotation, not a binding contract — confirm that the finished document clearly states that the quotation is an offer that becomes binding only when both parties sign a purchase agreement, and that pricing and terms are subject to final approval. Review the Quotation Status options (Active, Inactive, Cancelled) and replace them with statuses that match your sales workflow if needed, for example Pending, Accepted, or Declined. Decide which fields must be mandatory in your process: Supplier Name, Supplier Address, Customer Address, Customer Phone, Customer Email, Quotation Date, and Quotation Amount are required here, but you may want to require the due date or delivery date as well. Because the form stores customer contact details and addresses, check how that data is stored and retained and make sure your privacy notice explains the purpose.
