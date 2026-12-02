# Craft Kit Pre-Order Form - Help Guide

## Purpose
This form lets customers reserve a craft kit before it goes on sale. It is for anyone who wants to guarantee a kit ahead of the release date. The form collects your name, email, phone, the quantity you want, the payment amount and method, and your shipping address so we can confirm the pre-order and deliver the kit when it ships.

## How To Complete This Form

To complete this form, follow these steps:

1. Enter your name, email, and (optional) phone number.
2. Enter the number of craft kits you wish to pre-order and the total amount you will pay.
3. Select the currency and your preferred payment method.
4. Enter the full shipping address for delivery, including city, state, ZIP, and country.
5. Add any delivery notes, then review and submit your pre-order.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, `text`, required: true): Enter your full name for the pre-order.
* **Customer Email** (`customer_email`, `email`, required: true): We will send order updates and your invoice to this address.
* **Phone** (`phone`, `text`, required: false): Optional. Provide a phone number in case we need to contact you about your order.
* **Quantity** (`quantity`, `number`, required: true): Enter how many craft kits you would like to pre-order.
* **Pre-Order Amount** (`payment_amount`, `number`, required: true): Enter the total amount you will pay for your pre-order, in the currency selected.
* **Currency** (`currency`, `select_one`, required: true): Select the currency for the payment amount:
	+ USD
	+ EUR
	+ JPY
* **Payment Method** (`payment_method`, `select_one`, required: true): Choose how you will pay for your pre-order:
	+ Credit Card
	+ PayPal
	+ Bank Transfer
	+ Other
* **Shipping Address** (`shipping_address`, `text`, required: true): Enter your street address for delivery.
* **Shipping City** (`shipping_city`, `text`, required: true): Enter the city for the shipping address.
* **Shipping State** (`shipping_state`, `text`, required: true): Enter the state or region for the shipping address.
* **Shipping Zip** (`shipping_zip`, `text`, required: true): Enter your postal or ZIP code.
* **Shipping Country** (`shipping_country`, `text`, required: true): Enter the country for the shipping address.
* **Shipping Note** (`shipping_note`, `text`, required: false): Optional. Add delivery instructions or notes.

## Tips
- Review your information for accuracy before submitting — the shipping address is used exactly as entered.
- If you have any issues or questions, contact us before completing your order.
- We will email you updates on the status of your pre-order at the address you provide.

## Before Publishing

Before you publish this form, review the following:

* **Payment handling**: This form records the payment method and amount but is not a payment gateway itself. Confirm that Credit Card payments are collected on a PCI-compliant page and that PayPal and Bank Transfer instructions are sent to the customer after submission.
* **Charge timing**: Pre-orders may be charged at submission or on the release date. State your policy on the form or in the confirmation email so customers know when their card will be charged, and add the refund or cancellation policy for pre-orders.
* **Currency consistency**: The amount entered in **Pre-Order Amount** is tied to the **Currency** field. Decide in advance how you will handle a customer who picks a currency you do not actually process.
* **Address format**: Shipping details are free-text fields. If you ship internationally, confirm that the country and ZIP fields will be accepted by your shipping provider, and note any regions you cannot deliver to.
