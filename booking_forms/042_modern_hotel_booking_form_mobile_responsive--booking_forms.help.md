# Modern Hotel Booking Form — Help Guide

## Purpose

This form collects booking requests for a modern hotel stay and is optimized for mobile use. It is used by guests who want to reserve one or more rooms, specify dates and party size, and arrange optional pickup and special requests. The hotel uses the submission to check availability, confirm the reservation, and prepare for arrival.

## How to Complete This Form

1. Enter your full name, email address, and phone number so the hotel can send confirmation and pre-arrival details.
2. Select your check-in and check-out dates, number of guests, room type, and number of rooms.
3. Note whether you need airport or station pickup and add details if so, list any special requests, choose a payment preference, and confirm the booking terms before submitting.

## Field-by-Field Explanation

* **Guest Full Name** (`guest_name`, text, required): Name for the reservation.
* **Email Address** (`email`, email, required): Where confirmation will be sent.
* **Phone Number** (`phone`, text, required): Best number for booking updates.
* **Check-In Date** (`check_in_date`, date, required): Planned arrival date.
* **Check-Out Date** (`check_out_date`, date, required): Planned departure date.
* **Number of Guests** (`number_of_guests`, number, required): Total guests including children.
* **Room Type** (`room_type`, select_one, required): Standard, deluxe, suite, or family room.
* **Number of Rooms** (`number_of_rooms`, number, required): Rooms requested.
* **Do You Need Airport or Station Pickup?** (`pickup_needed`, select_one, optional): Whether to arrange transfer.
* **Pickup Details** (`pickup_details`, text, optional): Arrival time, flight or train number, and location if pickup is needed.
* **Special Requests** (`special_requests`, text, optional): Early check-in, accessibility, crib, or other needs.
* **Preferred Payment Method** (`payment_preference`, select_one, optional): How you plan to pay — card data is taken separately via secure channels.
* **I Agree to the Booking and Cancellation Terms** (`agree_to_terms`, select_one, required): Acknowledges the hotel’s terms.

## Before Publishing

Ensure the form layout is tested on mobile devices as intended, since this form targets phone users — keep field order short and avoid combining multiple pieces of data in one box. Do not collect full card numbers or CVVs in this form; route payment through your booking engine or a PCI-compliant payment link sent after availability is confirmed. Publish your room descriptions, occupancy limits, cancellation and no-show policy, and any local lodging taxes or fees on the page that hosts the form so guests know the terms before they agree. If you offer pickup, state coverage area, cost, and lead time clearly.
