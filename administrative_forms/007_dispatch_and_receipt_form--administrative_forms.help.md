# Dispatch and Receipt Log Form — Help Guide

## Purpose

This form creates a single auditable record for each outbound shipment that later needs a receipt confirmation. It is used by administrative, warehouse, and front-office staff to link what was sent, when it was sent, who carried it, and when it was received. Use one submission per shipment so dispatch and receipt dates stay paired.

## How to Complete This Form

1. Enter the internal dispatch reference and a clear list of items in the shipment.
2. Set the current shipment status and the date it left your location.
3. Add carrier, shipment, and tracking numbers if the shipment uses an external courier.
4. When delivery is confirmed, return to the record and fill in the receipt date and the name of the person who signed for it. Add any notes about damage or discrepancies.

## Field-by-Field Explanation

* **Dispatch Reference Number** (`dispatch_reference`, text, required): Your internal order, requisition, or dispatch number — the key that links this form to your filing system.
* **Current Shipment Status** (`dispatch_status`, select_one, required): Where the shipment is now. Update it from Pending to Dispatched to Delivered or Returned as the shipment moves.
* **Items Being Dispatched** (`item_description`, text, required): What is inside the shipment — documents, supplies, equipment, or other items. Be specific enough for the receiver to verify.
* **Date Dispatched** (`dispatch_date`, date, required): The date the shipment left your location.
* **Date Received** (`receipt_date`, date, optional): The date the recipient confirmed delivery. Leave blank until confirmation arrives.
* **Shipping Carrier** (`shipping_carrier`, text, optional): Courier or service used (e.g., FedEx, DHL, internal mail).
* **Shipment Number** (`shipment_number`, text, optional): Carrier consignment or shipment number, if different from the tracking number.
* **Tracking Number** (`tracking_number`, text, optional): Carrier tracking number for status checks.
* **Received By** (`received_by`, text, optional): Person who signed for or acknowledged receipt at the destination.
* **Notes** (`notes`, text, optional): Damage, shortages, delays, or handling instructions.

## Tips

* Create one form per shipment — bundling multiple shipments into one record makes receipt matching unreliable.
* Update status rather than creating a duplicate when a pending shipment moves to dispatched or delivered.
* Keep tracking numbers accurate; a single digit error makes carrier lookups fail.

## Before Publishing

This form is an internal tracking log, not a legal proof-of-delivery or chain-of-custody document. If your organization needs legally enforceable delivery evidence, require a signed paper receipt or a carrier proof-of-delivery in addition to this form. Store completed records according to your retention policy and limit access to staff who handle shipments, since dispatch records can contain vendor and address information. Verify that any carrier names or tracking integrations you add match carriers you actually use — do not list carriers as endorsements.
