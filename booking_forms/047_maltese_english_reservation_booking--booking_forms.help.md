# Hotel Reservation for Maltese-English Cultural Event - Help Guide
## Purpose
This form reserves a hotel stay linked to a Maltese-English cultural and language program in Malta. It is used by participants who need accommodation while attending courses, tours, or combined programs. The form collects your contact details, check-in and check-out dates, party size, preferred room type, which program you are attending, and any special requests so the hotel can prepare for your arrival.

## How To Complete This Form
Enter the name the booking should be held under and your email for the confirmation. Choose your check-in and check-out dates, then select the number of guests and your preferred room type. Indicate which Maltese-English program brings you to Malta and add any accessibility, dietary, or arrival-time notes before submitting.

## Field-by-Field Explanation
- **Guest Full Name** (`guest_name`, `text`, required): The name on the reservation and at check-in.
- **Email Address** (`guest_email`, `email`, required): Where we will send the booking confirmation and any changes.
- **Phone Number** (`guest_phone`, `text`, optional): For urgent arrival updates from the hotel; leave blank if you prefer email only.
- **Check-In Date** (`reservation_date`, `date`, required): Your planned arrival date.
- **Check-Out Date** (`checkout_date`, `date`, required): Your planned departure date; must be after check-in.
- **Number of Guests** (`party_size`, `select_one`, required): Total people staying in the room.
- **Preferred Room Type** (`room_type`, `select_one`, required): Choose Standard, Deluxe, Superior, or Suite based on availability.
- **Event You Are Attending** (`event_attendance`, `select_one`, optional): Helps the hotel group program participants and share relevant logistics.
- **Special Requests** (`special_requests`, `text`, optional): Accessibility needs, dietary requirements, late arrival, or other notes for hotel staff.

## Before Publishing
This form collects a reservation request, not a guaranteed booking - confirm that submissions route to a reservation system or staff member who can confirm availability and rates before charging. Check-in and check-out validation should enforce that departure is after arrival, and room-type options should match what the partner hotel actually offers. Do not add payment-card fields to this form; handle deposits and cancellations through your secure booking or payment system with clear terms shown separately.
