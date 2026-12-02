# Hotel Room Booking Request Form - Help Guide

## Purpose
This form lets a guest request a hotel room reservation online. Anyone planning a stay can use it to give the hotel their contact details, arrival and departure dates, room type, and the number of guests, along with any pickup, extra service, or special request. It collects the guest's name, email, and phone, the stay dates and room choice, guest counts, optional arrival and departure times, airport pickup preference, extra services, special requests, and the guest's agreement to the booking terms.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Guest Name** under which the reservation will be held, plus a valid **Email** and **Phone** for confirmation.
2. Pick your **Arrival Date** and **Departure Date**, then choose the **Room Type** and enter how many rooms and adults will stay. Add the **Number of Children** if children under 12 are coming.
3. Optionally set the **Arrival Time** and **Departure Time** so the front desk can be ready.
4. Tell us if you need **Airport Pickup** arranged and select any **Extra Services** you want.
5. Add any **Special Requests** and, optionally, tell us **How Did You Hear About Us**.
6. Agree to the **Booking Terms and Conditions** — a request cannot be submitted without this — and optionally give **Marketing Consent** for offers.

## Field-by-Field Explanation
* **Guest Name** (`guest_name`, `text`, required: true): The name the reservation will be held under.
* **Email** (`email`, `email`, required: true): Email address for the confirmation and receipts.
* **Phone** (`phone`, `text`, required: true): Phone number where the hotel can reach you about the reservation.
* **Arrival Date** (`arrival_date`, `date`, required: true): The date you plan to check in.
* **Departure Date** (`departure_date`, `date`, required: true): The date you plan to check out.
* **Room Type** (`room_type`, `select_one`, required: true): The type of room you want, such as Standard Room or Suite.
* **Number of Rooms** (`number_of_rooms`, `number`, required: false): How many rooms of the chosen type you need.
* **Number of Adults** (`adults`, `number`, required: true): How many adults will be staying.
* **Number of Children** (`children`, `number`, required: false): How many children under 12 will be staying, if any.
* **Arrival Time** (`arrival_time`, `time`, required: false): Approximate check-in time, so the front desk is ready.
* **Departure Time** (`departure_time`, `time`, required: false): Approximate check-out time on your departure date.
* **Would You Like Airport Pickup Arranged?** (`pickup_service`, `select_one`, required: false): Whether the hotel should arrange transport from the airport.
* **Extra Services** (`extra_services`, `select_multiple`, required: false): Additional services such as parking, early check-in, late checkout, or breakfast.
* **Special Requests** (`special_requests`, `note`, required: false): Anything specific, like a high floor, quiet room, or accessibility needs.
* **How Did You Hear About Us?** (`heard_about_us`, `select_one`, required: false): Where you found the hotel, for the marketing team.
* **Booking Terms and Conditions** (`terms_of_service`, `select_one`, required: true): Confirmation that you accept the hotel's booking terms.
* **Marketing Consent** (`marketing_consent`, `select_one`, required: false): Optional permission to email you about offers and events.

## Before Publishing
- Submitting this form creates a booking *request*, not a confirmed reservation. State clearly on the page what happens next (for example, that the hotel will confirm availability by email or phone), so guests are not surprised if a room is not available.
- **Booking Terms and Conditions** should be kept a required field so every request includes explicit agreement. If your hotel has a cancellation or deposit policy, link to it from the page so guests can read it before agreeing.
- **Marketing Consent** must be an opt-in, not something checked by default, and it should not be required. Keep it separate from the booking agreement.
- If the form will accept card details for deposits, make sure it complies with payment-card security rules; the current form does not collect any card information, so do not add a card field without reviewing that.
