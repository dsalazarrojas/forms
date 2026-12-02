# Helipad Helicopter Reservation Form - Help Guide

## Purpose

This form collects requests for helicopter charters and helipad reservations from passengers, corporate travel coordinators, or operations staff. It is used to match an aircraft and landing slot to the trip and to coordinate ground services. The form gathers contact information, flight date and time, departure and destination, passenger count, cargo details, and any special requirements.

## How To Complete This Form

1. Enter the primary contact name, phone, and email so the operations team can confirm the slot and send the flight briefing.
2. Select the flight date, preferred departure time, and trip type, then enter departure and destination helipads or locations and the number of passengers.
3. Describe luggage or cargo, select the purpose of flight and any ground services needed, and add special requirements before submitting. You will receive a written confirmation only after availability, weight and balance, weather, and air-traffic approvals are checked.

## Field-by-Field Explanation

* **Helicopter Reservation Request** (`reservation_intro`, `note`, optional): Guidance that all bookings depend on aircraft, weather, and regulatory approval.
* **Contact Name** (`contact_person`, `text`, required): Person responsible for the booking and day-of-flight decisions.
* **Contact Phone** (`contact_phone`, `text`, required): Reachable number for schedule changes or weather delays.
* **Contact Email** (`contact_email`, `email`, required): Confirmation and pre-flight briefing will be sent here.
* **Flight Date** (`booking_date`, `date`, required): Preferred date. Alternatives may be offered if the aircraft or pad is unavailable.
* **Preferred Departure Time** (`booking_time`, `time`, required): Requested departure time. Final slot is assigned after review.
* **Trip Type** (`trip_type`, `select_one`, required): One-way, round-trip, or multi-stop charter.
* **Departure Helipad or Location** (`departure_details`, `text`, required): Origin pad, airport, or address with city and identifier.
* **Destination Helipad or Location** (`arrival_details`, `text`, required): Destination pad or address. For multi-stop trips, list stops in order.
* **Number of Passengers** (`passenger_count`, `number`, required): Total passengers excluding crew. Final capacity depends on aircraft and load.
* **Luggage and Cargo** (`luggage_details`, `text`, optional): Weight and dimensions of bags or cargo for weight-and-balance checks.
* **Purpose of Flight** (`purpose_of_flight`, `select_one`, optional): Business, leisure, medical, aerial work, cargo, or other.
* **Ground Services Needed** (`facilities_needed`, `select_multiple`, optional): Fuel, transport, hangar, catering, or customs assistance.
* **Special Requirements or Notes** (`special_requirements`, `text`, optional): Accessibility, hazardous materials, or operational notes for the crew.

## Before publishing

Customize helipad names, service options, and passenger or weight limits to your actual fleet and landing agreements, and state clearly that submitting the form is a request — not a confirmed booking — pending operator acceptance, weather, and civil aviation or air-traffic control approval. Do not imply that any helipad or time slot is guaranteed, and do not present the form as meeting regulatory safety or certification requirements; the operator remains responsible for dispatch, pilot qualification, and safety decisions. Remove the old internal submitter-tracking fields (IP, submitter location, form ID) unless you have a documented, lawful purpose, and apply your privacy notice to contact and itinerary data.

## Tips

* Add a clear cancellation and weather-delay policy on the confirmation page so clients understand rebooking rules.
* If you serve multiple jurisdictions, note that flight availability is subject to local landing permissions and operating hours.
