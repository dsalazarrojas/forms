# Dry Cleaning Pick Up and Delivery Form - Help Guide
## Purpose
This form lets customers schedule a dry-cleaning pickup and delivery with your shop. Customers use it to share where and when their garments should be collected and returned, along with contact details and any special care notes. The form collects the pickup and delivery dates and times, pickup and delivery addresses, a contact phone number, and an optional email for order confirmation.

## How To Complete This Form
Please fill out the form following these steps:

1. Enter your full name in the "Customer Name" field.
2. Provide the best phone number to reach you in the "Phone Number" field.
3. (Optional) Enter your email address if you would like an order receipt and pickup confirmation.
4. Choose the day we should collect your garments in the "Pickup Date" field.
5. Select a pickup window in the "Pickup Time" field.
6. Enter the address where the driver should collect your items in the "Pickup Location" field.
7. Choose the day your cleaned items should be returned in the "Delivery Date" field.
8. Select a delivery window in the "Delivery Time" field.
9. Enter the address where your cleaned items should be delivered in the "Delivery Address" field.
10. (Optional) If drop-off contact differs from your main number, add it in the "Delivery Contact Phone" field.
11. (Optional) Add stain warnings, fragile item notes, or driver access details in the "Special Instructions" field.
12. Select whether you need standard or rush service in the "Preferred Delivery Method" field, then submit.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, text, required): Your full name so we can track your order.
* **Phone Number** (`phone_number`, text, required): The best number to reach you about your order.
* **Email Address** (`email`, email, optional): Where we send your receipt and pickup confirmation.
* **Pickup Date** (`pickup_date`, date, required): The day we collect your garments.
* **Pickup Time** (`pickup_time`, time, required): The window when the driver will pick up your items.
* **Pickup Location** (`pickup_location`, text, required): The address where we collect your items.
* **Delivery Date** (`delivery_date`, date, required): The day we return your cleaned items.
* **Delivery Time** (`delivery_time`, time, required): The window when the driver will drop off your items.
* **Delivery Address** (`delivery_address`, text, required): The address where your cleaned items are delivered.
* **Delivery Contact Phone** (`delivery_phone`, text, optional): The number to call at drop-off if different from your main phone.
* **Special Instructions** (`special_instructions`, note, optional): Stain warnings, fragile items, or access details for the driver.
* **Preferred Delivery Method** (`delivery_method`, select_one, required): Standard or rush service for your order.

## Before Publishing
Before you publish this pickup and delivery form, confirm your drivers' actual service windows so the pickup and delivery times offered match your real availability. If you charge extra for rush delivery, make sure your pricing page agrees with the "Preferred Delivery Method" options. The form does not collect payment or require a signature, so pair it with your in-store payment and delivery confirmation process rather than treating it as proof of delivery.
