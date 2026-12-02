# Trip Preparation and Travel Details Checklist - Help Guide

## Purpose
This checklist helps a traveler (or a travel coordinator booking on someone's behalf) pull the key details of an upcoming trip into one place before departure day. It records where you are going, when, how, and where you are staying, then walks through the documents and essentials that most often get forgotten. Completed once per trip, it doubles as a leave-behind summary for family or colleagues who need to reach you.

## How To Complete This Form
1. Start with the basics: traveler name, destination, and departure location and date.
2. Add flight or service numbers, accommodation details, and your return date if the trip is round-trip.
3. Work through the Travel Documents Confirmed list and tick only what you have actually located and verified.
4. Use the Packing Checklist as you pack - it covers the categories travelers most often miss.
5. Enter an emergency contact, plus any agency details, special requests, and final notes.

## Field-by-Field Explanation

* **Traveler Name** (`traveler_name`, text, required) - Who is taking the trip; match the name on your ID for bookings.
* **Destination** (`trip_destination`, text, required) - The city and country (or cities) on this trip.
* **Departure Location** (`departure_location`, text, required) - Where the journey starts.
* **Departure Date** (`departure_date`, date, required) - The day you leave.
* **Departure Time** (`departure_time`, time, optional) - Scheduled departure time in local time at the departure point.
* **Return Date** (`return_date`, date, optional) - When you come back; skip it for one-way travel.
* **Flight or Service Numbers** (`flight_numbers`, text, optional) - Each leg's number in order, including connections.
* **Accommodation Details** (`accommodation_details`, text, optional) - Where you are staying, with address and confirmation number.
* **Travel Documents Confirmed** (`travel_documents`, select_multiple, required) - Every document you have verified for this trip, from passport to car-rental license.
* **Packing Checklist** (`packed_essentials`, select_multiple, optional) - Categories to tick off as you pack: adapters, medications, clothing, toiletries, payment methods, document copies.
* **Emergency Contact** (`emergency_contact`, text, required) - Who should be contacted if something happens during the trip.
* **Booking Agent or Agency** (`travel_agency_info`, text, optional) - Who arranged the trip and how to reach them.
* **Special Requests or Accessibility Needs** (`special_requests`, text, optional) - Anything pre-arranged with carriers or hotels.
* **Notes** (`travel_notes`, text, optional) - Practical extras like airport parking, pet care, or mail holds while away.

## Tips
* Verify document validity rules before ticking them off - many destinations require a passport valid for six months beyond your return date, and visa rules change often; check official government sources.
* Keep digital copies of confirmed documents separate from the originals when traveling.
* Share the completed checklist with your emergency contact so they know your itinerary.

## Before publishing
* Customize the Travel Documents Confirmed options for your audience - domestic travelers rarely need visas, while international trips may require entry permits or health certificates depending on destination rules at the time of travel.
* Consider adding company-specific items (expense approval, travel authorization number) if this will be used for business travel.
* Entry requirements, health certificates, and travel advisories change frequently - link this form to your official government travel guidance rather than baking advice into the form itself.
* Decide whether completed checklists are stored (personal use versus HR/travel-file retention) and tell users which before rollout.
