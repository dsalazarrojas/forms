# Women's Fashion Order Form - Help Guide

## Purpose

This form captures the details of a women's fashion order placed through your boutique or online shop, including the customer's contact and shipping information, the item, size, and quantity ordered, and the shipping and payment method chosen. It is filled out by the customer or by staff taking the order, and it gives the fulfillment team everything needed to process, pack, and ship the order. The form also records the order, payment, and shipping status so the order can be tracked from placement to delivery.

## How To Complete This Form

1. Enter the customer's full name, email, and shipping address before adding the order details.
2. Describe the item clearly and enter the quantity; add the size and color if the item has options.
3. Select the shipping method, payment method, and current order and payment status.
4. Review the order total and customer notes before submitting.

## Field-by-Field Explanation

* **Customer Full Name** (`customer_full_name`, `text`, required): Enter the full name of the person placing the order.
* **Customer Email** (`customer_email`, `email`, required): Enter a valid email address for order confirmations and updates.
* **Customer Phone** (`customer_phone`, `text`, optional): Enter a phone number in case we need to contact you about delivery.
* **Shipping Address** (`shipping_address`, `text`, required): Enter the full street address, city, state, and postal code where the order should be delivered.
* **Product or Item Ordered** (`product_name`, `text`, required): Enter the name or style number of the fashion item you are ordering.
* **Size** (`size`, `select_one`, optional): Select the size you are ordering, if applicable.
* **Quantity** (`quantity`, `text`, required): Enter the number of items ordered.
* **Color or Variant** (`color_variant`, `text`, optional): Enter the color or variant you want, if the item comes in more than one.
* **Unit Price** (`unit_price`, `text`, optional): Enter the price per item, if known.
* **Order Total** (`order_total`, `text`, optional): Enter the total amount for this order, including tax and shipping.
* **Order Number** (`order_number`, `text`, optional): Enter the order number, if one has been assigned.
* **Order Date** (`order_date`, `date`, required): Select the date the order was placed.
* **Requested Delivery Date** (`requested_delivery_date`, `date`, optional): Select the date you would like the order to arrive, if a specific date is needed.
* **Shipping Method** (`shipping_method`, `select_one`, required): Select the shipping method for this order.
* **Payment Method** (`payment_method`, `select_one`, required): Select how the customer will pay for this order.
* **Payment Status** (`payment_status`, `select_one`, required): Select the current payment status for this order.
* **Order Status** (`order_status`, `select_one`, required): Select the current status of the order.
* **Customer Notes** (`customer_notes`, `text`, optional): Add any notes the customer asked us to include with the order.
* **Staff Comments** (`staff_comments`, `text`, optional): For staff: add internal notes about packing, shipping, or follow-up.

## Tips

1. Double-check the shipping address before submitting, since typos delay delivery.
2. Confirm the payment status matches what actually happened before marking the order paid.
3. Use the staff comments field for anything the customer should not see.

## Before publishing

This form collects customer contact and shipping information, so publish it with your store's privacy policy in place and follow your local rules for handling personal data. The payment-method list should match the options you actually accept, and the shipping-method options should reflect the carriers and delivery speeds you really offer. Because the form includes payment status, do not collect or store full payment card numbers in the text fields; process card payments through your payment provider instead. Confirm the "Order Total" guidance matches your pricing, and make sure tax and shipping are handled the way your store actually charges them.
