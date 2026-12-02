# Monthly Order Submission Form - Help Guide
## Purpose
This form is used to submit a monthly sales order to a supplier or fulfillment team. It captures the customer's contact and delivery details, the items being ordered with quantity and price, and the payment method and terms. The completed form lets the fulfillment team process the order, arrange delivery, and bill the customer correctly.

## How To Complete This Form
1. Enter the customer's name, email address, and contact details.
2. Specify the item name, quantity, and unit price for the order.
3. Choose the delivery date and time, and provide a delivery address if it differs from the customer address.
4. Select the payment method and terms, add any special requests, then confirm the order before submitting.

## Field-by-Field Explanation
* **Customer Name** (`customer_name`, text, required): Enter the full name of the customer placing the order.
* **Customer Email** (`customer_email`, email, required): Enter the customer's email address for order confirmation.
* **Customer Phone** (`customer_phone`, text, optional): Enter the customer's phone number for order follow-up.
* **Customer Address** (`customer_address`, text, optional): Enter the customer's street address, city, and ZIP code.
* **Item Name** (`order_item_name`, text, required): Enter the name of the item being ordered.
* **Item Quantity** (`order_item_quantity`, number, required): Enter how many units are being ordered.
* **Item Unit Price** (`order_item_price`, number, required): Enter the price per unit.
* **Order Comments** (`order_comments`, text, optional): Add any notes about the order, such as item variations or product details.
* **Delivery Date** (`delivery_date`, date, required): Select the preferred delivery date.
* **Delivery Time** (`delivery_time`, time, optional): Select the preferred delivery time, if required.
* **Delivery Address** (`delivery_address`, text, optional): Enter the address where the order should be delivered, if different from the customer address.
* **Payment Method** (`payment_method`, select one, required): Select how the customer will pay for this order.
* **Payment Terms** (`payment_terms`, select one, required): Select the payment terms that apply to this order - due on delivery, net 15, net 30, or net 60.
* **Special Requests** (`special_requests`, text, optional): Note any special handling, packaging, or delivery instructions.
* **Order Approval** (`order_approval`, select one, required): Confirm the order details are accurate and approved for submission.

## Before publishing
This form records commercial order details and payment information, so store responses in a system that limits access to the sales and fulfillment teams. Do not collect full card numbers in the free-text fields - ask for the payment method here and collect card details through your secure payment processor instead. Make the payment terms you offer match what you actually invoice, and confirm whether the order approval needs to come from the customer or an internal reviewer before the order is processed.

## Tips
* Double-check quantities and unit prices - the delivery and billing depend on them.
* Provide a delivery address if it differs from the customer address to avoid shipping errors.
* Submit the order approval only after reviewing the item, delivery, and payment details.
