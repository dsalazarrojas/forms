# Jacket Order Form - Help Guide

## Purpose

This form lets storekeepers record a customer jacket order in one place — who ordered, which jacket and size, how they paid, where to ship it, and who on staff is handling it. It is used at the counter, by phone, or for online orders that need manual entry.

## How To Complete This Form

Enter the customer's name and contact details first so confirmation can be sent. Select the jacket style, size, and quantity, and add color and unit price if known. Choose payment and sale methods and the current order status, then fill in the shipping address (or write "Pickup") and the order date. Finish with the assigned storekeeper and any special notes about embroidery or delivery.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, text, required): Full name of the person placing the order.
* **Customer Email** (`customer_email`, email, required): Email for confirmation and tracking.
* **Customer Phone** (`customer_phone`, text, required): Best phone number to reach the customer.
* **Jacket Style** (`jacket_style`, select_one, required): Model being ordered.
* **Size** (`size`, select_one, required): Garment size from XS to XXL.
* **Color** (`color`, text, optional): Color name or code.
* **Quantity** (`quantity`, number, required): Number of jackets for this line item.
* **Unit Price** (`unit_price`, number, optional): Price per jacket before fees.
* **Payment Method** (`payment_method`, select_one, required): How the customer paid.
* **Sale Method** (`sale_method`, select_one, required): Channel where the order originated.
* **Order Status** (`order_status`, select_one, required): Where the order sits in fulfillment.
* **Shipping Address** (`shipping_address`, text, required): Street address or "Pickup".
* **City** (`shipping_city`, text, required): Delivery city.
* **State or Region** (`shipping_state`, text, required): State or province.
* **ZIP or Postal Code** (`shipping_zip`, text, required): Postal code.
* **Country** (`shipping_country`, text, required): Destination country.
* **Order Date** (`order_date`, date, required): Date the order was taken.
* **Assigned Storekeeper** (`assigned_storekeeper`, text, required): Staff member responsible.
* **Storekeeper Phone** (`storekeeper_phone`, text, optional): Staff contact for handoff.
* **Order Notes** (`order_notes`, text, optional): Special instructions such as embroidery or rush handling.

## Tips

* Confirm spelling of the customer's email before submitting; most fulfillment errors trace back to a typo there.
* If the customer orders multiple styles or sizes, submit one form per line item so inventory and pricing stay accurate.
* Update Order Status as the jacket moves from Pending to Delivered rather than creating a new entry.

## Before Publishing

Replace the Jacket Style and Size options with the SKUs and sizes you actually stock, and set the Unit Price field to required only if you want price capture at order time rather than from your POS. Decide how long customer contact and address data will be stored and who on the team may access it, and add your store's return, exchange, and delivery timelines to the confirmation message so customers know what to expect.
