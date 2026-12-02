# Dan Beard Scout Shop Order Retrieval Request - Help Guide

## Purpose

This form is for customers of the Dan Beard Scout Shop who need to retrieve or check on an existing order. It is used by scouts, parents, unit leaders, and other buyers to request order status updates, shipment tracking, or corrections to a prior purchase. The shop staff use it to locate the order in their system and respond with retrieval details or next steps.

## How To Complete This Form

1. Enter your full name and order number exactly as they appear on your receipt or confirmation email.
2. Provide at least one reliable contact method — phone and email are both required so staff can confirm retrieval options.
3. Indicate whether you have your confirmation available and select what kind of help you need (status check, tracking, changes, etc.).
4. Add the approximate order date, a preferred callback time, and any additional details that will help staff find your order quickly, then submit.

## Field-by-Field Explanation

* **Customer Full Name** (`customer_name`, text, required): Your name as printed on the order or payment receipt.
* **Primary Phone Number** (`contact_number`, text, required): The main number where the shop can reach you about this order.
* **Order Number or ID** (`order_id`, text, required): The identifier from your confirmation email or printed receipt. Enter it exactly, including any dashes.
* **Do You Have Your Order Confirmation Available?** (`has_confirmation`, select_one, required): Choose Yes if you have the receipt or confirmation email handy, No if you need help locating it.
* **What Assistance Do You Need?** (`assistance_needed`, select_multiple, required): Check every reason for your request, such as tracking a shipment or asking about a refund.
* **Original Order Date** (`order_date`, date, optional): When you placed the order, if you remember it. This helps staff narrow the search.
* **Preferred Contact Time** (`preferred_contact_time`, time, optional): The time window when you are most available for a callback.
* **Additional Order Details** (`order_details`, note, optional): Any extra context — items ordered, quantities, or changes you want — so staff can prepare before calling back.
* **Email Address** (`email_field`, email, required): The email tied to the purchase; the shop will send status updates here.
* **Alternate Phone Number** (`alternate_phone`, text, optional): A backup number if your primary phone is not available.

## Before Publishing

This form handles personal order information and contact details for a youth-serving retail shop. Before publishing, add your shop's actual privacy notice for how phone and email are stored and how long order lookup data is retained. Do not claim the form provides guaranteed retrieval for orders placed outside the Dan Beard Council shop system — it only initiates a lookup request that staff must fulfill manually. If you accept payment-related requests, link to your posted refund and exchange policy and avoid collecting full card numbers in the free-text details field.
