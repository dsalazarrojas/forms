# Responsive Product Order Form - Help Guide

## Purpose
The Responsive Product Order Form lets customers place an order for your products by providing their contact, billing, and shipping information. Store and fulfillment staff use the completed form to verify the order items and total, record how payment was made, and start processing. It collects the customer's name and contact details, the shipping and billing addresses, the items ordered with the total cost, and the payment method. Submit the form once the order and payment details are confirmed so the order can be fulfilled.

## How To Complete This Form
1. Enter your name and a working email or phone number for order updates.
2. Provide the shipping address, the billing address, and your preferred shipping speed.
3. List the items you are ordering with quantity and price, then enter the order total.
4. Choose a payment method and add any payment reference, then enter the order date.
5. Add delivery notes if needed, review your details, and submit.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, text, required): Enter the full name of the person placing the order.
* **Email** (`email`, email, required): Enter an email address for order confirmation and shipping updates.
* **Phone** (`phone`, text, optional): Enter a phone number the delivery team can call if there is a problem with the address or delivery.
* **Company** (`company`, text, optional): Enter your company name if this order is for a business.
* **Shipping Address** (`shipping_address`, text, required): Enter the full address where the order should be delivered, including any apartment, suite, or unit number.
* **Billing Address** (`billing_address`, text, required): Enter the address associated with the payment method, if different from the shipping address.
* **Shipping Method** (`shipping_method`, select_one, required): Select the delivery speed you want for this order (Standard, Expedited, or Overnight).
* **Order Items** (`order_items`, note, required): List each item with its quantity and price, one item per line.
* **Order Total** (`order_total`, number, required): Enter the total amount for the order, including shipping and tax (for example, 89.50 for $89.50).
* **Payment Method** (`payment_method`, select_one, required): Select how you will pay for this order (Credit Card, PayPal, or Stripe).
* **Payment Details** (`payment_details`, text, optional): Add a reference such as the last four digits of the card or a transaction ID. Never enter your full card number.
* **Order Status** (`order_status`, select_one, optional): Leave blank unless you are updating this order in the system.
* **Order Date** (`order_date`, date, required): Enter the date the order was placed.
* **Customer Notes** (`customer_notes`, note, optional): Add delivery instructions or anything else the fulfillment team should know.

## Before publishing
- Never use this form to collect or store full credit card numbers; route card payments through a PCI-compliant processor and record only a reference here.
- Make sure the shipping method options (Standard, Expedited, Overnight) and their costs match what your store actually offers, and update the order total guidance to match.
- Confirm the order status options (Pending, Processing, Completed) reflect how your fulfillment team tracks orders.
- Decide who reviews new orders and how order records are kept for returns, refunds, and accounting before publishing the form.
