# Supermarket Order Form - Help Guide

## Purpose

This form lets customers place a supermarket order for delivery or store pickup without calling or visiting in person. Customers use it to list the items they want, choose how and when they would like to receive them, and state how they plan to pay. The store team uses the details to assemble the order, confirm the total, and coordinate pickup or delivery.

## How To Complete This Form

1. Enter your contact details so the store can confirm the order and reach you with questions.
2. Choose whether you want delivery, store pickup, or an in-store order, and fill in the delivery address only if you chose delivery.
3. List the items you want in the Items to Order field, including quantities and any brand or size preferences.
4. Select your preferred pickup or delivery date and time, your payment method, and any substitutions or dietary notes, then submit.

## Field-by-Field Explanation

- **Customer Full Name** (`customer_name`, text, required): Your full name as the person placing the order.
- **Customer Email** (`customer_email`, email, required): An email address for the order confirmation and receipt.
- **Customer Phone** (`customer_phone`, text, required): A phone number the store can call about your order.
- **Order Type** (`order_type`, select_one, required): Whether the order is for delivery, store pickup, or in-store collection.
- **Delivery Address** (`delivery_address`, text, optional): The street address for delivery. Leave blank for pickup orders.
- **City** (`delivery_city`, text, optional): The city for the delivery address.
- **State** (`delivery_state`, text, optional): The state for the delivery address.
- **ZIP Code** (`delivery_zip`, text, optional): The ZIP code for the delivery address.
- **Items to Order** (`order_items`, text, required): The items and quantities you want, with any specific brands or sizes.
- **Preferred Pickup or Delivery Date** (`preferred_date`, date, optional): The date you would like to receive the order.
- **Preferred Pickup or Delivery Time** (`preferred_time`, time, optional): The time you would like to receive the order.
- **Payment Method** (`payment_method`, select_one, required): How you plan to pay; the store confirms the final total before charging anything.
- **Allergies or Dietary Notes** (`dietary_notes`, text, optional): Allergies or restrictions for the store to keep in mind when picking your items.
- **Substitution Preference** (`substitutions`, select_one, optional): What to do if an item is unavailable.
- **Additional Notes** (`order_notes`, text, optional): Any other instructions for assembling or delivering the order.

## Tips

- Be as specific as possible in the Items to Order field (include brands, sizes, and quantities) to avoid substitutions you didn't ask for.
- Double-check the delivery address and ZIP code if you chose delivery, since an incorrect address delays your order.
- Review your preferred date and time so the store can coordinate a pickup or delivery slot with you.

## Before Publishing

Decide before publishing how orders are confirmed: whether the customer receives an automatic confirmation email, a manual call, or both, and tell them what to expect. Do not add fields that ask customers to enter card numbers or other full payment details in this form; handle payment securely in person, on delivery, or through your own checkout. If your store handles food allergies, remember the dietary-notes field flags concerns but does not guarantee an allergen-free order, and make sure your staff understand the substitution policy you set. Confirm your delivery area and cutoff times so the store only accepts orders it can fulfill.
