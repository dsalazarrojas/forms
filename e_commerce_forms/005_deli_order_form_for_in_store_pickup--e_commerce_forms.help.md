# Deli Order Form For In Store Pickup - Help Guide

## Purpose
This form lets customers place a deli order to be picked up in store. A customer fills it out online to choose their sandwich, quantity, add-ons, and salad, and to select a pickup date and time. The deli uses it to prepare the order ahead of arrival and to keep the customer's contact details for confirmation.

## How To Complete This Form
To fill out this form, follow these steps:

1. Enter your full name, email address, and phone number.
2. Choose the "Pickup Date" and "Pickup Time" when you will collect your order.
3. Select your "Sandwich Choice" and enter the "Sandwich Quantity".
4. Optionally choose a "Bread Choice", select any "Add-Ons", and add salads.
5. Add any "Special Instructions", such as allergy notes or preparation preferences.

## Field-by-Field Explanation

* **Full Name** (`customer_name`, `text`, required): Your name, to identify your order when you pick it up.
* **Email Address** (`email`, `email`, required): A contact email for order confirmation.
* **Phone Number** (`phone`, `text`, required): A phone number in case we need to reach you about your order.
* **Pickup Date** (`pickup_date`, `date`, required): The date you plan to pick up your order.
* **Pickup Time** (`pickup_time`, `time`, required): The time you will arrive to pick up your order.
* **Sandwich Choice** (`sandwich`, `select_one`, required): Choose the sandwich you would like to order.
* **Sandwich Quantity** (`sandwich_quantity`, `number`, required): Enter how many of this sandwich you would like.
* **Bread Choice** (`bread`, `select_one`, optional): Choose your preferred bread, if you have one.
* **Add-Ons** (`add_ons`, `select_multiple`, optional): Select any additional toppings you would like.
* **Salad** (`salad`, `select_multiple`, optional): Select any salads you would like to add to your order.
* **Special Instructions** (`special_instructions`, `text`, optional): Add any special requests, such as allergy notes or preparation preferences.

## Before Publishing
Since this form collects customer contact details, make sure your store's privacy notice covers how you use this information. Confirm that the pickup-date and pickup-time options match your deli's actual operating hours, and review the item list (sandwiches, breads, add-ons, salads) to keep it in line with your current menu and pricing. Encourage customers to note allergies in "Special Instructions" so kitchen staff can handle them.
