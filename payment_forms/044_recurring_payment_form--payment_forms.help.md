# Recurring Payment Authorization Form - Help Guide

## Purpose
This form collects authorization to charge a customer on a repeating schedule for a membership, subscription, or ongoing service. It is used by businesses and organizations that bill the same amount at regular intervals. The form records who is paying, what the payment covers, the amount and frequency, the start date, and the payer's explicit authorization to be charged automatically.

## How To Complete This Form
1. Enter your full name, email, phone, and billing address.
2. Describe what the payment is for, then enter the amount, select the billing frequency, and choose the first payment date.
3. Select your preferred payment method, confirm the authorization to charge, acknowledge the cancellation policy, and add any notes before submitting.

## Field-by-Field Explanation
* **Full Name** (`full_name`, text, required): Legal name on the payment method.
* **Email Address** (`email`, email, required): Where receipts and billing notices will be sent.
* **Phone Number** (`phone`, text, optional): A number where billing questions can be directed.
* **Billing Address** (`billing_address`, text, required): Full address associated with the payment method.
* **Payment For** (`payment_for`, text, required): Short description of the product or service being billed.
* **Payment Amount** (`payment_amount`, number, required): Amount charged each cycle.
* **Payment Frequency** (`payment_frequency`, select one, required): How often charges occur (weekly through annually).
* **First Payment Date** (`start_date`, date, required): Date of the initial charge; future charges follow the selected frequency.
* **Preferred Payment Method** (`payment_method`, select one, required): ACH, credit card, or debit card. Card or bank details are collected separately through your secure payment processor, not in this form.
* **Authorization to Charge** (`authorization`, select one, required): Your explicit consent to recurring charges.
* **Cancellation Policy Acknowledgment** (`cancellation_ack`, select one, required): Confirmation that you understand how to cancel.
* **Additional Notes** (`additional_notes`, text, optional): Special instructions or questions.

## Before Publishing
Never collect full card numbers, bank account numbers, CVVs, or PINs directly in this form — wire the "Preferred Payment Method" selection to your PCI-compliant payment processor or hosted checkout, and collect sensitive payment details only there. Customize the "Payment For" description and cancellation instructions to match your actual terms (how and when a customer can cancel, notice period, and where to send the request) and link to your full billing terms. Retain authorization records for as long as recurring charges are active and for the period required by your payment processor or applicable regulations. This form records authorization; it does not itself process a payment, so make clear that charges will appear from your business name and that the customer will receive a receipt at the email they provide. Consult your payment processor's requirements for recurring-billing disclosures in your jurisdiction before going live.
