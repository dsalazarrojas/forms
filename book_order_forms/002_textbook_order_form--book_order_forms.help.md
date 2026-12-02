# Textbook Order Form - Help Guide
## Purpose
This form collects orders for textbooks from students, instructors, or bookstores. It is used to specify which book and format is needed, how many copies, and where to ship them. The details ensure the correct edition is sourced and the order is fulfilled without delay.

## How To Complete This Form
Enter your contact information, the textbook title and author or ISBN, the quantity and preferred format, and your payment method. Add a coupon code if applicable, provide the shipping address, and include any special instructions in the order notes before submitting.

## Field-by-Field Explanation
* **Customer Full Name** (`customer_name`, text, required): Name on the order and shipping label.
* **Customer Email** (`customer_email`, email, required): For confirmation and delivery updates.
* **Customer Phone** (`customer_phone`, text, required): For delivery or stock questions.
* **Textbook Title** (`textbook_title`, text, required): Full title including edition if known.
* **Author or ISBN** (`author_or_isbn`, text, required): Author or ISBN — either helps us match the exact edition and avoids wrong-book shipments.
* **Quantity** (`quantity`, number, required): Number of copies needed.
* **Preferred Format** (`format`, select_one, required): New, used, rental, or digital.
* **Payment Method** (`payment_method`, select_one, required): How you will pay for the order.
* **Coupon or Voucher Code** (`coupon_code`, text, optional): Discount or voucher code if you have one.
* **Shipping Address** (`shipping_address`, text, required): Complete delivery address.
* **Order Notes** (`order_notes`, text, optional): Rush requests, campus pickup, or other instructions.

## Tips
* Always include the ISBN when possible — titles alone can match multiple editions with different page numbers and problem sets.
* If ordering for a class, confirm the required edition with your instructor before submitting.

## Before publishing
Update the format and payment method options to match what you actually offer (e.g., remove "Rental" if you don't rent books). Add your shipping timelines, return policy, and whether back-ordered titles will be substituted or refunded. Do not collect full payment card numbers in this form — handle payment through a secure checkout or invoicing system. Include a privacy notice for student contact information and set a retention period for order records.
