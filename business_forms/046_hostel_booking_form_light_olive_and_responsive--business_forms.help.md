# Hostel Room Booking Request - Help Guide

## Purpose

Use this form to request a room at the hostel for specific dates. It is for travelers booking directly with the hostel who need to specify dates, room preferences, and contact details. Each submission creates a booking inquiry that staff review and confirm based on availability.

## How To Complete This Form

1. Select your check-in and check-out dates and choose the room type you prefer.
2. Enter the guest name, email, and phone — these are used for the confirmation.
3. Add a preferred room number if you have one, plus the number of guests and estimated arrival time.
4. Select your payment method and use the special requests field for accessibility needs or questions.
5. Re-enter your email to confirm it and submit the request.

## Field-by-Field Explanation

* **Check-In Date** (`checkin`, date, required): Planned arrival date.
* **Check-Out Date** (`checkout`, date, required): Planned departure date.
* **Room Type** (`room_type`, select_one, required): Preference — Single Bed, Double Room, Triple Room, or Dormitory Bed.
* **Preferred Room Number** (`room_number`, text, optional): Specific room request, if any; leave blank if flexible.
* **Guest Full Name** (`name`, text, required): Full name for the reservation holder.
* **Guest Email** (`email`, email, required): Email where booking confirmation will be sent.
* **Guest Phone** (`phone`, text, required): Phone number for booking contact.
* **Estimated Arrival Time** (`arrival_time`, time, optional): Expected arrival time on check-in day.
* **Number of Guests** (`guest_count`, number, required): Total guests included in this booking.
* **Payment Method** (`payment_method`, select_one, optional): Preference — Credit Card, Bank Transfer, Pay in Person, or Other.
* **Special Requests** (`message`, note, optional): Accessibility needs, late check-in notes, or questions for staff.
* **Confirm Email Address** (`confirm_email`, email, required): Re-enter email to ensure it is correct.

## Before Publishing

Update room types, pricing, and cancellation terms to match your current offering and link to the full booking policy. Remove the "light olive and responsive" style label from any public title — it describes a theme, not the use case. If you take payments online, add a clear statement about when payment is charged and how confirmations are sent. Do not guarantee availability on submission; state that bookings are confirmed by staff reply.

## Tips

* Check that your check-out date is after your check-in date before submitting.
* Add an estimated arrival time if you expect to arrive late so staff can arrange check-in.
