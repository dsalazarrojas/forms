# Clearpay Electronic Product Order Form - Help Guide

## Purpose
Use this form to place an order for electronic products from your store, with the option to pay through Clearpay or another payment method at checkout. It collects the customer's contact and billing details, the delivery address, and each product being ordered with its quantity and unit price, along with shipping and payment preferences. The completed form is the order record your team processes and confirms with the customer.

## How To Complete This Form
1. Fill in your contact details and billing address in the **Customer Information** and **Billing Address** sections.
2. Select whether the shipping address is the same as the billing address, and fill in the shipping fields only if it is different.
3. In the **Electronic Products** section, list the products you are ordering - for the first product add category, model, color, and warranty; for additional products add name, quantity, and unit price.
4. Review the **Order Summary** amounts for accuracy, then choose your shipping method and payment method.
5. Enter the order date and submit the form.

## Field-by-Field Explanation

- **Customer Information**
	+ **Full Name** (`customer_full_name`, text, required): Enter your full name.
	+ **Email Address** (`customer_email`, email, required): Enter your email address for order confirmation and delivery updates.
	+ **Phone Number** (`customer_phone`, text, required): Enter a phone number the store can reach you at if there are delivery questions.
- **Billing Address**
	+ **Street Address** (`billing_address`, text, required): Enter the street address associated with your payment method.
	+ **City** (`billing_city`, text, required): Enter the city for the billing address.
	+ **State/Province** (`billing_state`, text, required): Enter the state or province for the billing address.
	+ **ZIP/Postal Code** (`billing_zip`, text, required): Enter the postal code for the billing address.
- **Shipping Address**
	+ **Shipping Address Same as Billing?** (`same_as_billing`, select_one, required): Select Yes if the delivery address matches the billing address, or No to enter a different one.
	+ **Street Address** (`shipping_address`, text, optional): Enter the delivery street address only if it differs from billing.
	+ **Shipping City** (`shipping_city`, text, optional): Enter the delivery city if different from billing.
	+ **Shipping State** (`shipping_state`, text, optional): Enter the delivery state or province if different from billing.
	+ **Shipping Zip** (`shipping_zip`, text, optional): Enter the delivery postal code if different from billing.
- **Electronic Products**
	+ **Product 1 - Name** (`product_1_name`, text, required): Enter the name or model of the first electronic product.
	+ **Product 1 - Category** (`product_1_category`, select_one, required): Select the product category, for example Smartphones or Laptops.
	+ **Product 1 - Model Number** (`product_1_model`, text, required): Enter the model number or SKU so the order is unambiguous.
	+ **Product 1 - Color** (`product_1_color`, text, optional): Enter the color or finish if there is a choice.
	+ **Product 1 - Warranty** (`product_1_warranty`, select_one, required): Choose the warranty option for this product.
	+ **Product 1 - Quantity** (`product_1_quantity`, number, required): Enter how many units you are ordering.
	+ **Product 1 - Unit Price** (`product_1_price`, number, required): Enter the price per unit.
	+ **Product 2 - Name / Quantity / Unit Price** (`product_2_name`, `product_2_quantity`, `product_2_unit_price`, optional): Add the name, quantity, and unit price for a second product, if ordering one.
	+ **Product 3 - Name / Quantity / Unit Price** (`product_3_name`, `product_3_quantity`, `product_3_unit_price`, optional): Add the name, quantity, and unit price for a third product, if ordering one.
- **Order Summary**
	+ **Subtotal** (`subtotal`, number, required): The total before tax and shipping.
	+ **Shipping Cost** (`shipping_cost`, number, required): The cost of delivery.
	+ **Tax Amount** (`tax_amount`, number, optional): Sales tax or VAT, if applicable.
	+ **Promo or Discount Code** (`discount_code`, text, optional): Enter a discount code if you have one.
	+ **Discount Amount** (`discount_amount`, number, optional): The amount discounted by the code.
	+ **Total Order Amount** (`total_amount`, number, required): The final amount due.
- **Delivery and Payment**
	+ **Shipping Method** (`shipping_method`, select_one, required): Choose how the order should be delivered.
	+ **Payment Method** (`payment_method`, select_one, required): Choose how you will pay, for example Clearpay, credit card, or debit card.
	+ **Order Date** (`order_date`, date, required): Enter the date of this order.

## Before publishing
This form collects order and payment-method preference information, but it does not process payments itself - the customer is redirected to Clearpay or the chosen payment provider's own flow to complete the transaction. Before you make it live:
- Replace the placeholder shipping methods and their delivery times with your real delivery options and costs.
- Do not imply this is an official Clearpay form; it is your store's order form that offers Clearpay as a payment option. Confirm brand usage terms before publishing.
- Make sure the subtotal, tax, discount, and total figures are calculated by your backend or an approved workflow, since the form only collects the numbers the customer enters.
- Confirm how customer details (name, email, address, phone) are stored and shared, and apply your jurisdiction's privacy and data-protection rules.
- Check that your refund and warranty wording matches the options you offer (Standard, Extended, or No Warranty).

## Tips
* Enter the billing address exactly as it appears on your payment method to avoid checkout errors.
* Fill in a unit price for every product line so the order total is verifiable.
* Double-check the **Total Order Amount** before submitting.
* Keep your order confirmation for your records.
