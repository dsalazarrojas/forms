# Small Booking Form With Conditional Logic - Help Guide

## Purpose

This form collects short-stay and small-group booking requests where the questions change based on what the guest is booking. It is used by travelers or event guests to request dates, party size, and preferences, and by the host or reservations team to confirm availability and arrange payment. The form gathers contact details, booking type, relevant dates, and any special requests.

## How To Complete This Form

1. Enter your name and email, and choose what you are booking — room stay, day trip, event space, or other — to reveal the relevant date fields.
2. Fill in the dates that apply to your selection, choose a room or space preference if relevant, and enter the total number of guests.
3. Select a preferred payment method and add any special requests before submitting. You will receive a confirmation once availability is checked.

## Field-by-Field Explanation

* **Booking Request** (`intro_note`, `note`, optional): Introductory guidance explaining that some fields appear conditionally.
* **Full Name** (`guest_name`, `text`, required): Name the reservation will be held under.
* **Email Address** (`email`, `email`, required): Confirmation and follow-up will go here.
* **Phone Number** (`phone_number`, `text`, optional): For arrival-day contact if email is not reachable.
* **What Are You Booking?** (`booking_type`, `select_one`, required): Determines which date fields are relevant. Choose the closest match.
* **Check-In Date** (`checkin_date`, `date`, optional): First night for room stays. Skip for tours or events.
* **Check-Out Date** (`checkout_date`, `date`, optional): Departure date for room stays. Must be after check-in.
* **Tour or Event Date** (`trip_date`, `date`, optional): Date of a day trip or event-space booking.
* **Room or Space Preference** (`room_type`, `select_one`, optional): Preferred accommodation or meeting space. Confirmed subject to availability.
* **Number of Guests** (`number_of_guests`, `number`, required): Total headcount including yourself.
* **Preferred Payment Method** (`payment_method`, `select_one`, optional): How you would like to pay after confirmation. No charge is taken at submission.
* **Special Requests** (`special_request`, `text`, optional): Accessibility, dietary, or other needs to prepare for.
* **How Did You Hear About Us?** (`how_did_you_hear`, `select_one`, optional): Optional feedback on outreach.

## Before publishing

Configure the conditional logic in your form builder so room dates, tour date, and room-preference fields only appear for the relevant booking type, and add validation that check-out is after check-in when both are filled. Tailor the booking-type and room options to inventory you actually offer, set a clear cancellation and refund policy on the confirmation page, and avoid implying instant confirmation if bookings are manually reviewed. Handle email and phone as personal data under your privacy notice, keep payment details off this intake form — collect them only through your secure payment step — and test the logic path for each booking type before going live.

## Tips

* Add a short note near the dates clarifying the property's time zone and check-in window so guests enter the correct day.
* Keep conditional rules simple; if a setting cannot be enforced in your builder, remove the condition and make the field optional instead of showing broken logic.
