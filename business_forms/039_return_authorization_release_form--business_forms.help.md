# Return Authorization and Release Form - Help Guide

## Purpose

This form lets customers request authorization to return a previously purchased product and confirms their understanding of the return terms. It is used by buyers who need to initiate a return and by customer-service teams who need the order, product, and reason details to approve the request and arrange shipping or refund.

## How To Complete This Form

1. Enter your contact information and the order number for the purchase you are returning.
2. Identify the product and select the reason for return, adding detail if needed.
3. Indicate the product's current condition and your preferred return shipping and refund method.
4. Confirm you have read and accept the return policy terms, then submit the form.

## Field-by-Field Explanation

* **Customer Full Name** (`customer_full_name`, text, required): Your name as it appears on the order.
* **Customer Email** (`customer_email`, email, required): The email tied to the order for status updates.
* **Customer Phone** (`customer_phone`, text, optional): A callback number for return questions.
* **Order Number** (`order_number`, text, required): The order or invoice identifier.
* **Original Order Date** (`order_date`, date, optional): When you placed the order.
* **Product Name or SKU** (`product_name`, text, required): The specific item you are returning.
* **Reason for Return** (`return_reason`, select_one, required): Primary reason from the list.
* **Return Details** (`return_reason_detail`, text, optional): Brief elaboration on the reason.
* **Product Condition** (`product_condition`, select_one, required): Current state of the item and packaging.
* **Preferred Return Shipping Method** (`return_shipping_method`, select_one, optional): How you will send the item back.
* **Refund Preference** (`refund_preference`, select_one, optional): How you would like to be refunded.
* **Release Acknowledgment** (`release_acknowledgment`, select_one, required): Confirmation that your details are accurate and you accept the policy terms.

## Tips

* Have your order confirmation handy to copy the exact order number and product SKU.
* Be accurate about product condition — returns may be inspected before a refund is issued.
* Submitting this form requests authorization; wait for approval and a return label or instructions before shipping.

## Before publishing

* Publish your actual return policy alongside this form: eligible time window, condition requirements, restocking fees if any, and non-returnable categories. This form does not itself constitute approval or a refund guarantee.
* State the review timeline: how quickly requests are approved or denied and how refunds are processed.
* Handle personal data securely: customer contact and order information should be accessible only to return-processing staff and retained per your data-retention schedule.
* If you issue prepaid labels, clarify who bears return shipping costs in each scenario.
