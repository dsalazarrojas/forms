# Fleet Vehicle Requisition Request

## Purpose
This form requests a fleet vehicle for a work assignment, capturing who needs it, what type of vehicle is suitable, and when and why it is needed. It is used by employees or managers needing transportation and by the fleet coordinator who assigns and dispatches vehicles. Each submission covers one requisition for one assignment period.

## How to Complete This Form
Enter your name and department, then specify the preferred make and model, category, and acceptable powertrains. Indicate the urgency and the business purpose with the exact dates you need the vehicle, add any color or access preferences, and submit. Leave the reference ID for staff to complete and await fleet confirmation before assuming a vehicle is reserved.

## Field-by-Field Explanation

* **Requisition Reference ID (Staff Use)** (`vehicle_id`, text, optional): Leave blank; staff assigns the tracking number.
* **Requestor Name and Department** (`user_id`, text, required): Your full name and cost center or team.
* **Vehicle Requested — Make and Model** (`vehicle_name`, text, required): Preferred vehicle, e.g., Ford Transit.
* **Vehicle Category Needed** (`vehicle_category`, select one, required): Sedan, SUV, Truck or Van, or Other.
* **Preferred Powertrain** (`vehicle_type`, select multiple, optional): Petrol, Diesel, Hybrid, or Battery Electric.
* **Color Preference (Optional)** (`vehicle_color`, text, optional): Desired color or any.
* **Request Urgency** (`vehicle_status`, select one, required): Needed Immediately, Needed Within Two Weeks, or Planned — Future Reservation.
* **Business Purpose and Dates Needed** (`assigned_tool`, text, required): Job details, destination, and start and end dates.

## Before Publishing

Map categories and powertrain options to your actual fleet and update urgency levels to match your dispatch SLA. Link to your driver eligibility, insurance, and fuel or charging policies, and clarify that submitting a requisition does not guarantee availability until fleet confirms. Restrict assignment and approval fields to fleet staff and retain requisitions per your fleet management and safety policy. Do not use this form to request vehicle maintenance — link to the separate maintenance workflow where appropriate.
