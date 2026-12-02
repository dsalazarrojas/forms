# Splendid Life Cake Bar Weekly Order Form - Help Guide

## Purpose
This form lets customers place a weekly cake order with Splendid Life Cake Bar for pickup or delivery at their chosen Houston-area store. Customers select their cake type and size, quantity, and preferred date and time, and provide contact and delivery details. The bakery uses it to schedule production and coordinate pickup or delivery.

## How To Complete This Form
1. Enter your name, email, and phone number so the bakery can confirm your order.
2. Choose your bakery store location, desired pickup or delivery date, and preferred time.
3. Select the cake type, size, and quantity, then enter the delivery address or write "Pickup" if collecting in store.
4. Add any special instructions (such as allergies or writing on the cake) and submit.

## Field-by-Field Explanation
* **Your Name** (`customer_name`, text, required): Full name for the order.
* **Email Address** (`customer_email`, email, required): Where the order confirmation will be sent.
* **Phone Number** (`customer_phone`, text, optional): Best number for questions about your order.
* **Bakery Store Location** (`bakery_store`, select_one, required): Houston, The Woodlands, or Spring Branch.
* **Desired Pickup or Delivery Date** (`order_date`, date, required): Date you would like to receive the order.
* **Preferred Pickup or Delivery Time** (`order_time`, time, optional): Your preferred time window.
* **Cake Type** (`cake_type`, select_one, required): Cheesecake, Tiramisu, Sorbet Cake, or Ice Cream Cake.
* **Cake Size** (`cake_size`, select_one, required): Small (serves 4-6), Medium (serves 8-10), or Large (serves 12-16).
* **Quantity** (`quantity`, number, required): Number of cakes.
* **Delivery Address** (`delivery_address`, text, required): Full street address, or "Pickup" if collecting in store.
* **Special Instructions** (`special_instructions`, text, optional): Allergies, dietary needs, message on cake, or handling requests.
* **Additional Order Notes** (`order_notes`, text, optional): Any other details for the bakery.

## Tips
* Order at least 48 hours ahead for weekly production scheduling; same-day requests may not be available.
* Write "Pickup" clearly in the delivery address field if you are collecting in store, so the bakery does not schedule a delivery.
* Include allergy information in Special Instructions — list specific allergens rather than writing "no allergens" generically.

## Before publishing
Set and display your ordering cutoff, lead time, and whether delivery is available for each store location. Confirm your allergen and cross-contamination policy — do not label items "allergen-free" unless your production process supports that claim. Verify that prices, serving sizes, and pickup/delivery windows are current, and connect this form to your notification step so customers receive a confirmation after submitting. Keep customer contact details private and do not reuse them for marketing without consent.
