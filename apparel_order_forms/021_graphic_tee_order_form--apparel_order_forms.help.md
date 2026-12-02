# Graphic T-Shirt Order Form - Help Guide

## Purpose
This form lets customers order custom printed graphic t-shirts from our shop. Order coordinators use the submitted details to pull the correct style, color, size, and print placement, and to ship the finished shirts. It collects the customer's contact and shipping information, the exact shirt and design specifications, and the preferred shipping and payment method.

## How To Complete This Form
1. Enter the customer's name, email, phone number, and shipping address.
2. Choose the shirt style, color, size, quantity, and where the design should be printed.
3. Describe the graphic design so it can be reproduced accurately.
4. Pick a shipping method, an optional delivery deadline, and a payment method.
5. Add any special instructions, then submit the order.

## Field-by-Field Explanation

### Customer Information
* **Full Name** (`customer_name`, text, required): Enter the name of the person placing the order.
* **Email Address** (`customer_email`, email, required): We will send your order confirmation and tracking updates to this email.
* **Phone Number** (`customer_phone`, text, required): A phone number where we can reach you about your order.
* **Shipping Address** (`shipping_address`, text, required): Full street address for delivery, including city, state, and ZIP code.

### Shirt Details
* **Shirt Style** (`shirt_style`, select_one, required): Pick the garment style to print on.
* **Shirt Color** (`shirt_color`, select_one, required): Choose the shirt color for your print.
* **Shirt Size** (`shirt_size`, select_one, required): Select a size; these shirts fit true to size.
* **Quantity** (`quantity`, number, required): How many shirts are you ordering?
* **Print Placement** (`print_placement`, select_one, required): Where on the shirt should the design be printed?
* **Design Description** (`design_description`, textarea, required): Describe the graphic, any text, and color details so we can reproduce it accurately.

### Shipping & Payment
* **Shipping Method** (`shipping_method`, select_one, required): Choose a delivery speed for your order.
* **Desired Delivery Date** (`desired_delivery_date`, date, optional): If you need the shirts by a specific date, enter it here.
* **Payment Method** (`payment_method`, select_one, required): Select how you will pay for your order.
* **Special Instructions** (`special_instructions`, textarea, optional): Anything else we should know, such as design tweaks, bulk-order pricing, or questions.

## Before publishing
- Confirm that the shirt style, color, and size options match what your printer actually carries; a wrong option list creates orders you cannot fill.
- Decide how you will collect payment securely before going live. Do not accept card numbers typed into free-text fields; use a PCI-compliant processor and keep payment details out of email.
- State shipping timeframes and delivery-date expectations clearly, and have the fulfillment team check the desired delivery date before promising a rush order.
- Review how the contact information and design descriptions are stored and who can see them; keep them only as long as needed to fulfill and support the order.
- Test the required fields end to end, including the design description, so no order reaches you without the details you need to print it.
