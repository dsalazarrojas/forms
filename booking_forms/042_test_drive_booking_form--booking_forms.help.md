# Test Drive Booking Form — Help Guide

## Purpose

This form books a test-drive appointment at a dealership. It is used by prospective buyers who want to drive a specific vehicle and by dealership staff who need contact details, vehicle interest, preferred time, and license confirmation to reserve a car and a sales associate.

## How To Complete This Form

1. Enter your full name, email, and phone so we can confirm your appointment.
2. Tell us which vehicle you want to drive and your preferred dealership location.
3. Choose your preferred date and time and confirm your driver license status.
4. Add any notes about trade-ins, accessibility, or requests, then submit. The dealership will confirm your slot and what to bring.

## Field-by-Field Explanation

* **Full Name** (`customer_name`, text, required): As on your driver license.
* **Email Address** (`customer_email`, email, required): For your booking confirmation.
* **Phone Number** (`customer_phone`, text, required): For same-day updates from the dealership.
* **Vehicle of Interest** (`vehicle_interest`, text, required): Model or trim you want to drive.
* **Preferred Dealership** (`preferred_dealership`, select_one, optional): Choose a location or let us assign the closest one with availability.
* **Preferred Date** (`test_drive_date`, date, required): First-choice day for the drive.
* **Preferred Time** (`test_drive_time`, time, required): First-choice start time.
* **Driver License Status** (`license_status`, select_one, required): Confirms you hold a valid license; permits may require staff to accompany.
* **Additional Notes** (`additional_notes`, text, optional): Trade-in details, passengers, or preparation requests.

## Before Publishing

* **Require a valid license on the day.** State clearly that the driver must present a valid license and meet your minimum age before driving, and that the appointment may be rescheduled if documents are not shown. Do not collect license numbers through this form unless you have a secure, lawful need.
* **This is a request, not a guaranteed vehicle hold.** Make clear that submission does not reserve a specific VIN or salesperson until staff confirms. Include your typical confirmation time, how you handle overbooking, and any deposit policy if applicable.
* **Customize vehicle and location options.** Replace example dealership locations with your real addresses and ensure the vehicle field accepts any model you carry — avoid limiting customers to a handful of brand placeholders.
* **Handle contact and timing data appropriately.** You collect name, email, and phone for appointment coordination only. Explain retention, who at the dealership sees the booking, and that you will not use the data for unrelated marketing without consent.
