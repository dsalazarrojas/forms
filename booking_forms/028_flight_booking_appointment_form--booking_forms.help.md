# Flight Booking Appointment Form — Help Guide

## Purpose

This form requests a flight-booking appointment so an agent can search fares and hold options for you. It is used by travelers who want help choosing flights and by the booking team who needs contact details, route, dates, cabin preference, and passenger count to build a quote.

## How To Complete This Form

1. Enter your full name, email, and phone so we can send your options and e-ticket.
2. Add your departure and destination cities or airports, plus your departure date and return date if round-trip.
3. Choose a preferred departure time window, cabin class, and the number of passengers.
4. Add any baggage, accessibility, or seating requests and tell us how you prefer to be contacted, then submit.

## Field-by-Field Explanation

* **Full Name** (`customer_name`, text, required): As on your passport or government ID.
* **Email Address** (`customer_email`, email, required): For confirmations and e-tickets.
* **Phone Number** (`customer_phone`, text, required): For same-day or urgent flight changes.
* **Departure City or Airport** (`departure_city`, text, required): City or 3-letter airport code.
* **Destination City or Airport** (`destination_city`, text, required): Where you are flying to.
* **Departure Date** (`travel_date`, date, required): Outbound flight date.
* **Return Date** (`return_date`, date, optional): Leave blank for one-way.
* **Preferred Departure Time** (`travel_time`, select_one, optional): Time window — we will confirm the exact flight with you.
* **Cabin Class** (`flight_class`, select_one, required): Economy, premium economy, business, or first class.
* **Number of Passengers** (`number_of_passengers`, number, required): Total travelers including yourself.
* **Additional Requests** (`additional_requests`, text, optional): Baggage, wheelchair access, dietary needs, or seat preferences.
* **Preferred Contact Method** (`contact_preference`, select_one, optional): Email, phone, or either.

## Before Publishing

* **Do not collect payment card data in this form.** This form is for requesting flight options, not charging a purchase. If you handle payment, do so through a dedicated, PCI-compliant checkout after the traveler has approved an itinerary — never store full card numbers, CVVs, or expiry dates in form responses.
* **This is a request, not a ticket.** Make clear that submission does not reserve a seat or price; an agent will confirm availability and fares. List your response time, how you handle schedule changes, and your cancellation and refund summary.
* **Explain data handling.** You collect passport-style names and contact details. State who sees the data, how long you retain it, and that you will only use it for booking and travel updates.
* **Customize routes and providers.** Edit any example airport codes, cabin options, or contact channels to match your actual inventory and airline partners before going live.
