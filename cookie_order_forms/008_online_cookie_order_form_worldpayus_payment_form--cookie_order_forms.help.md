# Online Cookie Order Form With WorldPayUS Payment - Help Guide
## Purpose
This form lets customers place a cookie order online and choose how they will pay, including card payment through WorldPayUS. It is used by a bakery or home baker to collect the customer's contact details, cookie selection, quantity, and pickup date and time. The form also records the customer's preferred payment method and the total order amount so the order can be confirmed and invoiced.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your name, email address, and phone number in the customer information section.
2. In the cookie selection section, choose every cookie type you are ordering and enter the total number of dozens.
3. Pick the date and time you will collect your order, and add any special instructions.
4. In the payment section, select how you will pay and enter the total order amount in US dollars.
5. Review your answers and submit the form.

## Field-by-Field Explanation

* **Full Name** (`customer_name`, text, required): Enter the full name of the person placing the order.
* **Email Address** (`customer_email`, email, required): Your order confirmation and payment instructions are sent to this address.
* **Phone Number** (`customer_phone`, text, optional): Provide a number only if you want us to be able to call you about the order.
* **Which Cookies Would You Like?** (`cookie_selection`, select_multiple, required): Select every cookie type you are ordering.
* **Quantity (Dozen)** (`quantity`, number, required): Enter the total number of dozens you need.
* **Pickup Date** (`pickup_date`, date, required): Choose the date you will collect your order.
* **Pickup Time** (`pickup_time`, time, required): Choose the time you will collect your order.
* **Special Instructions** (`order_notes`, text, optional): Add frosting colors, gift wrapping, or allergy and dietary notes.
* **Payment Method** (`payment_method`, select_one, required): Choose how you will pay: Credit Card, PayPal, or Cash on Pickup.
* **Payment Amount (USD)** (`payment_amount`, number, required): Enter the total order amount in US dollars.

## Before publishing
- Card payments described on this form are processed through your WorldPayUS merchant account; this form does not collect or store card numbers, so make sure your WorldPayUS checkout page is the only place customers enter card details.
- Review the payment option list (Credit Card, PayPal, Cash on Pickup) and remove any option you do not actually accept.
- If you bake from home, confirm your local food-sale and cottage-food regulations allow the items and quantities you are selling, and include required allergen information in the field hints if applicable.
- Update the pickup date and pickup time instructions if you ship orders instead of offering pickup.
- Publishing this form does not imply PCI or merchant approval; confirm your WorldPayUS checkout is active and configured before going live.
