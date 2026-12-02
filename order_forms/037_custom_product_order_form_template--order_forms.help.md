# Custom Product Order Form Template - Help Guide
## Purpose
This form lets customers place an order for a custom product, such as a made-to-order or personalized item. It is filled out by the customer or their authorized contact. The form collects contact details, the product name and description, quantity, delivery date, shipping address, and any notes so the team can confirm pricing and production details before starting the order.

## How To Complete This Form
1. Enter your contact details so we can confirm the order with you.
2. Describe the custom product you want, including materials, colors, and size.
3. Enter the quantity and, if you have a quote, the unit price and order total.
4. Select a delivery date and provide the shipping address.
5. Add any special instructions in the notes field, then review and submit.

## Field-by-Field Explanation

### About Your Order
* **About This Order Form** (`order_intro`, `note`, required): Read this page for context. Pricing and details are confirmed by email before production begins.
* **Customer Name** (`customer_name`, `text`, required): Enter the name of the person placing the order.
* **Email Address** (`customer_email`, `email`, required): Enter the email where we should send order confirmation and updates.
* **Phone Number** (`customer_phone`, `text`, required): Enter a phone number where we can reach you if we have questions about the order.

### Product Details
* **Product Name** (`product_name`, `text`, required): Enter the name of the custom product you are ordering.
* **Unit Price** (`unit_price`, `number`, optional): Enter the agreed unit price for this custom product, if you have a quote. Leave blank to request a quote.
* **Product Description** (`product_description`, `text`, required): Describe the custom product, including materials, colors, size, and any specific details.
* **Quantity** (`quantity`, `number`, required): Enter how many units you want to order.
* **Estimated Order Total** (`order_total`, `number`, optional): If you received a quote, enter the total amount for this order; leave blank if you want us to confirm the total.
* **Delivery Date** (`delivery_date`, `date`, required): Select the date by which you need the order delivered.
* **Shipping Address** (`shipping_address`, `text`, required): Enter the full shipping address for this order.

### Additional Information
* **Order Notes** (`order_notes`, `text`, optional): Add any special instructions, such as packaging or delivery preferences.
* **Company or Organization** (`company_name`, `text`, optional): If this order is for a business, enter the company name; otherwise leave blank.
* **Discount or Promo Code** (`promo_code`, `text`, optional): Enter any discount or promo code you have been given.

### Tips
* Double-check the quantity, delivery date, and shipping address before submitting — changes after production starts can be costly.
* Be as specific as possible in the product description so there are no surprises in the finished item.
* If you are unsure about pricing, leave the price fields blank and we will send you a quote.

## Before Publishing
* Decide who should see the unit price and order total fields. If customers are meant to enter a price, make the instructions clear; otherwise keep those fields staff-only to avoid incorrect totals.
* Set the delivery date options to reflect your real production and shipping lead times for custom orders so customers cannot request impossible dates.
* This form collects contact details (name, email, phone, address). Publish a short privacy notice explaining how order data is stored, used, and retained.
* Run a test order end to end — including the confirmation email — before opening the form to customers.
