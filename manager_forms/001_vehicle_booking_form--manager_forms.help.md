# Vehicle Booking Request Form - Help Guide

## Purpose
The Vehicle Booking Request Form lets employees reserve a fleet vehicle for work-related travel, such as client visits, site work, or equipment pickups. It is filled out by the employee who needs the vehicle and reviewed by the fleet manager. The form collects the requester's contact details, the type and dates of the booking, and the purpose of the trip.

## How To Complete This Form

1. Enter your name, email, and (optionally) your phone and department.
2. Choose the type of vehicle you need and note a preferred make or model if that matters.
3. Set the pickup and return dates and times.
4. Describe the purpose of the trip and add any special requests.
5. Review your booking request and submit it to the fleet manager.

## Field-by-Field Explanation

* **Your Name** (`requester_name`, `text`, required): The person booking the vehicle.
* **Your Email** (`requester_email`, `email`, required): Where the booking confirmation is sent.
* **Your Phone** (`requester_phone`, `text`, optional): Used if the fleet manager needs to reach you.
* **Department or Team** (`department`, `text`, optional): The department or team the vehicle is booked for.
* **Vehicle Type** (`vehicle_type`, `select_one`, required): The kind of vehicle needed. Choose one:
	+ Sedan
	+ SUV
	+ Van
	+ Truck
	+ Cargo Van
* **Preferred Make or Model** (`vehicle_make`, `text`, optional): A specific vehicle, such as a Toyota Camry, if required.
* **Pickup Date** (`pickup_date`, `date`, required): When you will take the vehicle.
* **Pickup Time** (`pickup_time`, `time`, required): When you will pick up the vehicle.
* **Return Date** (`return_date`, `date`, required): When you will return the vehicle.
* **Return Time** (`return_time`, `time`, required): When you will return the vehicle.
* **Purpose of Trip** (`trip_purpose`, `text`, required): Why the vehicle is needed, such as a client visit or equipment pickup.
* **Destination** (`destination`, `text`, optional): Where the trip is going.
* **Number of Passengers** (`passenger_count`, `number`, optional): How many people will travel in the vehicle, including the driver.
* **Special Requests or Notes** (`notes`, `text`, optional): Anything else, such as a child seat or preferred fuel level.

## Tips

* Book as early as possible — vehicles are assigned on a first-come, first-served basis and may not be available on short notice.
* Make sure the pickup and return times match your actual travel schedule so the vehicle is available when you need it.
* Add a purpose and destination so the fleet manager can approve the request quickly.

## Before publishing

- This form submits a booking request; it is not an automatic confirmation. State that the fleet manager must approve the request, and tell users how they will be notified.
- Link to your fleet use policy (driver eligibility, fuel, mileage, damage reporting) from this form so requesters know the rules before they book.
- If bookings are limited to certain roles or purposes, configure the form for the fleet's actual approval workflow rather than implying any request will be granted.
- The pickup and return times are required so the fleet manager can schedule the vehicle; keep them in sync with your fleet's actual operating hours.
