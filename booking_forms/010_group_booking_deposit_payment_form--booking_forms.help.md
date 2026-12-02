# Group Booking Deposit Payment - Help Guide

## Purpose

This form collects the deposit for a confirmed group booking so the reservation can be held. It is used by the person responsible for paying — the group organizer or treasurer — who already has a booking reference or invoice from the venue or operator. The form gathers contact details, booking identifiers, group size and date, and the deposit amount and method so the payment can be matched to the correct reservation.

## How To Complete This Form

1. Enter your full name, email, and phone as they should appear on the receipt, plus the group or organization name if applicable.
2. Add the booking reference number from your confirmation email or invoice if you have one, along with the number of guests and the arrival or event date.
3. Enter the deposit amount exactly as shown on your invoice, without card details, and select how you will pay.
4. Add any billing notes such as a purchase order number and use the notes field for timing or invoicing requests.

## Field-by-Field Explanation

* **Full Name** (`booker_full_name`, text, required): Person responsible for the payment and receipt.
* **Email Address** (`contact_email`, email, required): For confirmation and receipt delivery.
* **Phone Number** (`contact_phone`, text, required): For questions about the booking or payment match.
* **Group or Organization Name** (`group_name`, text, optional): Helps link the payment to the right group booking if the booker name differs.
* **Booking Reference Number** (`booking_reference`, text, optional): From your confirmation. If you do not yet have one, leave blank and include identifying details in the notes.
* **Number of Guests** (`group_size`, number, required): Total guests covered by this deposit.
* **Arrival or Event Date** (`arrival_date`, date, required): Date the booking is for.
* **Deposit Amount** (`deposit_amount`, number, required): Numeric amount only. Do not include card numbers, CVVs, or bank credentials here.
* **Payment Method** (`payment_method`, select_one, required): How you will pay. Actual card or bank details are collected on the next secure checkout step, never in this form.
* **Billing Notes** (`billing_notes`, text, optional): PO number, finance contact, or invoicing address if different.
* **Additional Notes** (`additional_notes`, note, optional): Timing, partial-payment, or invoice requests.

## Before publishing

This form records an intent to pay a deposit; it does not itself charge a card or move money, and deposits are confirmed only after your secure payment processor completes the charge and you issue a receipt. Do not collect card numbers, CVVs, PINs, bank logins, or full account numbers in form fields or notes — route all payment data through a PCI-compliant checkout and retain deposit records only per your financial and privacy policy. Display your real deposit, cancellation, and refund terms, currency, and any non-refundable portion beside the form, and set the expected deposit amount so free-text entry can be validated against the invoice. Clarify that submitting the form without a completed payment does not hold the booking.
