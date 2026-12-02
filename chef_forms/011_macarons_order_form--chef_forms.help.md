# Macarons Order Form - Help Guide

## Purpose

Customers use this form to order macarons from the bakery for delivery to a home or office. It captures who is ordering, which flavors and how many, any allergy or gift details, and exactly when and where the box should arrive. The bakery uses the same form as the order ticket for baking, packing, and delivery scheduling.

## How To Complete This Form

1. Enter your name, email, delivery address, and a phone number we can reach on delivery day.
2. Choose your main flavor and quantity — if you want to mix flavors, add a second flavor count and note allergies or flavor requests in Flavor Notes.
3. Pick your delivery date and time window (respecting our lead time), add gift messages or delivery instructions, and submit.

## Field-by-Field Explanation

* **Delivery Address** (`main_page`, text, required): Street address where the macarons should be delivered.
* **Your Name** (`customer_name`, text, required): Name the order should be placed under.
* **Macaron Flavor** (`macaron_type`, select one, required): The main flavor for this order; use the second-flavor fields below to mix.
* **Number of Macarons** (`macarons_count`, number, required): How many macarons of the main flavor you want, e.g. 12 for a dozen.
* **Flavor Notes or Allergies** (`order_notes`, text, optional): Nut allergies, gluten concerns, or flavor preferences the kitchen should know about.
* **Your Email Address** (`email`, email, required): Where the order confirmation will be sent.
* **Your Phone Number** (`phone`, text, optional): For day-of-delivery questions, e.g. if the driver cannot find the entrance.
* **Gift Message** (`order_notes_2`, text, optional): Short message to include on the card, if this order is a gift.
* **Second Flavor Count** (`macaron_count_2`, number, optional): How many macarons of a second flavor you want, if mixing.
* **Second Flavor Price** (`macaron_cost_2`, number, optional): Price of the second-flavor macarons only, as quoted by the bakery.
* **Order Total** (`macaron_cost_total`, number, required): Total price for the whole order, including boxes or fees the bakery quoted.
* **Total Macaron Count** (`macaron_total`, number, required): Grand total across all flavors.
* **Order Date** (`order_date`, date, required): Date you are placing this order.
* **Order Placed At** (`order_time`, time, required): Approximate time you submitted the order.
* **Coupon or Promo Code** (`order_note`, text, optional): Enter any discount code here; leave blank if none.
* **Delivery Date** (`delivery_date`, date, required): Day you want the macarons delivered — check the bakery's lead-time requirement first.
* **Preferred Delivery Time** (`delivery_time`, time, required): Time window that works best, e.g. between 2 and 4 pm.
* **Delivery Instructions** (`delivery_note`, text, optional): Buzz codes, gate details, or leaving the order with a neighbor.

## Tips

* Order at least 48 hours ahead for standard boxes and a week ahead for large or assorted orders during holiday seasons.
* Tell us about nut allergies even if you have ordered before — flavors and kitchen line-ups change.
* Double-check that Total Macaron Count matches your flavor quantities before submitting.

## Before publishing

Display your allergen policy prominently next to this form: macarons are typically made in a kitchen that handles nuts, gluten, and dairy, and noting an allergy on this form does not guarantee an allergen-free product — confirm special dietary orders by phone before promising them. State your minimum lead time and delivery radius so customers pick realistic dates, and make clear that payment is handled separately (this form records the order, it does not process payment). If you change flavors seasonally, update the Macaron Flavor options to match what the kitchen is actually baking.
