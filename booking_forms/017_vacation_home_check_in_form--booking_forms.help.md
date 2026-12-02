# Vacation Home Check-In Form - Help Guide
## Purpose
This form collects check-in details from guests arriving at a vacation rental or holiday home. It is used by guests to share their arrival timing and contact information and by hosts or property managers to prepare the home, arrange access, and communicate house rules. The completed form ensures a smooth arrival and clear expectations for the stay.

## How To Complete This Form
Enter your full name, email, and phone number, then provide your arrival and departure dates and estimated arrival time. Enter the number of guests and the property address or name, add an arrival contact person if someone else is coordinating, and confirm how you will receive access to the property. Add any special requests and acknowledge the house rules before submitting.

## Field-by-Field Explanation
* **Guest Full Name** (`guest_name`, text, required): Primary guest checking in — the name on the reservation.
* **Guest Email** (`guest_email`, email, required): For check-in instructions and confirmation.
* **Guest Phone** (`guest_phone`, text, required): For arrival coordination and day-of contact.
* **Arrival Date** (`arrival_date`, date, required): Date you will arrive at the property.
* **Estimated Arrival Time** (`arrival_time`, time, required): Approximate time you expect to arrive so the home can be ready.
* **Departure Date** (`departure_date`, date, required): Planned checkout date.
* **Number of Guests** (`number_of_guests`, number, required): Total occupants including the primary guest.
* **Property Address or Name** (`property_address`, text, required): Which home the check-in is for.
* **Arrival Contact Person** (`arrival_contact_person`, text, optional): Alternate contact for arrival if applicable.
* **Key or Access Code Instructions** (`access_code_ack`, select_one, required): How access will be handled.
* **Special Requests** (`special_requests`, text, optional): Accessibility, bedding, or timing needs.
* **House Rules Acknowledgment** (`agreement`, select_one, required): Confirms you have reviewed the rules for the stay.

## Tips
* Share accurate arrival times — early check-in may not be available if the property is still being prepared.
* Include all guests in the count; undisclosed extra guests may violate the rental agreement and affect safety capacity.

## Before publishing
Display your house rules, cancellation and refund policy, occupancy limits, and quiet hours alongside this form — do not rely on the acknowledgment checkbox alone. Never include actual key codes or lock combinations in the form or its help text; send access credentials through a separate, time-limited secure channel to the confirmed guest only. Tailor guest count and date options to your booking rules (minimum stay, check-in window) and include a privacy notice explaining how guest data will be stored and when it will be deleted. Clarify that submitting the form does not itself constitute a confirmed booking.
