# Sandwich Order Form - Help Guide

## Purpose

The Sandwich Order Form lets customers place a sandwich order for pickup or delivery from a restaurant or sandwich shop. Customers use it to choose their sandwich, bread, add-ons, quantity, and pickup time, and to give the contact and delivery details staff need to prepare and fulfill the order correctly. The kitchen and front counter use the submitted details to build the order and confirm timing with the customer.

## How To Complete This Form

1. Enter the full name, email address, and phone number the order should be tied to.
2. Choose the sandwich type, then the bread or wrap it is served on.
3. Select any add-ons and enter how many sandwiches you want.
4. Pick the order date and the time you would like to pick up or receive delivery.
5. Choose whether the order is pickup or delivery, and add a delivery address if needed.
6. Note any allergies or special instructions, then submit.

## Field-by-Field Explanation

* **Full Name** (`customer_name`, text, required): Enter the name the order should be under. Staff use this to call or identify you at pickup.
* **Email Address** (`customer_email`, email, required): Your confirmation and any order updates are sent to this address.
* **Phone Number** (`customer_phone`, text, required): A number staff can call or text if there is a question about your order.
* **Sandwich Selection** (`sandwich_type`, select_one, required): Choose the main filling for your sandwich.
* **Bread or Wrap** (`bread_type`, select_one): Choose the bread, roll, or wrap your sandwich is served on.
* **Add-Ons** (`add_ons`, select_multiple): Select any extras, such as cheese or avocado, to add to your sandwich.
* **Quantity** (`quantity`, number, required): Enter how many sandwiches you are ordering.
* **Order Date** (`order_date`, date): The day your order should be ready.
* **Pickup or Delivery Time** (`pickup_time`, time): The time you would like to pick up your order or have it delivered.
* **How Would You Like to Receive Your Order?** (`order_type`, select_one, required): Choose pickup or delivery so staff know how to prepare the order.
* **Delivery Address** (`delivery_address`, text): Street address, apartment number, and city for delivery. Leave this blank if you selected pickup.
* **Special Instructions** (`special_instructions`, text): Use this for allergies, customizations, or anything else the kitchen should know.

## Tips

* Double-check your sandwich, add-ons, and quantity before submitting so the order is built correctly the first time.
* If you have a food allergy, list it in Special Instructions and confirm with staff in person so the kitchen can take the right precautions.
* Orders are usually confirmed by email; check your spam folder if you do not see the confirmation.

## Before Publishing

* Verify the sandwich, bread, and add-on options match your current menu, and update the form whenever the menu changes.
* Confirm whether your shop offers delivery, and set a delivery area and any delivery fee before making the form live. Update the form description if delivery is not available.
* Decide whether contact fields should be required, so you always have a way to reach the customer about their order.
* Connect an email or team notification to the submission so the kitchen sees new orders quickly.
* This form records allergen and special-instruction details but does not verify food-safety compliance or allergen handling. Confirm allergy procedures with staff and let customers know to call for urgent requests.
