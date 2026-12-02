# Customer Order Claim Form - Help Guide

## Purpose
The Customer Order Claim Form lets customers report a problem with an e-commerce order, such as a defective, damaged, missing, or incorrect item. It is filled out by the customer who placed the order, and the store's support team reviews it to decide on a resolution. The form collects your contact details, the order number, the type of issue, and a description of what happened.

## How To Complete This Form

1. Enter your name and the email address you used for the order.
2. Provide the order number from your confirmation email, and the order date if you know it.
3. Choose the issue type and describe the problem in as much detail as you can.
4. Optionally, paste a link to photos or documents that support your claim and tell us your preferred resolution.
5. Review your details and submit the claim.

## Field-by-Field Explanation

* **Full Name** (`full_name`, `text`, required): Your name as it appears on the order.
* **Email Address** (`email`, `email`, required): The email used for the order; claim updates are sent here.
* **Order Number** (`order_number`, `text`, required): The order number from your confirmation email, such as ORD-123456.
* **Order Date** (`order_date`, `date`, optional): When you placed the order, if known.
* **Issue Type** (`issue_type`, `select_one`, required): The category that best describes the problem. Choose one:
	+ Defective Product
	+ Damaged Product
	+ Missing Item
	+ Wrong Item
	+ Not as Described
	+ Other
* **Describe the Issue** (`issue_description`, `text`, required): What happened and what you observed, in your own words.
* **Photo or File Link** (`photo_link`, `text`, optional): A link to photos of the damaged or defective item, or to supporting documents. Never include card or payment information.
* **Preferred Resolution** (`preferred_resolution`, `select_one`, optional): How you would prefer to resolve the claim. Choose one:
	+ Refund
	+ Replacement
	+ Store Credit
	+ No Preference
* **Additional Comments** (`additional_comments`, `text`, optional): Anything else that will help resolve your claim.

## Tips

* Have your order confirmation email handy before you start so you can copy the order number accurately.
* Clear photos of the item and packaging speed up most claims, especially for damage or defects.
* Claims are reviewed by the support team; your preferred resolution is a request, not a guarantee.

## Before publishing

- Set an expectation for how quickly claims are reviewed and add it to your help or FAQ so customers know what to expect after submitting.
- Confirm your refund, replacement, and return policies are written down somewhere and link them from this form; this form does not approve a resolution by itself.
- Do not ask for card numbers, passwords, or other payment details in this form; keep the claim limited to order and issue information.
- Keep submitted claims (including photo links and personal data) only as long as your retention policy requires, and decide who on the team can access them.
