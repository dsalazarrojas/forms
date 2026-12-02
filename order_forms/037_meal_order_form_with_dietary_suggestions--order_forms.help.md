# Meal Order Form With Dietary Suggestions - Help Guide

## Purpose
This form lets customers place a meal order and tell the kitchen about their dietary needs up front, so the team can suggest meals that actually fit. It collects the customer's name and contact details, the date and time the meal is wanted, pickup or delivery choice, the items ordered, and any dietary restrictions or allergies. Kitchen staff and order coordinators use the answers to prepare, confirm, and deliver the order correctly.

## How To Complete This Form
1. Enter your full name and the email address where you want the order confirmation.
2. Provide a phone number if you are happy to be called about your order (optional).
3. Pick the date and time you want your meal ready, then choose whether you will pick it up or have it delivered.
4. If you chose delivery, enter the full delivery address.
5. Select which meal this order is for (breakfast, lunch, dinner, or snack), then list the items you would like.
6. Select all dietary restrictions that apply, and use the allergies field for anything not listed (for example, shellfish or egg).
7. Add any final notes about how you would like the order prepared.

## Field-by-Field Explanation

* **Full Name**: text, required. Your name, so the kitchen can confirm the order with you.
* **Email Address**: email, required. Where your order confirmation and updates are sent.
* **Phone Number**: text, optional. Best number to reach you if the kitchen has questions.
* **Order Date**: date, required. The day you want your meal ready.
* **Order Time**: time, required. The time you want to pick up or receive the order.
* **Pickup or Delivery**: select_one, required. Choose pickup or delivery.
* **Delivery Address**: text, optional. Full street address, only needed for delivery.
* **Which Meal Are You Ordering?**: select_one, required. Breakfast, lunch, dinner, or snack.
* **Meal Items**: textarea, required. The dishes or items you want to order.
* **Dietary Restrictions**: select_multiple, optional. Gluten-free, lactose-free, vegan, vegetarian, nut-free.
* **Food Allergies**: text, optional. Allergies not captured by the restrictions list.
* **Order Notes**: textarea, optional. Preparation requests or other comments.

## Before Publishing
- The kitchen must actually be able to satisfy the dietary options shown here (gluten-free, lactose-free, vegan, vegetarian, nut-free). Do not list options the menu cannot deliver, or customers will place orders the kitchen cannot make.
- Emphasize that the form collects the customer's restrictions and allergies, but the customer is responsible for telling staff about allergies that are not listed; add a note near the allergies field if this form will be used publicly.
- Clarify internally how delivery orders are handled — the delivery address is only captured when "delivery" is selected, so pickup-only locations should hide it.
- Keep the confirmation email wording simple and confirm the exact date, time, and items back to the customer, since orders depend on the kitchen acting on this information.
