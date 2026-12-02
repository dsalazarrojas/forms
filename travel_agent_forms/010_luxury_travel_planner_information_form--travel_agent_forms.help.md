# Luxury Travel Planner Information Form - Help Guide
## Purpose
The Luxury Travel Planner Information Form collects the trip details a travel advisor needs to plan a bespoke, high-end journey. Travelers use it to share their destinations, travel dates, budget, accommodation preferences, and special requests in one place. It helps the advisor build an accurate itinerary without endless back-and-forth emails.

## How To Complete This Form
1. Give the trip a short name so it is easy to refer to later.
2. Enter the traveler's full name and the best email and phone contact details.
3. List the destinations or countries you are considering.
4. Select the planned departure and return dates.
5. Enter how many people will travel and the approximate total budget.
6. Choose your accommodation preference and note any special requests.
7. Add any other details that will help plan the trip, then submit.

## Field-by-Field Explanation
* **Trip Name** (`travel_agent_forms`, text, optional): Give the request a short name, such as "Italy Anniversary Trip".
* **Travel Agency** (`agency_name`, text, optional): Name the travel agency or advisor arranging the trip, if any.
* **Client Name** (`client_name`, text, required): Enter the full name of the traveler planning this trip.
* **Email Address** (`travel_agent_email`, email, required): Enter the best email address for planning updates and confirmations.
* **Phone Number** (`travel_agent_phone`, text, optional): Enter a phone number where the traveler can be reached.
* **Preferred Destination** (`destination`, text, required): List the destination or countries you are considering.
* **Departure Date** (`departure_date`, date, required): Select the planned departure date.
* **Return Date** (`travel_dates`, date, optional): Select the planned return date.
* **Number of Travelers** (`number_of_travelers`, number, optional): Enter how many people will travel.
* **Trip Budget** (`budget`, number, optional): Enter the approximate total budget for the trip.
* **Accommodation Preference** (`accommodation_preference`, select_one, optional): Select the type of accommodation you prefer.
* **Special Requests** (`special_requests`, text, optional): Note dietary needs, accessibility requirements, or celebrations to arrange.
* **Additional Notes** (`travel_agent_note`, note, optional): Add any other details that will help plan the trip.

## Before Publishing
- This form collects personal contact details and travel preferences, so confirm with your team who may access the submitted information and follow your existing data protection practices before going live.
- Trip budgets are recorded in the form's chosen unit (for example, USD), so state the currency clearly in your confirmation email or page copy to avoid mismatched expectations.
- Accommodation and special-request options reflect common luxury preferences; review the dropdown list against the properties your agency actually offers.
- This form gathers trip information only — it does not book flights, hotels, or any travel services automatically.
