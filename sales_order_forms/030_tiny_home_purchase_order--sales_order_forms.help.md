# Tiny Home Purchase Order - Help Guide

## Purpose
This form records a customer's order for a tiny home build. The buyer or the sales team fills it out at the point of purchase to capture the buyer's contact information, the chosen model and package, the agreed pricing and payment details, and the delivery plan. It collects everything needed to start a build and prepare the delivery.

## How To Complete This Form
1. Enter the buyer's full name, email, phone, and mailing address.
2. Choose the home model, length, and package level, and describe any custom specifications.
3. Enter the total purchase price, deposit amount, payment method, and payment terms.
4. Provide the target delivery date, delivery address, and any access or site notes.
5. Add any final order notes and submit.

## Field-by-Field Explanation

### Buyer Information
* **Full Name** (`buyer_name`, text, required): Enter the full name of the buyer placing the order.
* **Email Address** (`buyer_email`, email, required): We will send order documents and payment details to this email.
* **Phone Number** (`buyer_phone`, text, required): A phone number where we can reach you about the order.
* **Mailing Address** (`buyer_address`, text, required): Your current mailing address for order paperwork.

### Home Specifications
* **Home Model** (`home_model`, select_one, required): Choose the floor plan model you are ordering.
* **Home Length** (`home_length`, select_one, required): Select the length of the tiny home trailer.
* **Package Level** (`package_level`, select_one, required): Choose the build package and level of finishes.
* **Custom Specifications** (`custom_specifications`, textarea, optional): Describe any custom features, finishes, or layout changes requested.

### Pricing and Payment
* **Total Purchase Price** (`total_price`, number, required): Enter the total agreed price of the tiny home, including options.
* **Deposit Amount** (`deposit_amount`, number, required): Enter the deposit paid to reserve the build.
* **Payment Method** (`payment_method`, select_one, required): Select how the deposit and balance will be paid.
* **Payment Terms** (`payment_terms`, text, optional): Enter the agreed schedule for the deposit and remaining balance.

### Delivery
* **Delivery Date** (`delivery_date`, date, required): Select the target date for delivery of the completed home.
* **Delivery Address** (`delivery_address`, text, required): Enter the street address where the tiny home will be delivered and set up.
* **Delivery Notes** (`delivery_notes`, textarea, optional): Add access, site, or scheduling notes for the delivery crew.
* **Order Notes** (`order_notes`, textarea, optional): Add any other notes or questions about the order.

## Before publishing
- Treat this form as an order-intake document, not a legally binding contract. Have a real purchase agreement reviewed by your attorney, and send it to the buyer alongside the completed form.
- Confirm how deposits are handled and refunded before going live, and state those terms clearly to the buyer so the deposit amount is not assumed to be non-refundable.
- Keep the model, length, and package options in sync with what your builder actually offers; an option list that includes builds you do not make creates orders you cannot fulfill.
- Verify that financing is offered and described accurately if it appears in the payment options; do not imply credit approval through this form alone.
- Confirm the delivery date with the build and delivery teams before promising it, since a tiny home delivery depends on trailer, permitting, and site-readiness.
