# Hotel Reservation Request Form - Help Guide

## Purpose
This form lets guests request a room reservation at the hotel. It is filled out by the person booking the stay and collects contact details, room preference, dates, and any special needs. Front desk and reservation staff use the submitted information to check availability and confirm the booking by email or phone.

## How To Complete This Form
To complete this form, follow the steps below:

1. Enter the guest's full name and an email address so we can send the confirmation.
2. Add a phone number if you would like us to be able to call you about the booking.
3. Select the room type you prefer and enter the number of guests staying.
4. Choose your check-in and check-out dates, plus an estimated arrival time if you know it.
5. Describe any special requests, such as accessibility needs or extra bedding.
6. Add any final notes and submit the form.

## Field-by-Field Explanation

* **Full Name** (`full_name`, `text`, required: true): Enter the name of the guest making the reservation.
* **Email Address** (`email_address`, `email`, required: true): Enter the email address where we can send the reservation confirmation.
* **Phone Number** (`phone_number`, `text`, required: false): Enter a phone number in case we need to reach you about your stay.
* **Room Type** (`room_type`, `select_one`, required: true): Select the type of room you would like to reserve.
	+ Options: Single Room, Double Room, Twin Room, Suite, Deluxe Room, Family Room
* **Number of Guests** (`number_of_guests`, `number`, required: true): Enter how many adults and children will stay in the room.
* **Check-In Date** (`check_in_date`, `date`, required: true): Select the date you plan to arrive.
* **Check-Out Date** (`check_out_date`, `date`, required: true): Select the date you plan to depart.
* **Preferred Arrival Time** (`arrival_time`, `time`, required: false): Select an estimated arrival time so we can have the room ready.
* **Special Requests** (`special_requests`, `text`, required: false): Tell us about accessibility needs, bedding preferences, or any other special requests.
* **Additional Notes** (`additional_notes`, `text`, required: false): Add anything else we should know about your stay.

## Before Publishing
Before publishing this form, confirm which room types are actually available so the options match your current inventory, and remove any that do not apply. This form captures a reservation *request*, not a confirmed booking, so make sure staff reply with availability and a price before any payment is taken. Include a note on the page stating that the hotel will confirm by email or phone. Check that your check-in/check-out date policy and cancellation terms are visible to guests elsewhere on the site, since they are not collected on this form. Review how submissions are stored and follow your local data protection rules for collecting guest contact details.

## Tips
Check that your check-out date is later than your check-in date before submitting. The more detail you provide in the special requests field, the better we can prepare your room.
