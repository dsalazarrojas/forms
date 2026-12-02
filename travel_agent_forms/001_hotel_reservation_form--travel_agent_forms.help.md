# Hotel Reservation Form - Help Guide
## Purpose
This form books a hotel room for a guest and records the details a hotel or travel desk needs to confirm the stay. It is used by front-desk staff, reservation agents, or travel coordinators when a guest requests a room. It collects the guest's name and contact details, arrival and departure dates, room preferences, and any special requests.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Guest Name** and the **Arrival Date** and **Departure Date** for the stay.
2. Select a **Room Type** and state the **Number of Guests**.
3. Provide the **Guest Email** and **Guest Phone Number** for the confirmation.
4. Note which **Hotel Name** the reservation is for.
5. Add any **Special Requests** the guest has made.
6. Choose **Confirm Reservation** to finalize the booking, add **Notes for Staff** if needed, and submit.

## Field-by-Field Explanation
* **Guest Name** (`guest_name`, `text`, required): Full name of the guest who will stay at the hotel.
* **Arrival Date** (`arrival_date`, `date`, required): The check-in date.
* **Departure Date** (`departure_date`, `date`, required): The check-out date.
* **Room Type** (`room_type`, `select_one`, optional): The type of room the guest wants to book.
* **Number of Guests** (`number_of_guests`, `number`, optional): How many guests will stay in the room.
* **Guest Email** (`guest_email`, `email`, required): Where the confirmation and stay updates are sent.
* **Guest Phone Number** (`guest_phone`, `text`, optional): A number where the hotel can reach the guest.
* **Hotel Name** (`hotel_name`, `text`, optional): Which hotel or property the reservation is for.
* **Special Requests** (`special_requests`, `text`, optional): Requests such as extra pillows, a high floor, or accessibility help.
* **Confirm Reservation** (`confirm_reservation`, `select_one`, required): Whether to finalize or cancel the reservation.
* **Notes for Staff** (`notes_for_staff`, `text`, optional): Internal notes about payment or billing.
* **Booking Date** (`booking_date`, `date`, optional): The date the reservation is made.

## Tips

* Confirm the dates before submitting - arrival and departure dates are required and used to calculate the stay.
* Double-check the guest email so the confirmation reaches the right person.
* Add special requests at booking time so the front desk can prepare the room in advance.

## Before publishing

* Decide whether this form creates a real booking or only a request - if it creates a booking, add confirmation and cancellation policy details your property actually honors.
* Keep payment handling out of the form unless you have a secure payment flow; a confirmation-only form avoids implying payment was taken.
* Review your property's data-privacy rules before collecting guest emails and phone numbers, and limit who can view responses.
* If the form is used for multiple properties, confirm the Hotel Name field lists the actual properties so the reservation is routed correctly.
