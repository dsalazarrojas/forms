# Return Authorization Form - Help Guide

## Purpose

This form collects and tracks product return requests from customers. It is used by customers to initiate a return and by staff to review, authorize, and document what happens next. The form captures who is returning what, why, and the decision and instructions that follow — keeping a clear record for both the customer and the business.

## How To Complete This Form

1. Enter your contact information and the original order number so staff can locate the purchase.
2. Describe the item being returned and select the reason that best fits; add details if the item is damaged or incorrect.
3. Submit the form and wait for a decision. If the request is approved, an authorized staff member will fill in the authorization date, approver name, status, and return instructions.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, text, required): Person requesting the return.
* **Customer Email** (`customer_email`, email, required): Where to send return instructions.
* **Customer Phone** (`customer_phone`, text, optional): Alternate contact number.
* **Customer Address** (`customer_address`, text, optional): Shipping or billing address if the return requires it.
* **Order Number** (`order_number`, text, required): Original order or invoice identifier.
* **Item Being Returned** (`item_description`, text, required): Product name and quantity.
* **Reason for Return** (`return_reason`, select_one, required): Primary reason for the return.
* **Return Details** (`return_details`, text, optional): Extra context about the issue or item condition.
* **Authorization Date** (`authorization_date`, date, optional): When staff reviewed the request — filled in by staff.
* **Authorized By** (`authorized_by`, text, optional): Staff member who approved or denied the request.
* **Authorization Status** (`approval_status`, select_one, optional): Approved, Pending Review, or Denied.
* **Return Instructions** (`return_instructions`, text, optional): Where and how to ship the item if approved.
* **Customer Signature** (`customer_signature`, text, optional): Typed name acknowledging the return terms.
* **Additional Comments** (`comments`, text, optional): Any other relevant information.

## Before Publishing

* This form documents a return request — it does not by itself guarantee a refund, exchange, or return eligibility. Publish your actual return window, restocking fees, and condition requirements separately and link to them from the form.
* A typed name in the signature field is an acknowledgment, not a legally binding electronic signature. If you need enforceable e-signatures, use a dedicated e-signature service.
* Keep customer contact and order information access-controlled and retain return records per your business and consumer-protection obligations. Do not collect sensitive data you do not need, such as payment card numbers or government IDs, in this form.
* Route approvals to staff with real authority to authorize returns, and make clear to customers that "Pending Review" means no action should be taken until instructions are sent.
