# Stripe Cookie Order Form - Help Guide

## Purpose

This form lets customers place a cookie order online and pay with Stripe. The bakery uses it to collect the customer's contact details, the cookie types and quantity, pickup or delivery preference, and the date the order is needed. Payment is taken securely through Stripe after the order is placed, and the confirmation and receipt go to the customer's email.

## Before publishing

- Payment happens through Stripe Checkout after submission. This form never asks for card numbers or payment details, and it must never ask customers for API keys or internal configuration values — those live on the server only.
- Confirm your actual cookie menu matches the cookie types listed, and update the list whenever the menu changes.
- If you offer delivery, confirm your delivery area and fees in your confirmation email, since the form collects the address but not delivery pricing.
- Orders placed through this form are requests; confirm pickup or delivery availability before committing to a fulfillment date.

## How to complete this form

1. Enter your name and email, plus a phone number if you want to be reachable by call.
2. Select the cookie types you want and enter the total quantity in dozens.
3. Choose pickup or delivery, then select the date you need the cookies. If you chose delivery, provide the delivery address.
4. Add any special instructions, choose a payment method, and submit.
5. You will receive an order confirmation and payment link by email.

## Field guide

- **Your name / Email address**: Used for the order and for sending the confirmation and receipt. Required.
- **Phone number**: Optional contact detail.
- **Which cookies would you like to order?**: Select the types you want. Required.
- **Quantity**: Total number of dozens needed. Required.
- **Pickup or delivery?**: How the cookies will be received. Required.
- **Pickup or delivery date**: When you need the cookies. Required.
- **Delivery address**: Required only when delivery is selected.
- **Special instructions**: Optional notes about allergies, wrapping, or messages.
- **Payment method**: Card via Stripe or cash on pickup. Required.
