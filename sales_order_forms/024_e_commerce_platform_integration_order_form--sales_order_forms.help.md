# E-Commerce Platform Order Entry Form - Help Guide

## Purpose
This form records an order that came in through an e-commerce platform or storefront so the sales team can process it. It is filled out by staff when an order needs to be entered or updated, and captures the order number, customer details, the items purchased, payment method, shipping address, and order status. The completed record is used to fulfill the order and keep the store's order data accurate.

## How To Complete This Form
1. Enter the order number so the record can be matched back to the storefront.
2. Add the customer's name, email, and phone so we can confirm the order and arrange delivery.
3. List the product, per-unit price, and quantity, then confirm the order total matches what was charged.
4. Select the payment method and the current order status.
5. Enter the full shipping address and the order date, then add any internal notes and submit.

## Field-by-Field Explanation

* **Order number** (`text`, required): The order ID from your e-commerce platform or storefront.
* **Customer name** (`text`, required): The name on the order.
* **Customer email** (`email`, required): The email address associated with the order.
* **Customer phone** (`text`, optional): Optional phone number for shipping and delivery updates.
* **Product name** (`text`, required): The item or items purchased in this order.
* **Product price** (`number`, required): Price per unit in your local currency.
* **Quantity** (`number`, required): How many units were purchased.
* **Order total** (`number`, required): The total charged for the order.
* **Payment method** (`select_one`, required): How the customer paid for the order.
* **Order status** (`select_one`, required): The current status of the order.
* **Shipping address** (`text`, required): The street address where the order will be delivered.
* **Shipping city** (`text`, required): The city for the delivery address.
* **Shipping state or province** (`text`, optional): The state or province for the delivery address, if applicable.
* **Shipping ZIP or postal code** (`text`, required): The postal code for the delivery address.
* **Order date** (`date`, required): The date the order was placed.
* **Notes** (`text`, optional): Any internal notes about this order.

## Before publishing
This form handles customer and payment information, so decide who is allowed to see it and whether it is for internal staff only. Do not ask for full card numbers or payment account details in this form, since collecting them creates payment-card security obligations; keep payments on your compliant checkout processor and record only the payment method and the amount. Verify that order totals entered here match what the e-commerce platform recorded, and explain in your privacy notice how customer data from orders is stored and how long it is kept.
