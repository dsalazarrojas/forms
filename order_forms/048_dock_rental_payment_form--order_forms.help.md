# Dock Rental Payment Form - Help Guide

## Purpose
The Dock Rental Payment Form collects reservation and payment details from customers renting a dock slip, boat lift, or berth at a marina. Marina office staff use it to record who is renting which unit, the rental period, and the amount paid. It gathers the renter's contact information, the unit and reservation dates, the total cost, and how payment was made. Submit it after finalizing the rental so the office can confirm the reservation and apply the payment.

## How To Complete This Form
1. Have your rental agreement handy so you can copy the unit number, dates, and total cost accurately.
2. Enter the renter's name and contact details.
3. Select the unit type, enter the unit number, and set the start and end dates of the rental.
4. Enter the total cost, choose a payment method, and add any payment reference details.
5. Add any notes the marina should know, then review and submit.

## Field-by-Field Explanation

* **Renter Name** (`renter_name`, text, required): Enter the full name of the person responsible for this dock rental.
* **Email** (`email`, email, required): Enter an email address where the marina can send the payment receipt and reservation confirmation.
* **Phone** (`phone`, text, optional): Enter a phone number the marina can call if there are questions about the rental or payment.
* **Unit Number** (`unit_number`, text, required): Enter the number or letter of the dock unit being rented (for example, D-12 or 34). Contact the marina office if you don't know it.
* **Unit Type** (`unit_type`, select_one, required): Select the kind of unit you are renting (Docker, Boat Lift, Slip, or Berth).
* **Reservation Start Date** (`reservation_start_date`, date, required): Enter the first day of your rental period.
* **Reservation End Date** (`reservation_end_date`, date, required): Enter the last day of your rental period, on or after the start date.
* **Total Cost** (`total_cost`, number, required): Enter the total amount due for the rental period in dollars (for example, 350 for $350.00).
* **Payment Method** (`payment_method`, select_one, required): Select how you plan to pay, or have paid, for this rental (Cash, Credit Card, or Bank Transfer).
* **Payment Method Details** (`payment_method_details`, text, optional): Add a transaction reference such as the last four digits of a card or a transfer confirmation number. Never enter your full card number.
* **Payment Date** (`payment_date`, date, optional): Enter the date the payment was made, or leave blank if it is made on submission.
* **Notes** (`notes`, note, optional): Add anything else the marina should know, such as boat size or expected arrival time.

## Before publishing
- Decide whether renters pay online or after submitting this form, and update the payment method options to match how you actually collect payments.
- Never use this form to collect or store full credit card numbers; route card payments through a PCI-compliant processor and record only a reference here.
- Confirm the dock unit list (numbers and types) matches your current inventory so the dropdown and free-text unit entry stay accurate.
- Check with your marina's business office whether rental fee records need to be kept for tax or reporting purposes, and how long to retain them.
