# Online Taxi Booking Form - Help Guide

## Purpose
This form lets passengers book a taxi online by providing the details a dispatcher or driver needs to complete the trip. It is used by individuals and travelers who need a timed pickup between two locations without calling a dispatch center. The form collects passenger contact details, pickup and drop-off addresses, date and time, party and luggage information, and payment preference.

## How To Complete This Form
1. Enter your name and phone number so the driver can reach you, plus an email if you want a confirmation.
2. Provide the pickup and drop-off addresses and the date, time, and number of passengers.
3. Add luggage details, choose a vehicle preference and payment method, and include any special requests before submitting.

## Field-by-Field Explanation
* **Passenger Full Name** (`passenger_name`, text, required): Name for the booking and driver display.
* **Phone Number** (`phone`, text, required): Mobile number for day-of coordination. Double-check the number before submitting.
* **Email Address** (`email`, email, optional): Receipt and confirmation only. You will still receive driver updates by phone.
* **Pickup Location** (`pickup_location`, text, required): Complete starting address with building or entrance details if relevant.
* **Drop-Off Location** (`dropoff_location`, text, required): Complete destination address.
* **Pickup Date** (`pickup_date`, date, required): Day of travel in your local time zone.
* **Pickup Time** (`pickup_time`, time, required): Planned pickup time. For airport pickups, consider your landing and baggage time.
* **Number of Passengers** (`passengers`, number, required): All riders on the trip.
* **Luggage Details** (`luggage`, text, optional): Helps assign a vehicle with enough trunk space.
* **Vehicle Preference** (`vehicle_preference`, select_one, optional): If no specific vehicle is needed, choose "No Preference".
* **Payment Method** (`payment_method`, select_one, required): Select how you intend to pay. Actual fare is confirmed by the dispatcher or meter.
* **Special Requests** (`special_requests`, text, optional): Child seat, accessibility needs, or driver instructions.

## Before Publishing
Never collect full card numbers, CVV codes, or bank details through this form — handle all payments through your meter, payment terminal, or a PCI-compliant checkout and confirm the payment method at dispatch, not in form storage. Make clear that submission is a booking request, not a guaranteed dispatch: state your confirmation window, cancellation policy, waiting-time charges, and how fare estimates are calculated (meter, flat zone, or surge). Protect passenger contact and location data as sensitive personal data: limit access to dispatch staff and drivers on need-to-know, retain only as long as needed for the ride and receipt, and describe your data retention in your privacy notice. If you offer wheelchair-accessible or child-seat options, ensure you can actually fulfill them before listing them, and include a phone alternative for last-minute or accessibility bookings.
