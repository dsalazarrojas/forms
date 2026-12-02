# Eco Friendly Bag Restock Order Form - Help Guide

## Purpose
This order form is used by retail stores, markets, and warehouse managers to request a restock of reusable eco-friendly bags. It captures who is ordering, where the stock should be delivered, which bag types and quantities are needed, and when they are needed. The details let the fulfillment team pick, pack, and invoice the replenishment without follow-up emails.

## How To Complete This Form
Enter your name, store, and delivery address, then choose the bag type and size and enter the quantity for this restock line. Add the reason for reordering, the date you need the stock, and any PO or budget reference. Include printing or packaging notes before submitting — file one form per bag type if you need multiple lines.

## Field-by-Field Explanation

* **Requester Full Name** (`requester_full_name`, text, required): Person responsible for this restock request.
* **Contact Email Address** (`requester_email`, email, required): For confirmation and shipment tracking.
* **Contact Phone Number** (`requester_phone`, text, optional): For delivery questions.
* **Store or Location Name** (`store_or_location`, text, required): Branch or warehouse receiving the bags.
* **Delivery Address** (`delivery_address`, text, required): Complete address for shipment.
* **Delivery Instructions** (`delivery_instructions`, note, optional): Dock hours, gate codes, or reception notes.
* **Bag Type to Restock** (`bag_type`, select_one, required): Which eco-friendly bag line to replenish.
* **Bag Size** (`bag_size`, select_one, optional): Size within the selected line.
* **Quantity Ordered** (`quantity_ordered`, number, required): Number of units of this type and size.
* **Reason for Reorder** (`reorder_reason`, select_one, optional): Context such as regular replenishment or event need.
* **Needed By Date** (`needed_by_date`, date, optional): Target date for stock availability.
* **Purchase Order or Budget Reference** (`budget_or_po_reference`, text, optional): PO or cost center for billing.
* **Additional Order Notes** (`additional_notes`, note, optional): Color, logo print, or packaging preferences.

## Before Publishing

Confirm that bag types, sizes, and available quantities match your current catalog before publishing — remove or update any product that is discontinued or on back order. Make clear that submitting the form places a request, not a guaranteed shipment; include lead times, shipping costs, and your return or defect policy. Do not collect payment card details through this form; route payers to your invoicing or checkout system. If you track restock history by location, explain how delivery addresses are stored and who can access ordering records.

## Tips

* If you need three bag types, submit one form per type so each line gets its own quantity and size.
* Check current stock on hand before ordering to avoid overstocking seasonal colors.
