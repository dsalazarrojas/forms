# Retro Sports Shirts Order Form - Help Guide

## Purpose
This form takes orders for retro sports shirt designs, capturing buyer contact, shipping, design choice, size, quantity, and payment preference. It is used by customers ordering shirts and by the shop team picking, packing, and charging orders.

## How To Complete This Form
1. Enter your full name, email, and shipping address.
2. Select the retro design and your size from the size chart.
3. Enter quantity and choose a payment method.
4. Add any gift or delivery notes, then confirm details before submitting.

## Field-by-Field Explanation
* **Customer Full Name** (`customer_name`, text, required): Name on the order.
* **Email Address** (`customer_email`, email, required): For confirmation and tracking updates.
* **Phone Number** (`phone`, text, optional): For delivery questions if needed.
* **Shipping Address** (`shipping_address`, text, required): Complete delivery address.
* **Shirt Design** (`shirt_design`, select_one, required): Vintage design you want.
* **Shirt Size** (`shirt_size`, select_one, required): Use the published measurements.
* **Quantity** (`quantity`, number, required): Number of shirts in this design and size.
* **Payment Method** (`payment_method`, select_one, required): Select one method; you will be directed to payment processing.
* **Order Notes** (`order_notes`, text, optional): Gift or delivery instructions.

## Before publishing
Link design names and availability to your real inventory and ensure size charts are accurate. The form collects payment preference but does not itself process a charge — wire it to your payment gateway. Confirm shipping rates, taxes, and return policy are current for each destination before going live.

## Tips
* Order a size up if you are between sizes on vintage cuts.
* Place separate line items as separate submissions if you want multiple designs or sizes.
