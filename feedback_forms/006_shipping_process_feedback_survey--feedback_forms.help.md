# Order Shipping Process Feedback Survey — Help Guide

## Purpose
This survey collects feedback from customers about how their order was shipped and delivered. It captures the arrival date, timing against the promised window, package condition, tracking usefulness, delay communication, courier service, and whether the shipping charge felt fair. Fulfillment and support teams use the answers to find recurring carrier problems, packaging weaknesses, and communication gaps in the outbound shipping process.

## How To Complete This Form

1. Start with your order number so we can match your answers to the right shipment.
2. Answer each question using the options provided; most take a single click.
3. If your order has not arrived yet, skip the arrival questions and tell us in the comments.
4. Give an overall rating from 1 (very poor) to 5 (excellent).

## Field-by-Field Explanation

* **What is your order number?** (`order_number`, text): Required, so responses can be traced to a real shipment.
* **When did your shipment arrive?** (`delivery_date`, date): Pick from the calendar; leave blank if not yet delivered.
* **How did the arrival compare to the promised date?** (`arrival_timing`, select_one): From earlier than promised to has not arrived.
* **What condition was the package in when it arrived?** (`package_condition`, select_one): Intact, packaging-only damage, damaged contents, or missing items.
* **How useful was the tracking information we provided?** (`tracking_usefulness`, select_one): Very useful to did not use.
* **If there was a delay, how well did we communicate it?** (`delay_communication`, select_one): Includes Not applicable if there was no delay.
* **How would you rate the courier's service at your door?** (`courier_rating`, select_one): Excellent, Good, Fair, or Poor.
* **How reasonable did the shipping charge feel for the service received?** (`cost_reasonableness`, select_one): Very reasonable to too expensive.
* **Overall, how would you rate your shipping experience?** (`overall_rating`, number): Required. 1 (very poor) to 5 (excellent).
* **Anything else about the shipping process we should know?** (`comments`, text): Anything not covered above.

## Before publishing

- Connect submissions to your order system via the order number so low ratings trigger a real review, not just a report row.
- Decide an internal service-level response: who contacts customers whose packages arrived damaged or more than two days late, and how fast.
- Anonymize or aggregate results before sharing them with carriers or logistics partners — raw responses contain customer order details.
- This survey covers outbound shipping only; point return-shipping complaints to your returns process instead of collecting them here.
