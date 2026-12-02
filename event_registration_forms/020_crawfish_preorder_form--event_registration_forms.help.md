# Crawfish Preorder Form - Help Guide

## Purpose

This form lets customers reserve boiled crawfish ahead of time instead of gambling on what's left at the stand. You choose a pickup or delivery date, sack size and quantity, spice level, and any boil add-ons, and the crew cooks your order fresh that day. It collects your contact information, order details, and (for deliveries) your address so the order can be confirmed by phone or email.

## How To Complete This Form

1. Enter your **Full Name**, **Email Address**, and **Phone Number** so we can confirm your order and reach you if availability changes.
2. Choose **Pickup or Delivery**, then pick your **Requested Pickup or Delivery Date** and, optionally, a **Preferred Time Window**.
3. Select your **Sack Size** and **Number of Sacks** - a full sack feeds roughly 8-10 people.
4. Pick a **Spice Level** and any **Boil Add-Ons** like corn, potatoes, or sausage.
5. If you chose local delivery, fill in your **Delivery Address**.
6. Add anything else under **Order Notes**, then submit. Your order is confirmed once we reply - sizes and prices are finalized at confirmation because live crawfish vary week to week.

## Field-by-Field Explanation

* **Full Name** (`full_name`, `text`, required): Name printed on the order ticket for matching at handoff.
* **Email Address** (`email_address`, `email`, required): Receives your order confirmation and pickup details.
* **Phone Number** (`phone_number`, `text`, required): For quick calls or texts about sizing, availability, or delays.
* **Pickup or Delivery** (`fulfillment_method`, `select_one`, required): Pickup at the stand or local delivery.
* **Requested Pickup or Delivery Date** (`order_date`, `date`, required): The day your crawfish are boiled fresh and handed over.
* **Preferred Time Window** (`time_window`, `select_one`, optional): A rough window like late morning or late afternoon; honored when possible.
* **Sack Size** (`sack_size`, `select_one`, required): Half sack (about 15 lb) or full sack (about 30 lb).
* **Number of Sacks** (`number_of_sacks`, `number`, required): How many sacks of the chosen size.
* **Spice Level** (`spice_level`, `select_one`, required): Mild, medium, hot, or extra hot seasoning for your boil.
* **Boil Add-Ons** (`boil_add_ons`, `select_multiple`, optional): Corn, potatoes, sausage, mushrooms, garlic, or extra lemon tossed in the pot.
* **Delivery Address** (`delivery_address`, `text`, conditionally required): Only needed for local delivery orders.
* **Order Notes** (`order_notes`, `text`, optional): Anything else worth flagging, such as allergies noted on your ticket.

## Tips

- Order early for weekends and holidays - supply depends on the catch and popular dates sell out.
- Pick a date you'll actually eat the crawfish; boiled crawfish are best enjoyed the same day.
- Feeding a crowd? One full sack plus two pounds of add-ons comfortably serves 8-10 people.

## Before Publishing

- State clearly that prices, sack weights, and availability are confirmed after submission - live crawfish markets change daily, and the form should not promise a price.
- Publish your delivery radius and any delivery fee before launch, since the form itself doesn't calculate either.
- Include a visible shellfish-allergen notice on the event page or confirmation email; crawfish are a major allergen and cross-contact in a boil kitchen is unavoidable.
- Do not collect card numbers on this form - arrange payment at pickup, on delivery, or through a secure payment link in the confirmation.
- Keep cold-chain and food-handling instructions (keep hot above 140°F, refrigerate within 2 hours, reheat thoroughly) in your confirmation message rather than relying on this form.
