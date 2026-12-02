# Special Instrument Order Form - Help Guide

## Purpose
This form collects orders for specialty musical instruments such as custom guitars, basses, and related builds. It is used by customers to specify the instrument they want, any customizations, quantity, and delivery preferences so the shop can confirm availability, pricing, and fulfillment. The form gathers customer contact, instrument details, shipping, and payment method.

## How To Complete This Form
1. Enter your full name, email, and phone so the shop can confirm your order.
2. Select the instrument type, enter the model or name, describe any customizations, and enter the quantity.
3. Provide your delivery address and choose a shipping method and payment method.
4. Add any special instructions, confirm you agree to the order and return terms, and submit.

## Field-by-Field Explanation
* **Full Name** (`customer_name`, text, required): For the order record and shipping label.
* **Email Address** (`customer_email`, email, required): Where confirmation and updates are sent.
* **Phone Number** (`customer_phone`, text, optional): For questions about customization or delivery.
* **Instrument Type** (`instrument_type`, select_one, required): Category of the instrument.
* **Instrument Model or Name** (`instrument_name`, text, required): Exact model, brand, or custom build name.
* **Customization Details** (`customization_details`, text, optional): Finishes, engravings, or setup requests.
* **Quantity** (`quantity`, number, required): Number of units.
* **Delivery Address** (`delivery_address`, text, required): Full address for shipment.
* **Preferred Shipping Method** (`shipping_method`, select_one, required): How the instrument should be shipped.
* **Payment Method** (`payment_method`, select_one, required): How you will pay; actual payment is handled separately.
* **Special Instructions** (`special_instructions`, text, optional): Delivery notes or requests.
* **I agree to the order and return terms** (`order_agreement`, select_one, required): Confirmation of terms.

## Before publishing
Verify the instrument types, shipping methods, and payment methods match what you actually offer, and link the order and return terms near the form so customers can review them before agreeing. This form collects an order request only; it does not charge payment or guarantee delivery dates, stock availability, or pricing until you confirm the order directly. Do not request full card numbers or bank details through this form; handle payments through a secure, PCI-compliant checkout. Confirm current lead times for custom builds and keep the instrument model list synchronized with your catalog.
