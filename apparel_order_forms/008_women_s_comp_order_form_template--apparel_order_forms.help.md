# Women S Comp Apparel Order Form - Help Guide

## Purpose
This form processes apparel orders for the women's competition line, collecting buyer contact, division, item and size details, and payment information. It is used by competitors placing orders and by the shop team fulfilling and shipping them.

## How To Complete This Form
1. Enter your full name, email, and shipping address.
2. Select your competition division so inventory can be allocated correctly.
3. List each apparel item with size and quantity.
4. Enter the order total and select your payment method.
5. Add any sizing or delivery notes, then review before submitting.

## Field-by-Field Explanation
* **Customer Full Name** (`customer_full_name`, text, required): Name on the order and shipping label.
* **Email Address** (`customer_email`, email, required): For confirmation and tracking.
* **Shipping Address** (`shipping_address`, text, required): Complete delivery address.
* **Competition Division** (`competition_division`, select_one, required): Your registered division.
* **Apparel Items Ordered** (`apparel_items`, text, required): Item names, sizes, and quantities.
* **Order Total Amount** (`total_amount`, number, required): Total due in your store currency.
* **Payment Method** (`payment_method`, select_one, required): How you will pay.
* **Order Notes** (`order_notes`, text, optional): Special requests or exchange preferences.

## Before publishing
Connect this form to your real inventory, pricing, and payment processing — the number field collects an amount but does not charge a card by itself. Confirm shipping costs, return windows, and size charts are current, and ensure tax or duty handling matches your region. Update division names to match your event if different.

## Tips
* Double-check sizes against the published size chart before submitting.
* Include quantities explicitly to avoid fulfillment delays.
