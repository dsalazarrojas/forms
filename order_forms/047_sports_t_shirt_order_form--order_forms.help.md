# Sports T-Shirt Order Form - Help Guide

## Purpose
This form lets a customer place an order for team sports t-shirts. It is filled out by the person ordering on behalf of themselves or their team and collects the customer's contact details, the team name, the shirt type, color, size, and quantity, plus any customization or delivery needs. The seller uses this information to prepare the order, send an invoice, and arrange printing or shipping.

## How To Complete This Form
To complete this form, follow the steps below:

1. Enter the customer's name and an email address for the confirmation and invoice.
2. Add a phone number if you want to be reached by phone about the order.
3. Enter the team or organization the shirts are for and the order date.
4. Select the shirt type, color, and size, then enter the quantity needed.
5. If the shirts are customized, list the names, numbers, or logos to print.
6. Provide a delivery address if the order ships, add any notes, and submit.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, `text`, required: true): Enter the name of the person placing the order.
* **Contact Email** (`contact_email`, `email`, required: true): Enter the email address where we will send the order confirmation and invoice.
* **Contact Phone** (`contact_phone`, `text`, required: false): Enter a phone number in case we need to reach you about the order.
* **Team Or Organization Name** (`team_name`, `text`, required: true): Enter the name of the team, club, or organization the shirts are for.
* **Order Date** (`order_date`, `date`, required: true): Select the date the order is being placed.
* **T-Shirt Type** (`shirt_type`, `select_one`, required: true): Select the type of shirt you want to order.
	+ Options: T-Shirt, Long Sleeve, Hoodie, Tank Top
* **Shirt Color** (`shirt_color`, `select_one`, required: true): Select the shirt color you prefer.
	+ Options: Black, White, Red, Navy, Royal Blue, Grey
* **Shirt Size** (`shirt_size`, `select_one`, required: true): Select the size for this order.
	+ Options: XS, S, M, L, XL, 2XL, 3XL
* **Quantity** (`quantity`, `number`, required: true): Enter how many shirts you need in the selected size and color.
* **Names Or Customization** (`player_names_or_customization`, `text`, required: false): List any names, numbers, or logos to be printed, if this order includes customization.
* **Delivery Address** (`delivery_address`, `text`, required: false): Enter the address where the shirts should be delivered, if shipping is needed.
* **Additional Notes** (`additional_notes`, `text`, required: false): Add any other details about the order.

## Before Publishing
Before publishing this form, confirm that the color, size, and shirt-type options match what you actually stock, and decide how orders will be acknowledged and billed, since this form does not collect payment. State your estimated turnaround time and shipping or pickup options on the page so customers know what to expect, and avoid promising specific delivery dates unless you can commit to them. If the order includes customization, make it clear that names, numbers, or logos must be spelled exactly as the customer wants them printed. Protect the personal information collected and share it only with the staff who process orders.

## Tips
If you are ordering for a whole team, place separate entries for different sizes or colors so nothing gets mixed up. Double-check the spelling of any names or logos you submit for printing, because those appear exactly as entered.
