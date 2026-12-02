# Material Return Form

## Purpose

This form records a customer request to return materials tracked as assets or inventory. It is used by customers and the asset-tracking or warehouse team to document who is returning what, the quantity and condition, the reason for return, and the request date so the return can be inspected, credited, or restocked correctly.

## How to Complete This Form

1. Enter your name, contact email, and the original order or asset reference if you have it.
2. Describe the item, quantity, reason for return, and current condition.
3. Confirm the return request date and add any notes about packaging or pickup before submitting.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, text, required): Full name of the person requesting the return.
* **Customer Email** (`customer_email`, email, required): Where confirmation and next steps will be sent.
* **Order or Reference Number** (`order_reference`, text, optional): Invoice, order, or asset tag to match the return to the original issue.
* **Item Description** (`item_description`, text, required): What material is being returned, with model or lot details if applicable.
* **Quantity Being Returned** (`item_quantity`, number, required): Number of units in this return.
* **Reason for Return** (`reason_for_return`, select one, required): Primary reason for the return.
* **Current Condition of Material** (`item_condition`, select one, required): Condition as it will be received back.
* **Return Request Date** (`return_date`, date, required): Date you are submitting this request.
* **Additional Notes** (`additional_notes`, text, optional): Packaging, handling instructions, or pickup availability.

## Tips

* Include the order reference when possible so the warehouse can verify eligibility quickly.
* If the material is damaged, note how the damage occurred in Additional Notes and keep original packaging for inspection.

## Before Publishing

* This form initiates a return request; it does not promise a refund, credit, or replacement. Connect it to your actual return-authorization, inspection, and disposition workflow and make eligibility windows (e.g., return period, restocking fees) visible near the form.
* Do not present submission as an accepted return until someone on the team has reviewed the reason and condition. Route submissions to a monitored queue and confirm handling for hazardous or high-value materials per your safety policies.
* Store contact and order data securely and apply your retention policy; request only the identifiers needed to process the return.
