# Interactive Display Screen Sales Order Form - Help Guide

## Purpose

This form is used by a sales team to capture and track orders for interactive display screens, touchscreen displays, smart boards, and video wall panels. It is filled out at the point an order is placed, and again any time the order status or delivery stage changes. It collects the customer's contact details, the screen model and quantity ordered, the payment method, the delivery address, and the order status so the team can confirm and ship the order.

## How To Complete This Form

To complete this form, follow these steps:
1. Gather the customer's contact details and confirm the screen model and quantity before entering them.
2. Set the order date, order status, and payment method to match what was agreed in the sales process.
3. Enter the delivery address only when the destination is known and confirmed with the customer.
4. Check the acceptance box only after the customer has agreed to the delivery and payment terms, then save the form.
Update the order status each time the order reaches a new stage so the record stays current.

## Field-by-Field Explanation

* **Customer or business name** (customer_information, text, required): The customer placing the order; use the full business name when available.
* **Customer email** (customer_email, email, required): A work email for the quote, invoice, and order confirmation.
* **Which interactive display screen is being ordered?** (screen_model, select_one, required): Choose the product family that matches the specification agreed with the customer.
* **Number of units in this order** (screen_quantity, number, required): How many units of the selected model are being ordered.
* **Order date** (order_date, date, required): The date the order was placed.
* **Order status** (order_status, select_one, required): New, In Progress, Delivered, or Cancelled; update the stage as the order moves along.
* **Payment method** (payment_method, select_one, required): The agreed payment method, such as Credit Card, PayPal, or Bank Transfer.
* **Delivery address** (delivery_address, text, optional): Where the screens should be delivered, including street, city, and zip code.
* **Customer accepts the delivery and payment terms** (customer_acceptance, checkbox, required): The customer's written acceptance of the order, delivery, and payment terms.
* **Delivery notes** (delivery_notes, text, optional): Loading dock access, delivery windows, or handling instructions for the screen shipments.
* **Customer notes or special requests** (customer_notes, text, optional): Mounting preferences, installation expectations, or extras outside the standard product.

## Before publishing

- Review the screen model options and add the exact product names or SKU families you actually sell, so the sales team does not have to write free text for every order.
- This form records the terms agreed for an order; it is not itself a legally binding sales contract or a receipt of payment. Have the acceptable terms reviewed by the sales policy or legal team based on your company's pricing and return conditions before treating it as a booking document.
- The payment options shown are for reference only and do not process payments. Do not request or confirm a payment, refund, or card details through this form.
- Decide who may change the order status and customer acceptance so that records cannot be edited after delivery without approval.
- If you display this form publicly, do not include the order status and customer notes fields in the public version, as those are for the internal sales team.