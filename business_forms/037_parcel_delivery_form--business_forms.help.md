# Parcel Delivery Request Form - Help Guide
## Purpose
This form collects the details needed to schedule and complete a parcel delivery. It is used by senders, recipients, and dispatch teams to confirm where the parcel goes, who to contact, and when to deliver. The form captures recipient information, timing preferences, package type, and payment and handling notes.

## How To Complete This Form
Enter the recipient name, delivery address, and contact phone, then add an email if notification is desired. Choose the preferred delivery date and time, select the package type, and add any shipping instructions or notes for the driver. Select the payment method and confirm the terms acknowledgment before submitting.

## Field-by-Field Explanation
* **Recipient Name** (`recipient_name`, text, required): Full name of the person receiving the parcel.
* **Delivery Address** (`delivery_address`, text, required): Street address, city, state, and postal code for delivery.
* **Recipient Email** (`recipient_email`, email, optional): Email for tracking and delivery updates.
* **Recipient Phone** (`recipient_phone`, text, required): Phone for coordination or access on delivery day.
* **Preferred Delivery Date** (`delivery_date`, date, optional): Desired delivery date.
* **Preferred Delivery Time** (`delivery_time`, time, optional): Desired time window.
* **Package Type** (`package_type`, select_one, required): Documents, Small Parcel, Medium Parcel, Large or Fragile, or Other.
* **Shipping Instructions** (`shipping_instructions`, text, optional): Access or handling instructions for the driver.
* **Payment Method** (`payment_method`, select_one, optional): Prepaid, Cash on Delivery, Card on Delivery, or Account Billing.
* **Additional Notes** (`additional_notes`, note, optional): Any other details relevant to the delivery.
* **Terms Acknowledgment** (`terms_acknowledgment`, select_one, required): Confirms agreement to service terms.

## Before Publishing
Delivery times entered here are requests, not guarantees — confirm service areas, cut-off times, and surcharges before promising a window. Verify that the address format matches the carrier's requirements and that cash-on-delivery or account-billing options are only offered where you actually support them. Do not use the terms acknowledgment as a substitute for a full carrier agreement; link the actual terms separately and handle recipient contact data per your privacy policy.
