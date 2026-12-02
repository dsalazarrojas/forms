# Product Return and Refund Request - Help Guide

## Purpose

Use this form to request a return and refund for a product purchased from the company. It is for customers who received a defective, incorrect, or unsatisfactory item and need to initiate the return workflow. The form collects order, product, and payment details so the support team can authorize and process the refund without extra back-and-forth.

## How To Complete This Form

1. Enter your name, order number, order date, and the email associated with the purchase.
2. Describe the product (name, SKU, price) and select the reason for return.
3. Enter the requested refund amount and select the original payment and shipping methods.
4. Fill in shipping and billing addresses, postal code, and any current status fields if the return is already underway.
5. Add details in the return notes and choose how you want to receive updates on the request.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, text, required): Full name on the original order.
* **Order Date** (`order_date`, date, required): Date the order was placed.
* **Order Number** (`order_number`, text, required): Order confirmation number from your receipt or account.
* **Reason for Return** (`reason_for_return`, select_one, required): Primary reason — Defective or Damaged, Wrong Item Shipped, Does Not Match Description, Changed Mind, Size/Fit Issue, or Other.
* **Requested Return Date** (`return_date`, date, optional): When you would like the return processed or picked up.
* **Return Details** (`return_note`, note, optional): Condition of the item and any relevant context.
* **Additional Customer Comments** (`customer_note`, note, optional): Any other information for the support team.
* **Customer Email** (`customer_email`, email, required): Email for status updates on this return.
* **Customer Phone** (`customer_phone`, text, optional): Phone for logistics contact.
* **Shipping Address** (`customer_shipping_address`, text, required): Address the order was shipped to.
* **Billing Address** (`customer_billing_address`, text, optional): Billing address if different from shipping address.
* **Postal / ZIP Code** (`customer_zip`, text, required): Postal code for the return.
* **Product Description** (`product_description`, text, required): Product name, color, size, or variant.
* **Product SKU or ID** (`product_id`, text, required): SKU, barcode, or item ID from the invoice.
* **Original Product Price** (`product_price`, number, required): Unit price paid as shown on the invoice.
* **Requested Refund Amount** (`refund_amount`, number, required): Amount you are requesting back.
* **Original Payment Method** (`payment_method`, select_one, required): How the purchase was paid — Credit Card, Debit Card, PayPal, Bank Transfer, Cash on Delivery, or Store Credit.
* **Original Shipping Method** (`shipping_method`, select_one, required): How the order was shipped — Standard, Express, In-Store Pickup, Courier, or Freight.
* **Current Shipping Status** (`shipping_status`, select_one, optional): Current delivery status of the item.
* **Current Order Status** (`order_status`, select_one, optional): Current status in your account.
* **Return Status** (`return_status`, select_one, optional): Status of this return if already initiated.
* **Preferred Order Update** (`order_status_update`, select_one, optional): Desired outcome — Refund Only, Replace with Same Item, Replace with Different Item, or Store Credit.
* **Preferred Notification Method** (`customer_status_update`, select_one, optional): How you want updates — Email, SMS, Phone Call, or No Updates Needed.
* **Return Reference ID** (`product_return_id`, text, optional): Return authorization number if already issued.
* **Submitted By** (`submitted_by`, text, required): Name of the person completing the form.

## Before Publishing

Confirm the return window, restocking fees, and refund timeline that apply to your store and surface them next to the refund-amount field or as linked policy text. If you require photo evidence for damaged goods, add a file-upload field. Do not promise a specific refund date or guarantee approval — state that submissions are reviewed against your published return policy and that refunds are issued to the original payment method where required by policy.

## Tips

* Have your invoice or order confirmation open while filling out product and price fields to avoid mismatches.
* Use the return details field to note defects or discrepancies specifically — "arrived with cracked screen" is more actionable than "not satisfied."
