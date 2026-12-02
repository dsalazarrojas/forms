# Train Ticket Booking Form - Help Guide

## Purpose
This form collects the information needed to request a train ticket booking. It is used by travelers to provide passenger details, journey information, and payment preferences so that the booking team can search availability and issue tickets. The form covers passenger identification, departure and arrival stations, travel date and time, class, party size, and special requests.

## How To Complete This Form
1. Enter the lead passenger's full name, email, and phone as they appear on your travel ID.
2. Provide departure and arrival stations, travel date, and preferred departure time; select a class of service.
3. Indicate the total number of passengers and add details for additional travelers if needed.
4. Choose a payment method and add any special requests such as accessibility or meal needs.

## Field-by-Field Explanation
- **Passenger Full Name** (`passenger_name`, text, required): Lead traveler's name matching their ID.
- **Email Address** (`passenger_email`, email, required): For confirmation and e-ticket delivery.
- **Phone Number** (`passenger_phone`, text, required): For booking updates and service alerts.
- **Departure Station** (`departure_station`, text, required): Starting station of the journey.
- **Arrival Station** (`arrival_station`, text, required): Destination station.
- **Travel Date** (`travel_date`, date, required): Desired travel date.
- **Preferred Departure Time** (`departure_time_preference`, time, optional): Approximate preferred departure time.
- **Class of Service** (`train_class`, select_one, optional): Economy, Business/First, Sleeper, or No Preference.
- **Number of Passengers** (`number_of_passengers`, number, required): Total travelers including yourself.
- **Additional Passenger Details** (`passenger_details`, text, optional): Names, ages, or ID details for companions.
- **Payment Method** (`payment_method`, select_one, required): Credit card, debit card, PayPal, or bank transfer.
- **Special Requests or Comments** (`special_requests`, text, optional): Accessibility, seating, or other notes.

## Before Publishing
This form collects a booking request, not a confirmed ticket — availability, fare, and schedule are determined when the request is processed, and you must confirm that passengers check the final itinerary before travel. Do not store full payment card numbers or other sensitive payment credentials in form responses; route payment through a PCI-compliant processor and collect only the method preference here. Display your cancellation, refund, and change policy before submission and confirm that submitted personal data is handled per your privacy policy. Timetables and prices change — make clear that the booked fare and schedule are as issued on the ticket, not as shown on the form.
