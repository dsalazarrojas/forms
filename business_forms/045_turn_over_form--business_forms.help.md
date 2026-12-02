# Product Return Handover Form - Help Guide

## Purpose
This form initiates a product return and handover from the customer to the support team. It is used by customers who need to send an item back and by staff who triage those requests. The form captures what is being returned, why, its current condition, and how to reach the customer so the return can be verified against purchase records and completed efficiently.

## How To Complete This Form
1. Enter the product name or SKU exactly as shown on your order or packing slip.
2. Describe the reason for the return in your own words.
3. Select the current condition of the item and add your full name, email, and optional phone number before submitting.

## Field-by-Field Explanation
* **Product to Return** (`product_return_request`, text, required): Name or SKU of the item you wish to return. Include order number in the reason field if you have it.
* **Reason for Return** (`reason_for_return`, text, required): Explanation such as wrong size, defective on arrival, or changed mind. Be specific so review is faster.
* **Product Condition** (`product_condition`, select_one, required): Current state of the item. Choose Damaged in shipping if the carrier caused the issue.
* **Customer Full Name** (`customer_name`, text, required): Name as it appears on the original order.
* **Customer Email** (`customer_email`, email, required): Address for return authorization and refund updates.
* **Customer Phone** (`customer_phone`, text, optional): Number to reach you if details need clarification.

## Before Publishing
This form starts a return request; it does not automatically approve a refund, exchange, or warranty claim. Confirm that the conditions, time windows, and instructions you provide match your actual return policy and that any decision will be made after inspection or verification. Avoid language promising refunds or replacements until your team has reviewed eligibility. Store customer contact details securely and for no longer than your policy requires, and ensure email and phone are used only for return-related communication unless consent is given.

## Tips
* Attach or mention photos of defects in the reason field if your process allows it.
* Double-check the email address, since return labels and updates are sent there.
* Keep the original packaging when possible, as some return conditions depend on it.
