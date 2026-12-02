# Vehicle Detailing Booking Form

## Purpose
This form lets vehicle owners book a detailing appointment for interior, exterior, or full-service cleaning. It is used by the customer to specify the desired package, provide contact and vehicle details, and propose a date and time. The detailer uses the information to confirm availability, estimate time and materials, and prepare for the appointment.

## How to Complete This Form
1. Select your detailing package and any additional services.
2. Enter your full name, email address, and phone number.
3. Provide your vehicle's make and model, year, and license plate if available.
4. Choose your preferred appointment date and time window.
5. Add any special requests or notes about the vehicle's condition, then submit.

## Field-by-Field Explanation
* **Detailing Package** (`detailing_package`, select one, required): The main service — Full Detailing, Interior Only, Exterior Only, or Maintenance Wash.
* **Full Name** (`full_name`, text, required): The person to contact about the booking.
* **Email Address** (`email`, email, required): For confirmation and any schedule updates.
* **Phone Number** (`phone`, text, required): A number where you can be reached on the appointment day.
* **Vehicle Make and Model** (`vehicle_make_model`, text, required): Example: Honda Civic, BMW X5.
* **Vehicle Year** (`vehicle_year`, number, optional): Model year to help estimate products and time.
* **License Plate or Registration Number** (`license_plate`, text, optional): Helps identify the vehicle on arrival; leave blank if you prefer.
* **Preferred Appointment Date** (`appointment_date`, date, required): Your first-choice date.
* **Preferred Appointment Time** (`appointment_time`, time, optional): Preferred start time; final time will be confirmed.
* **Additional Services** (`additional_services`, select multiple, optional): Optional add-ons such as wax, ceramic coating, or pet hair removal.
* **Special Requests or Notes** (`special_requests`, text, optional): Mention stains, odors, or areas needing extra attention.

## Before Publishing
Update the package names, add-on list, and prices to match your actual menu — remove any service you do not offer. State your location (shop, mobile, or both), estimated duration by package, and your cancellation and late-arrival policy so customers have correct expectations. This form is for cosmetic cleaning only; do not imply paint correction, mechanical repair, or guaranteed stain or odor removal, and make clear that heavily soiled vehicles may incur an additional fee after inspection. Confirm the final price and time before starting work and keep contact and plate data private.
