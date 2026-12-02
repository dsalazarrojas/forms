# Shipment Status Monitoring Form - Help Guide

## Purpose

This form lets logistics and operations staff record and track the status of a shipment from send to delivery. Staff use it to log the tracking number, shipper details, and the shipment's current status, and to update that status as the parcel moves. It collects the shipment identity, the current status and its date, and any update notes so the team can monitor progress, spot delays, and answer customer questions from one record.

## How To Complete This Form

1. Fill in the required fields marked with an asterisk (*): Tracking Number, Shipment Date, Current Status, and Shipper Name.
2. Create one record per shipment when it is sent, and update Current Status on that same record as the shipment moves. Do not create a new record for each status change.
3. Use Update Notes to record why a status changed (for example, a delay reason or proof of delivery) so the history is meaningful. Submit each update when you have captured the latest state.

## Field-by-Field Explanation

* **Tracking Number** (`tracking_number`, text, required): The tracking number assigned to this shipment. Use the same number that appears on the label so it can be matched to the carrier's records.
* **Carrier** (`carrier`, text, optional): The courier or carrier handling the shipment.
* **Shipment Date** (`shipment_date`, date, required): The date the shipment was sent.
* **Shipment Time** (`shipment_time`, time, optional): The time the shipment was sent, if known.
* **Current Status** (`current_status`, select_one, required): Where the shipment is right now — In Transit, Out for Delivery, Delivered, Delayed, Cancelled, or Returned to Sender.
* **Status Update Date** (`status_date`, date, optional): The date of this status update, so the change history stays accurate.
* **Estimated Delivery Date** (`estimated_delivery`, date, optional): The expected delivery date, if the carrier has provided one.
* **Shipper Name** (`shipper_name`, text, required): The company or person who sent the shipment.
* **Shipper Email** (`shipper_email`, email, optional): A contact email for the shipper.
* **Shipper Phone** (`shipper_phone`, text, optional): A contact phone for the shipper.
* **Consignment Note** (`consignment_note`, text, optional): Reference numbers or notes on the consignment, such as a packing list number.
* **Update Notes** (`update_notes`, text, optional): Details about this status update, such as a delay reason, a returned parcel, or proof of delivery.
* **Status Notice** (`status_notice`, note, optional): Information only — update Current Status as the shipment moves and log each change with its date.

## Before Publishing

* **Single-record discipline**: Make clear in your team guidance that one record covers a shipment's whole journey and status is updated in place. Duplicate records for the same tracking number are the fastest way to lose a shipment's history.
* **Carrier data accuracy**: Do not claim in the form copy that status is updated in real time by the carrier. If the form is filled in manually, say that updates are recorded by staff so customers' expectations match reality.
* **Syncing with tracking platforms**: If you also use a carrier portal or tracking tool, confirm the statuses you use here match the carrier's status vocabulary, so a "Delayed" here does not contradict "In Transit" in the portal.
* **Liability wording**: Do not add statements about guaranteed delivery windows, insurance coverage, or compensation in the copy unless your carrier contract actually provides them. The form records status; it does not change the shipping terms.
* **Record retention**: Shipment records are often needed for disputes or audits. Decide how long records are kept and who can edit or delete them, and confirm submissions are stored where your ops team can retrieve them.
