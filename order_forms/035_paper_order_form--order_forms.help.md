# Paper Order Form - Help Guide

## Purpose
This form lets customers and businesses order paper products by the sheet. It is used by anyone buying bond, cardstock, glossy, matte, recycled, or kraft paper for printing or craft projects. It collects the customer's contact details, the paper type, size, color, and quantity, plus payment method, delivery address and date, and an authorization signature.

## How To Complete This Form
1. Enter your name and contact details, and your company name if you are ordering for a business.
2. Choose the paper type, size, and color that fit your project, then enter the number of sheets you need.
3. Add any order notes about cutting, finishing, or packaging.
4. Choose a payment method and enter the delivery address and the date you need the order.
5. Type your full name in the authorization field to confirm the order, then submit.

## Field-by-Field Explanation

* **First Name** (`first_name`, text, required): The first name of the person placing the order.
* **Last Name** (`last_name`, text, required): The last name of the person placing the order.
* **Company Name** (`company_name`, text, optional): The business or organization the order is for.
* **Email Address** (`contact_email`, email, required): Where the confirmation and invoice are sent.
* **Phone Number** (`contact_phone`, text, optional): A number to reach you about the order.
* **Paper Type** (`paper_type`, select_one, required): Bond, cardstock, glossy, matte, recycled, or kraft.
* **Paper Size** (`paper_size`, select_one, required): Letter, Legal, A4, Tabloid, or custom.
* **Paper Color** (`paper_color`, select_one, optional): Bright white, white, cream, ivory, or pastel.
* **Quantity** (`quantity`, number, required): The number of sheets you are ordering.
* **Order Notes** (`order_notes`, text, optional): Cut sizes, finishing, packaging, or other instructions.
* **Payment Method** (`payment_method`, select_one, required): Credit card, PayPal, bank transfer, or invoice.
* **Delivery Address** (`delivery_address`, text, required): Where the paper should be delivered.
* **Delivery Date** (`delivery_date`, date, required): The date you need the order.
* **Delivery Notes** (`delivery_notes`, text, optional): Access instructions for the delivery.
* **Authorization Signature** (`signature`, text, required): Your full name, confirming the order details.

## Tips

* Confirm the exact sheet count you need before ordering; quantities are billed per sheet.
* If your project depends on a specific color or finish, note it in Order Notes so it is not missed.
* Make sure the delivery date is realistic for your location, and leave a day of buffer if you are on a tight deadline.

## Before publishing

* Publish your pricing and any minimum order quantity clearly before customers reach this form, since the form itself does not show unit prices or totals.
* Confirm that the delivery date requested is treated as a request and that your fulfillment team confirms availability, so customers are not promised a date you cannot meet.
* State your payment terms for invoice customers, including any credit approval needed, before they select Invoice as a payment method.
* Make clear that the Authorization Signature confirms the order, and decide whether it should be a typed name, a drawn signature, or something you can enforce, especially for larger or B2B orders.
