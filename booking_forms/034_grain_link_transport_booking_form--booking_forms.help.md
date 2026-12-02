# Grain Link Transport Booking Form - Help Guide

## Purpose

This form books a grain transport job by collecting everything the logistics team needs to arrange the load: company and contact details, the type and quantity of grain, pickup and delivery locations, and the preferred date. Farmers, elevators, and grain traders submit it to request a truck for a specific load. The transport team uses the answers to assign the right vehicle and driver and to confirm the booking.

## How To Complete This Form

1. Fill in the requesting company and a contact who can be reached on the day of pickup.
2. Give accurate quantities and locations — the truck size and routing depend on these.
3. Select any truck or trailer requirements so the right equipment is assigned.
4. Add special handling instructions in the notes fields if the driver needs them.

## Field-by-Field Explanation

* **Company name** (`company_name`, `text`, required)
	+ The company requesting the grain transport.
* **Contact person** (`contact_name`, `text`, required)
	+ The person we should contact about this booking.
* **Email address** (`contact_email`, `email`, required)
	+ We will send the booking confirmation here.
* **Phone number** (`contact_phone`, `text`, required)
	+ A number where we can reach you on the day of pickup.
* **Grain type** (`grain_type`, `select_one`, required)
	+ Select the type of grain to be transported.
* **Estimated quantity (tons)** (`quantity_tons`, `number`, required)
	+ How much grain needs to be moved.
* **Pickup location** (`pickup_location`, `text`, required)
	+ Farm, elevator, or facility address where the grain is loaded.
* **Delivery location** (`delivery_location`, `text`, required)
	+ Destination address or port/elevator where the grain is unloaded.
* **Preferred pickup date** (`pickup_date`, `date`, required)
	+ The date you want the load picked up.
* **Preferred pickup time** (`preferred_time`, `time`, optional)
	+ Optional — time of day you prefer.
* **Truck or trailer requirements** (`truck_requirements`, `select_multiple`, optional)
	+ Select all that apply, such as tarped, hopper, or temperature-controlled equipment.
* **Moisture content (optional)** (`moisture_content`, `number`, optional)
	+ If known, the grain's moisture percentage for handling planning.
* **Special handling instructions** (`special_handling`, `text`, optional)
	+ Anything the driver needs to know, such as access restrictions or loading equipment.
* **Additional notes** (`notes`, `text`, optional)
	+ Any other details for the transport team.

## Before Publishing

* This form collects a booking request only; do not imply that submitting it guarantees a truck or locks in rates. Confirm in the confirmation message that the booking is subject to availability and written confirmation.
* Contact details are used to arrange the load — store them securely and state that they will not be shared with third parties beyond the driver or logistics partners involved in the job.
* If the form is public, set clear expectations about lead time (for example, how far in advance bookings must be placed) so urgent requests are not misunderstood.
* Payment terms are not part of this form; make it clear that rates and payment are agreed separately so the form is not mistaken for a contract.

Tips:

* Accurate tonnage and exact locations let the logistics team assign the right truck the first time.
* List any access restrictions (narrow roads, loading hours, gate codes) in the special handling field.
* Submit the booking well ahead of the pickup date to improve availability.
