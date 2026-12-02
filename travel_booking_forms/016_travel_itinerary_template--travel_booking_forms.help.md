# Travel Itinerary Intake Form - Help Guide

## Purpose

This form collects the trip details a travel agent needs to build a personalized itinerary for a traveler. Travelers provide their contact information, destination, dates, group size, and preferences, and describe what they want out of the trip. The agent uses the responses to plan transportation, lodging, and activities that match the traveler's budget and interests.

## How To Complete This Form

1. Answer the required fields, marked with an asterisk (*) after each label.
2. Enter your contact details first so the agent can confirm the itinerary with you.
3. Describe your destination, dates, and the number of travelers as precisely as you can.
4. Share your budget and any special requests — these help the agent tailor the plan.
5. Click submit to send your trip information to the agent.

## Field-by-Field Explanation

* **Your Name** (`traveler_name`, text, *required*):
	+ Enter the full name of the primary traveler so the agent can address you correctly.
* **Your Email** (`traveler_email`, email, *required*):
	+ Enter an email address where the finalized itinerary and confirmations can be sent.
* **Your Phone Number** (`traveler_phone`, text, *required*):
	+ Enter a phone number where the agent can reach you while planning the trip.
* **What is the purpose of this trip?** (`travel_type`, select_one, *required*):
	+ Pick the option that best describes why you're traveling, such as Business or Vacation. Choose Other if none fit.
* **Departure City** (`departure_city`, text, *required*):
	+ Enter the city and country you will be traveling from.
* **Destination** (`destination`, text, *required*):
	+ Enter the city and country you want to visit. You can name more than one place in the Tell Us About Your Trip field.
* **Departure Date** (`departure_date`, date, *required*):
	+ Select the date your trip begins.
* **Return Date** (`return_date`, date, *required*):
	+ Select the date your trip ends.
* **Number of Travelers** (`number_of_travelers`, number, *required*):
	+ Enter the total number of people traveling, including children.
* **Preferred Accommodation** (`accommodation_type`, select_one, *optional*):
	+ Choose the type of lodging you prefer — hotel, resort, vacation rental, or hostel — or select No preference.
* **Trip Budget** (`trip_budget`, number, *optional*):
	+ Enter the approximate total budget for the trip if you have one in mind. Leave blank if you'd rather discuss it with the agent.
* **Tell Us About Your Trip** (`trip_description`, text, *required*):
	+ Describe what you want to see and do, your travel style, and anything else that will help the agent build your itinerary.
* **Special Requests** (`special_requests`, text, *optional*):
	+ Note dietary needs, accessibility requirements, celebrations, or must-see stops.

## Before Publishing

- Make clear on the form that submitting it requests a quote or itinerary and does not reserve flights, hotels, or tours. Travelers should not assume their trip is booked until the agent confirms it separately.
- This form collects personal data (name, email, phone) and trip preferences. State how long you retain submissions and how travelers can ask to have their information removed, and use an HTTPS form endpoint.
- Confirm the purpose-of-trip and accommodation options match the kinds of trips you actually arrange before going live, so responses sort cleanly in your reports.
- Trip budget and special requests are optional on purpose — price-sensitive travelers may prefer to discuss budget directly. Avoid making them required if you want to encourage more responses.
