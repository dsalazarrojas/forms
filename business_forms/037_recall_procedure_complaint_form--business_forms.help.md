# Product Recall and Complaint Form - Help Guide
## Purpose
This form collects complaints and recall-related reports from customers about a product that may be defective, incorrect, or subject to a safety notice. It is used by support and quality teams to identify the product, understand the issue, and route the case for inspection, replacement, or refund. The form captures customer contact details, product identity, and the nature and impact of the problem.

## How To Complete This Form
Enter your name and contact information so the team can follow up, then provide the product name and any order or SKU identifiers you have. Select the type of issue, describe what happened in detail including any safety concerns, and indicate the current product condition. Choose the action you are requesting and your preferred return method, and add any additional comments or tracking information.

## Field-by-Field Explanation
* **Customer Name** (`customer_name`, text, required): Full name on the order or account.
* **Customer Email** (`customer_email`, email, required): Best email for case updates.
* **Customer Phone** (`customer_phone`, text, optional): Phone for follow-up if needed.
* **Order ID** (`order_id`, text, optional): Order number from your receipt.
* **Product Name** (`product_name`, text, required): Name of the product involved.
* **Product SKU or ID** (`product_sku`, text, optional): SKU, model, or product ID if available.
* **Date of Purchase** (`date_of_purchase`, date, optional): When you purchased the product.
* **Type of Issue** (`complaint_type`, select_one, required): Recall-Related Concern, Defective or Damaged Product, Incorrect Product Received, Safety Concern, or Other.
* **Description of the Issue** (`issue_description`, note, required): Detailed account of the defect, timing, and safety impact.
* **Current Product Condition** (`product_condition`, text, optional): Present state of the product.
* **Requested Action** (`requested_action`, select_one, optional): Replacement, Refund, Repair or Inspection, or Information Only.
* **Preferred Return Method** (`return_method`, select_one, optional): In-Store Return, Mail Return with Prepaid Label, Pickup by Carrier, or No Return Needed.
* **Tracking Number** (`shipping_tracking_number`, text, optional): Return shipment tracking, if already sent.
* **Additional Comments** (`additional_comments`, note, optional): Other details or references to photos sent separately.

## Before Publishing
This form is an intake record and does not confirm recall eligibility, warranty coverage, or a right to refund — those require separate verification against your recall notices and policy. Do not promise a specific resolution inside the form. Route safety concerns to the appropriate safety and legal contacts, follow your retention and privacy rules for customer and product data, and ensure the return method options match services you actually offer. If you handle photos, direct customers to a secure upload channel rather than collecting images in open text fields.
