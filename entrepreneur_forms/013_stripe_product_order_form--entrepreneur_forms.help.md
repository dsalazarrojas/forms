# Stripe Product Order Entry — Help Guide

## Purpose

This is an internal order-entry form for sales and support staff logging product orders taken by phone, email, or chat before charging the customer through Stripe. Each entry captures who ordered, how to reach them, what they bought at what quantity and price, the agreed order total, and any special instructions. The record becomes the source of truth for sending the Stripe payment link and for tracking fulfillment from pending to delivered. It keeps phone orders and manual sales from living in inboxes and sticky notes.

## How To Complete This Form

1. Enter the customer's name and the email address that should receive the payment link.
2. Add a phone number if you have one — it saves time when payments stall.
3. Record the exact product name or SKU, the quantity, and the unit price quoted.
4. Calculate and enter the order total (quantity × unit price, plus shipping or tax if agreed).
5. Note any special instructions the customer gave you.
6. Leave Order Status as Pending on creation; update it as the order moves.
7. Date the order with the day it was placed.

## Field-by-Field Explanation

* **Customer Name** (`order_product`, text, required): Who placed the order, as it should appear on their receipt.
* **Customer Email** (`customer_email`, email, required): Where the Stripe payment link and confirmation go. A typo means a lost sale.
* **Customer Phone Number** (`customer_phone`, text, optional): Backup contact for bounced emails or unanswered payment links.
* **Product or SKU** (`product_name`, text, required): Exact name or stock code — vague entries break inventory reconciliation.
* **Quantity Ordered** (`product_quantity`, number, required): Units being purchased.
* **Unit Price** (`product_price`, number, required): Price per unit at the time of the order, numbers only.
* **Order Total** (`total_cost`, number, required): What the customer will actually be charged. Totals are not auto-calculated by this form, so double-check the math.
* **Special Instructions** (`customer_notes`, text, optional): Gift notes, delivery windows, color choices, promises made during the call.
* **Order Status** (`order_status`, select_one, optional): Pending → Paid/awaiting shipment → Shipped → Delivered, or Cancelled. Update as things move.
* **Order Date** (`order_date`, date, required): When the order was placed, not when it ships.

## Tips

* Log the order before sending the payment link so there's always a record even if the customer never pays.
* Match the total to whatever quote or invoice number the customer references — disputes start with mismatches.
* Update status the moment reality changes; stale "Pending" rows hide unshipped paid orders.

## Before publishing

* No payment happens inside this form — charges go out via Stripe separately. Never let staff type card numbers into these fields; card data belongs only in Stripe's hosted checkout to stay out of PCI scope.
* Totals are entered by hand, so decide who verifies totals against invoices before charging, and make that someone's job.
* The form stores customer names, emails, and phones: publish a short retention rule (how long order records are kept) and follow it.
* Agree internally on what each status means — especially whether "Paid, awaiting shipment" requires a settled Stripe payout or just a completed charge — before multiple people use the form.
