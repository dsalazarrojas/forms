# Easter Treats Order Form - Help Guide

## Purpose

This form collects Easter treat orders from customers of a bakery, candy shop, or event caterer. It is used by customers placing orders and by staff fulfilling them to capture contact details, treat selections, quantities, and pickup or delivery preferences for the Easter holiday.

## How To Complete This Form

Enter your contact information, select the treats and quantity you want, and choose pickup or delivery with your preferred date and time. Add any allergy or dietary notes and special instructions before submitting. You will receive a confirmation by email once staff review your order.

## Field-by-Field Explanation

* **Your Name** (`customer_name`, text, required): Full name for the order; used for pickup identification.
* **Email Address** (`customer_email`, email, required): Where your confirmation and any follow-up questions will be sent.
* **Phone Number** (`customer_phone`, text, optional): Optional backup contact if we need to clarify your order quickly.
* **Easter Treats You Would Like to Order** (`treat_selection`, select_multiple, required): Check all items you want; choose Other and describe in Special Instructions if your treat is not listed.
* **Quantity** (`quantity`, text, required): Be specific, e.g., "1 gift basket" or "2 dozen hot cross buns."
* **Pickup or Delivery** (`pickup_delivery`, select_one, required): Delivery may be limited by distance and carry a fee that staff will confirm.
* **Preferred Pickup or Delivery Date** (`pickup_date`, date, required): Orders close a few days before Easter; we will confirm the exact slot.
* **Preferred Time** (`pickup_time`, time, optional): Approximate window; we will confirm a precise time where needed.
* **Dietary Restrictions or Allergies** (`dietary_notes`, text, optional): Critical for allergens; list nuts, gluten, dairy, or other concerns so we can advise on ingredients.
* **Special Instructions** (`special_instructions`, text, optional): Gift card text, ribbon color, or packaging notes.

## Before Publishing

Update the treat list and prices to match what you actually sell this season, and set a clear order cutoff date before Easter so customers are not promised unavailable items. Specify pickup location, hours, and delivery radius/fees outside the form if applicable. Include allergen information accurately and do not claim treats are allergen-free unless you can guarantee it. Orders containing personal contact data should be stored securely and only shared with staff who fulfill orders.

## Tips

* Order early — popular Easter items sell out in the final week.
* Double-check your pickup date and time before submitting to avoid a missed collection.
* If ordering for someone else, add their name and message in Special Instructions.
