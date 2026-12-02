# E-Commerce Complaint Form - Help Guide
## Purpose
This form lets customers report a problem with an online order — such as a damaged item, delivery issue, or billing error — so the support team can investigate and respond. It is used by shoppers who have completed a purchase and need help, and by the retailer team that tracks and resolves complaints. The form collects order details, the nature of the issue, and how the customer would like it resolved.

## How To Complete This Form
1. Enter your full name, email address, and order number so we can locate your purchase.
2. Identify the product or service involved and, if you remember, the purchase date.
3. Choose the complaint type that best fits your situation and describe the issue clearly, including what you expected versus what happened.
4. Select your desired resolution, add any supporting details, and choose how you would prefer to be contacted.

## Field-by-Field Explanation
* **Full Name** (`customer_name`, text, required: true): Your name as it appears on the order.
* **Email Address** (`email`, email, required: true): Where updates about the complaint will be sent.
* **Phone Number** (`phone`, text, required: false): Optional number for follow-up calls.
* **Order Number** (`order_number`, text, required: true): Found in your order confirmation email.
* **Product or Service** (`product_name`, text, required: true): The item your complaint is about.
* **Purchase Date** (`purchase_date`, date, required: false): When the order was placed.
* **Complaint Type** (`complaint_type`, select_one, required: true): Category such as damaged product, wrong item, or billing issue.
* **Description of the Issue** (`complaint_description`, text, required: true): What went wrong and what you expected.
* **Desired Resolution** (`desired_resolution`, select_one, required: false): The outcome you are seeking — replacement, refund, credit, repair, or explanation.
* **Additional Details** (`additional_comments`, text, required: false): Extra context such as reference numbers or relevant dates.
* **Preferred Contact Method** (`preferred_contact_method`, select_one, required: false): Whether you prefer follow-up by email or phone.

## Before Publishing
Set a clear response-time expectation near the form and route submissions to a monitored support inbox — do not imply a resolution will be immediate. Keep complaint records and any uploaded evidence secure and limit internal access to staff who handle support and refunds. Process refunds, replacements, and credits through your actual order system; this form itself does not process payments or guarantee a specific outcome. Include a link to your returns, refunds, and privacy policies and ensure your workflow matches what those policies promise.

## Tips
* Include your order number and a concise factual description — this speeds up investigation.
* If you have photos or tracking numbers, mention them in the additional details field and follow the support team's instructions for sending files.
