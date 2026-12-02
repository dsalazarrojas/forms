# Stripe ACH Hotel Reservation Form - Help Guide
## Purpose
This form lets guests reserve a hotel room and authorize payment by ACH (bank transfer) through Stripe. It is filled out by guests who want to confirm a reservation before they arrive. The form collects guest contact details, arrival and departure dates, room preferences, and the bank account information used to pay for the stay.

## How To Complete This Form
1. Start by entering the guest's contact details, including full name, email, and phone number.
2. Select your arrival and departure dates and choose the room type you want.
3. Enter any room preferences or a booking reference if you have one.
4. In the Payment section, enter the bank routing and account numbers for the account that will pay for the stay. Have your checkbook or banking app handy.
5. Read the ACH authorization and policy notes, then submit.

## Field-by-Field Explanation

### Reservation Details
* **About This Reservation** (`reservation_intro`, `note`, required): Read this page for context and have your bank details ready before you begin.
* **Guest Full Name** (`guest_name`, `text`, required): Enter the guest's full name as it appears on a government-issued ID.
* **Guest Email** (`guest_email`, `email`, required): Enter the email address where you want to receive the reservation confirmation.
* **Guest Phone** (`guest_phone`, `text`, required): Enter a phone number where the hotel can reach you about your reservation.
* **Arrival Date** (`arrival_date`, `date`, required): Select the date you plan to check in.
* **Departure Date** (`departure_date`, `date`, required): Select the date you plan to check out.
* **Number of Guests** (`guest_count`, `number`, optional): Enter how many people will stay in the room, including yourself.
* **Room Type** (`room_type`, `select_one`, required): Select the type of room you would like to book.
* **Room Preferences and Special Requests** (`room_preferences`, `text`, optional): Note any requests such as a high floor, extra bedding, or accessibility needs.
* **Booking Reference or Promo Code** (`booking_reference`, `text`, optional): Enter any booking reference or promo code you were given; leave blank if you do not have one.

### Payment
* **Payment Account Holder Name** (`account_holder_name`, `text`, required): Enter the name of the person or business that owns the bank account used for payment.
* **Bank Routing Number** (`bank_routing_number`, `text`, required): Enter the 9-digit ABA routing number for the bank account that will pay for this reservation.
* **Bank Account Number** (`bank_account_number`, `text`, required): Enter the bank account number to be debited for the stay. Confirm the digits carefully.
* **ACH Payment Authorization** (`ach_authorization_note`, `note`, optional): By submitting this form you authorize the hotel to debit the bank account above through the ACH network for the total amount of your stay. ACH debits typically take 1-3 business days to clear.

### Wrap-Up
* **Additional Comments** (`additional_comments`, `text`, optional): Use this space for any other information you want the hotel to know.
* **Payment and Cancellation Policy** (`policy_note`, `note`, optional): Review the hotel's cancellation window and any applicable fees before submitting. Contact the front desk if you need to change or cancel your reservation.
* **Confirmation** (`confirmation_note`, `note`, optional): After you submit, the hotel will email a confirmation with your reservation details and total charge. Contact the front desk if you do not receive it within one business day.

### Tips
* Double-check your bank routing and account numbers before submitting — a wrong digit will delay or fail payment.
* Make sure the arrival and departure dates are correct, since the charge is based on your length of stay.
* If you have questions about ACH payment or cancellation terms, call the front desk before submitting.

## Before Publishing
* ACH debits move real money from a guest's bank account. Make sure your Stripe account has ACH payments enabled and that the authorization wording in this form has been reviewed by your legal or accounting team before you collect any bank details.
* This form collects bank routing and account numbers. Restrict who can view submissions, keep them no longer than needed, and consider Stripe's hosted payment elements so bank data goes directly to Stripe instead of through your own server.
* Confirm the cancellation, refund, and fee language matches what your hotel actually enforces before publishing.
* Test the form end to end with a small, real payment before opening it to guests.
