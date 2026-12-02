# Product Order Form - Help Guide

## Purpose
This form lets customers place a product order online. It collects everything needed to fulfill and ship an order: the customer's contact details, shipping address, the product and quantity requested, and a preferred payment method. The layout is full-width and responsive, so it works on phones, tablets, and desktop screens.

## How To Complete This Form
1. Enter your name and email address so we can confirm the order.
2. Provide the address where the order should be shipped.
3. Tell us which product you want, the quantity, and any size or color variant.
4. Choose a shipping method and, if you want, a preferred delivery date.
5. Select how you plan to pay. Payment is completed separately and securely — never type a card number into this form.
6. Add delivery notes if needed, then confirm you agree to the terms and conditions before submitting.

## Field-by-Field Explanation

* **Full Name** (`form_full_name`, `text`, required): The name of the person placing the order, used on the label and confirmation.
* **Email Address** (`form_email`, `email`, required): We send the order confirmation and tracking details to this address.
* **Phone Number** (`form_phone`, `text`, optional): A number in case we need to reach you about delivery.
* **Shipping Address** (`form_shipping_address`, `text`, required): Your street address for delivery.
* **City** (`form_city`, `text`, required): The city for the shipping address.
* **State or Province** (`form_state`, `text`, optional): State or province, where your country uses one.
* **Postal or ZIP Code** (`form_zip`, `text`, optional): The postal or ZIP code for the shipping address.
* **Country** (`form_country`, `select_one`, required): The country the order will be shipped to.
* **Product Name** (`form_product_name`, `text`, required): The name of the product you are ordering.
* **Product SKU or Code** (`form_product_sku`, `text`, optional): The item code, if there is one, to avoid product mix-ups.
* **Product Variant** (`form_product_variant`, `text`, optional): Size, color, or other option you want.
* **Quantity** (`form_quantity`, `number`, required): How many units you want to order.
* **Shipping Method** (`form_shipping_method`, `select_one`, optional): Standard, Express, or Next Day delivery.
* **Preferred Delivery Date** (`form_delivery_date`, `date`, optional): A requested arrival date; actual delivery depends on the shipping method and stock.
* **Payment Method** (`form_payment_method`, `select_one`, required): How you plan to pay. This selects a method only; payment happens separately.
* **Order Notes** (`form_notes`, `text`, optional): Delivery instructions or anything else we should know.
* **I Agree to the Terms and Conditions** (`form_agree_terms`, `select_one`, required): Confirms you have read and agree to the terms, including the returns policy. A "No" answer cannot be submitted as a valid order.

## Before Publishing
- Never ask customers to type credit or debit card numbers into this form. Collect payment through a separate, PCI-compliant processor, and use this form only for order details and a preferred payment method.
- Make sure your published terms and conditions and returns policy are linked from this form, since the agreement field commits customers to them.
- Decide how orders are confirmed (automatic confirmation email or manual review) and set expectations for shipping timelines on the storefront so customers are not surprised.
- Treat delivery dates as estimates, not guarantees, and say so — they depend on shipping method and stock availability.
- Protect the contact and address data this form collects: store order records only as long as your retention policy requires and limit who can access them.
- Verify the field set (especially country and shipping method options) matches the markets you actually ship to before going live.
