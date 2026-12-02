# Order Form For Equal Exchange - Help Guide

## Purpose
This form lets a customer place an order for fair-trade products, such as coffee, tea, and chocolate. A customer fills it out with their contact and shipping details, selects the products they want, lists the specific items and quantities, and chooses a shipping method so the order can be fulfilled and delivered.

## How To Complete This Form
To fill out this form, follow these steps:

1. Enter your full name, email address, and optionally a phone number.
2. Provide the shipping address, including city, state or province, ZIP or postal code, and country.
3. Select the products you want from the "Products" list in "Select Products".
4. In "Product Details", list the specific items and quantities for each product you selected.
5. Choose a "Shipping Method".
6. Add any order comments or special instructions, then submit.

## Field-by-Field Explanation

* **Full Name** (`customer_name`, `text`, required): The name of the person placing the order.
* **Email Address** (`email_address`, `email`, required): An email address for order confirmation and tracking.
* **Phone Number** (`phone_number`, `text`, optional): An optional phone number so we can reach you about delivery.
* **Shipping Address** (`shipping_address`, `text`, required): The street address where your order should be delivered.
* **City** (`city`, `text`, required): The city for the shipping address.
* **State Or Province** (`state_province`, `text`, required): The state or province for the shipping address.
* **ZIP Or Postal Code** (`zip_postal`, `text`, required): The postal code for the shipping address.
* **Country** (`country`, `text`, optional): The country for the shipping address.
* **Products** (`products`, `select_multiple`, required): Select the products you would like to order.
* **Product Details** (`product_details`, `text`, required): List the specific items and quantities you want for each product selected.
* **Shipping Method** (`shipping_method`, `select_one`, required): Choose how quickly you would like your order shipped.
* **Order Comments** (`order_comments`, `text`, optional): Add any special instructions or notes about your order.

## Before Publishing
Before going live, confirm the product list in "Select Products" matches the items you actually carry and their available options, and check that the "Shipping Method" choices match your real delivery services and rates. Add a privacy note explaining how you use and store customer contact and address data. Ensure the order process clearly shows the total and any shipping cost before the customer submits so the form meets your organization's ordering and payment policies.
