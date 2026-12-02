# Logistics Shipment Information Collection Form - Help Guide
## Purpose
This form gives logistics teams a single record for each shipment's routing, contacts, and current status. It is used by warehouse, dispatch, and customer service staff to capture shipper and consignee details, dates, and service information at handoff. The collected data supports daily tracking and handovers without replacing the carrier's official system.

## How To Complete This Form
Enter the carrier tracking or internal reference first so the record can be matched later. Complete shipper and consignee names with full addresses and the best phone for delivery contact. Choose the shipment and expected delivery dates, add weight and declared value if available, select the current status and delivery type, and add any access or handling notes before submitting.

## Field-by-Field Explanation
* **Shipment Reference Number** (`shipment_reference`, required): Enter the tracking number from the carrier or your internal reference if no carrier number exists yet.
* **Shipper Name** (`shipper_name`, required): Enter the sender's company or full personal name.
* **Shipper Contact Details** (`shipper_contact`, required): Enter phone and email for the sender so issues at pickup can be resolved.
* **Consignee Name** (`consignee_name`, required): Enter the recipient's company or full personal name.
* **Consignee Phone Number** (`consignee_contact`, optional): Enter a mobile number for delivery updates and proof-of-delivery contact.
* **Origin Address** (`origin_address`, required): Enter street, city, state or province, and postal code for the pickup point.
* **Destination Address** (`destination_address`, required): Enter the complete delivery address.
* **Shipment Date** (`shipment_date`, required): Select the date the shipment left origin or was tendered to the carrier.
* **Expected Delivery Date** (`expected_delivery_date`, optional): Select the carrier's estimated delivery date.
* **Shipment Weight** (`shipment_weight`, optional): Enter numeric weight in kilograms. Leave blank if weighed at the carrier.
* **Declared Shipment Value** (`shipment_value`, optional): Enter numeric value for insurance or customs purposes.
* **Shipment Status** (`shipment_status`, required): Choose the stage that best matches reality: Pending Pickup, In Transit, Out for Delivery, or Delivered.
* **Delivery Type** (`delivery_type`, required): Choose Standard, Express, or Overnight as booked.
* **Carrier or Service Provider** (`carrier_name`, optional): Enter the carrier name if it differs from the reference prefix.
* **Delivery Notes** (`delivery_notes`, optional): Add gate codes, dock hours, or recipient instructions.
* **Shipment Notes** (`shipment_notes`, optional): Add internal comments about contents, fragile handling, or customs documents.

## Before publishing
Choose unit and date conventions before rollout — note whether weight is in kilograms or pounds and whether dates are local time — and update the field hints accordingly. This form is an internal information collection tool, not a carrier contract, proof of delivery, or customs declaration; keep carrier labels and customs paperwork as the source of truth. Avoid collecting unnecessary sensitive personal data beyond what is needed to deliver and track the shipment, restrict access to addresses and phone numbers, and set a retention period aligned with your records policy. For high-value or regulated goods, add a separate process to verify insurance and compliance rather than relying on this form alone.
