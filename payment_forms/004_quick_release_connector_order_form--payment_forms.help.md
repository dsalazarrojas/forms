# Quick Release Connector Order Form - Help Guide

## Purpose

This form lets business customers order quick release connectors for pneumatic, hydraulic, and other fluid systems. Purchasing and procurement staff use it to specify the connector type, size, quantity, delivery method, and payment terms so the distributor can confirm pricing and fulfill the order. It captures company and contact details plus an optional purchase order number so the order can be tracked from quote to delivery.

## How To Complete This Form

1. Enter the purchasing company's name and the contact person's name, email, and phone.
2. Choose the connector type and size you need, then enter the quantity.
3. Add your purchase order number and any agreed unit price, if your company works with a PO or contract.
4. Select a delivery method, add the delivery address if needed, and pick a requested delivery date.
5. Select the payment terms, add any notes, then submit the order.

## Field-by-Field Explanation

* **Company Name** (`company_name`, text, required): Enter the name of the purchasing company. This appears on the order and invoice.
* **Contact Person** (`contact_person`, text, required): Name of the person placing this order, so staff know who to reach.
* **Business Email** (`business_email`, email, required): The order confirmation and invoice are sent to this address.
* **Business Phone** (`business_phone`, text, required): A phone number in case we need to clarify order details.
* **Connector Type** (`connector_type`, select_one, required): Select the type of quick release connector you are ordering, such as pneumatic or hydraulic.
* **Connector Size** (`connector_size`, select_one): Select the fitting size you need. Choose the closest option or note the exact size in Order Notes.
* **Quantity** (`quantity`, number, required): Enter how many units you would like to order.
* **Unit Price (Optional)** (`unit_price`, number): For reference, if you already have an agreed price with your account manager. Leave blank to use the current catalog price.
* **Purchase Order Number** (`purchase_order_number`, text): Your internal PO reference, if your company requires one for procurement.
* **Delivery Method** (`delivery_method`, select_one, required): Choose how the order should be shipped or picked up.
* **Delivery Address** (`delivery_address`, text): Street address for delivery. Leave blank if you selected a pickup option.
* **Requested Delivery Date** (`requested_delivery_date`, date): The date you need the order delivered or ready for pickup.
* **Payment Terms** (`payment_terms`, select_one): Select the agreed payment terms, if known. If terms are managed by your account, leave this blank.
* **Order Notes** (`order_notes`, text): Use this for specifications, certification requirements, or any other details staff should know.

## Tips

* Double-check the connector type, size, and quantity, since these determine which parts are picked and packed.
* If your company uses purchase orders, include the PO number so the order can be matched to the invoice.
* Contact your account manager for a quote before submitting if you do not have an agreed price, rather than entering a guess in Unit Price.

## Before Publishing

* Verify that the connector types, sizes, and delivery methods in the form match what you actually stock and ship, and update the form whenever your catalog changes.
* Decide whether customers should enter a unit price at all. If pricing is set by your sales team, remove or rename the Unit Price field so customers do not set their own prices.
* This form collects order and payment-terms information but does not process card payments. Do not ask for or accept full card numbers in this form; route any online payment through a compliant payment processor.
* Confirm how payment terms are validated. If your billing team assigns terms per account, consider removing the Payment Terms field or making it informational only.
* Review whether purchase orders are required for your B2B customers, and note the requirement in the form description if they are.
