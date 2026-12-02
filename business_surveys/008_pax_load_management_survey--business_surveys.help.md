# Flight Passenger Load Management Survey - Help Guide

## Purpose
This survey captures how full a specific flight was: the flight's identity and schedule, its operational status, the passenger categories carried, boarded passengers versus seat capacity, and cargo weight. It is filled in by route planning, revenue management, or station staff after each surveyed flight so load trends can be compared across routes and aircraft types. The results feed capacity and pricing decisions, showing which sectors consistently run near capacity and which carry avoidable empty seats.

## How To Complete This Form
1. Identify the flight: number, date, scheduled departure time, flight type, and its status when you complete the survey.
2. Record the load: total passengers actually boarded, the seat capacity of the configuration used, passenger categories on board, and cargo weight.
3. Add the codeshare or return flight number if one applies, plus the aircraft type.
4. Use Notes for anything that changes how the figures should be read - offloads, weight unit differences, or unusual loads.

## Field-by-Field Explanation

* **Flight Number** (`flight_number`, text, required): The airline flight code for this sector, such as AA1234. One survey per flight number.
* **Flight Date** (`flight_date`, date, required): The scheduled date of departure for the surveyed flight.
* **Departure Time** (`flight_time`, time, required): Scheduled local departure time, so surveys from the same city can be told apart.
* **Flight Type** (`flight_type`, select_one, required): Whether this was a scheduled service, a charter, or a ferry (positioning) flight with no commercial passengers.
* **Flight Status** (`flight_status`, select_one, required): Operational status at the time you completed the survey - scheduled, departed, arrived, or canceled. Canceled flights are still worth recording.
* **Codeshare or Return Flight Number** (`flight_number2`, text, optional): A codeshare number marketed by a partner airline, or an associated return leg operated by the same aircraft. Leave blank if neither applies.
* **Passenger Categories On Board** (`passenger_type`, select_multiple, optional): Every category carried - adults, children, infants, seniors. Select all that apply.
* **Aircraft Type** (`aircraft_type`, text, optional): The model operating the flight, such as A320neo or 737-800, since cabin configurations differ by subtype.
* **Cargo Weight** (`cargo_weight`, number, optional): Total cargo load in kilograms. If your source figure is in pounds, enter it anyway and state the unit in Notes.
* **Notes** (`notes`, text, optional): Context for the numbers - offloaded bags or passengers, gauge changes to a different aircraft, or non-metric weight units.
* **Total Passengers Carried** (`total_passengers`, number, required): Final boarded count including infants if your airline counts them in load figures. Use actual boarding totals, not bookings held.
* **Available Seat Capacity** (`seat_capacity`, number, optional): Sellable seats in the configuration flown. With total passengers, this gives reviewers the load factor directly.

## Before Publishing
- This is an internal planning and reporting record. It is not a weight-and-balance calculation or an official loadsheet - never use it in place of dispatch documentation.
- Report boarded passengers, not sold seats; comparing bookings against capacity will overstate or understate true load factors.
- Keep cargo weight units consistent across surveys (kilograms preferred) and flag any exceptions in Notes, otherwise route comparisons will be wrong.
- Do not enter passenger names, booking references, or other personal data - this survey records aggregate load figures only.
