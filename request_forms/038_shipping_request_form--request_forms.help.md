# Shipping Request Form - Help Guide

## Purpose

This form lets staff or customers request a shipment through a shipping or logistics team. The requestor uses it to describe what is being sent, where it is going, how it should be shipped, and when it needs to arrive. The shipping team uses the details to arrange the carrier, estimate cost, and schedule pickup or delivery.

## How To Complete This Form

1. Enter your own contact details first, so the shipping team can confirm the request with you.
2. Provide the recipient's name and the full delivery address, including city, state or province, and postal code.
3. Describe the package contents and weight, and select the shipping method and ship date.
4. Add a preferred delivery date or time and any special handling instructions, then submit your request.

## Field-by-Field Explanation

- **Requestor Name** (`requestor_name`, text, required): The full name of the person requesting the shipment.
- **Requestor Email** (`requestor_email`, email, required): An email address for the shipping confirmation.
- **Requestor Phone** (`requestor_phone`, text, optional): A phone number for questions about the request.
- **Recipient Name** (`recipient_name`, text, required): The person or company receiving the shipment.
- **Recipient Phone** (`recipient_phone`, text, optional): A phone number so the carrier can arrange delivery.
- **Recipient Email** (`recipient_email`, email, optional): An email for delivery notifications to the recipient.
- **Shipping Address** (`shipping_address`, text, required): The street address for delivery.
- **City** (`shipping_city`, text, required): The city for the delivery address.
- **State or Province** (`shipping_state`, text, required): The state or province for the delivery address.
- **ZIP or Postal Code** (`shipping_zip`, text, required): The postal code for the delivery address.
- **Package Contents** (`package_contents`, text, required): What is being shipped, with quantities and product names.
- **Package Weight** (`package_weight`, number, optional): Approximate weight of the package.
- **Shipping Method** (`shipping_method`, select_one, required): How the shipment should be sent, which affects cost and delivery time.
- **Ship Date** (`ship_date`, date, required): The date the package should be shipped.
- **Preferred Delivery Date** (`preferred_delivery_date`, date, optional): A preferred delivery date for time-sensitive shipments.
- **Preferred Delivery Time** (`preferred_delivery_time`, time, optional): A preferred delivery window for the recipient.
- **Special Handling Instructions** (`handling_instructions`, text, optional): Fragile, temperature, insurance, or other handling needs.
- **Additional Notes** (`shipping_notes`, text, optional): Cost center, reference numbers, or other instructions.

## Tips

- Give a complete and accurate delivery address, since missing or incorrect address details are the most common cause of delayed shipments.
- Describe fragile or high-value contents in the handling instructions so the team can pack and insure them appropriately.
- Choose a realistic ship date; same-day or express methods may not be available for every destination.

## Before Publishing

This form captures a shipping request and is not a confirmed booking or contract for carriage, so make it clear how and when the request is confirmed (email, call, or tracking number) and who pays for shipping. Review whether any hazardous or restricted materials should be blocked or routed for approval rather than accepted through this form. Decide how long request records and any sensitive recipient information are retained, and confirm the shipping methods listed match the carriers and services your team actually offers before publishing.
