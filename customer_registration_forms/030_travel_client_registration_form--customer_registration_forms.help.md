# Travel Client Registration Form - Help Guide

## Purpose

This form registers an incoming guest with a travel operator, resort, or tour company before their trip begins. It is completed by the traveler — or by the person booking on their behalf — so the operator knows who is traveling, how to reach them en route, and how they plan to arrive. It collects the traveler's legal name and contact details, their arrival method, and any flight or cruise specifics needed to time airport or port pickups. Submitting it lets the operator assign a coordinator and prepare transfers before day one of the trip.

## How To Complete This Form

1. Enter your full legal name exactly as it appears on your passport or government ID in **Traveler Full Name**.
2. Provide your home address, the **Email Address** where you want confirmations sent, and a **Phone Number** that works during your trip.
3. Under **Arrival Method**, select every mode of transport you will use — for example, both Flying and Driving if you land and then pick up a rental car.
4. If you are flying, add airline preferences or assistance needs under **Air Travel Notes** and give your flight number and arrival time under **Flight Details**.
5. If you are arriving by sea, describe the cruise line, ship, disembarkation port, and date under **Cruise Details**.
6. If a travel agency booked your trip, enter its name under **Booking Agency (If Applicable)**.

## Field-by-Field Explanation

*   **Traveler Full Name** (`travel_client_info`, `text`, `required`): Your legal name exactly as it appears on your passport or government ID.
*   **Home Address** (`contact_details`, `text`, `optional`): Your full mailing address, including city, state or province, country, and postal code.
*   **Arrival Method** (`arrival_info`, `select_multiple`, `required`): Every mode of transport you will use to arrive — Driving, Flying, Boating, Biking, or Walking.
*   **Air Travel Notes** (`air_travel`, `text`, `optional`): Airline preference and any seating, mobility, or dietary assistance you need.
*   **Flight Details** (`flight_details`, `text`, `optional`): Flight number and scheduled arrival time closest to your check-in date.
*   **Cruise Details** (`cruise_details`, `text`, `optional`): Cruise line, ship name, disembarkation port, and date.
*   **Email Address** (`email`, `email`, `required`): Where booking confirmations and itinerary updates are sent.
*   **Phone Number** (`phone`, `text`, `required`): A mobile number reachable during your trip, including country code.
*   **Booking Agency (If Applicable)** (`travel_agency`, `text`, `optional`): The agency or advisor who booked this trip, if any.

## Before Publishing

*   State clearly in your form introduction whether airport or cruise-terminal transfers are included in the booking or cost extra — that context is why you are asking for flight and cruise details, and travelers give accurate details when they know why.
*   Do not ask for passport numbers or scans through this form unless your booking process truly requires them; if you do add them, link your privacy policy and describe how identity documents are stored and destroyed.
*   Adjust the **Arrival Method** options to your market — add "Train" if you serve rail travelers, or remove "Boating" if no water arrivals apply.
*   Make clear that submitting this registration does not itself confirm a reservation; link your booking terms and cancellation policy on the same page.
