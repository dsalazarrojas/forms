# HVAC Maintenance Booking Form - Help Guide

## Purpose

This form lets homeowners, tenants, and property managers book an HVAC maintenance or repair visit. It is used to request preventive service, troubleshooting, or an installation estimate and to coordinate a date and time with the HVAC provider. It collects contact details, the service address, system information, and a description of the issue so the technician arrives prepared.

## How To Complete This Form

1. Enter your name, phone number, and email so the office can confirm and remind you about the appointment.
2. Enter the street address where the work will be performed and choose the service or services you need.
3. Select your HVAC system type and your preferred date and time window; add an alternate date if you have flexibility.
4. Describe any symptoms or specific requests and add access instructions for the technician.
5. Check the confirmation box and submit; you will be contacted to lock in the final appointment time.

## Field-by-Field Explanation

- **Full Name** (`customer_name`, text, required): Your full name as the primary contact for this service call.
- **Phone Number** (`phone`, text, required): The best daytime number to reach you for scheduling or technician updates.
- **Email Address** (`email`, email, required): The address for booking confirmation and appointment reminders.
- **Service Address** (`service_address`, text, required): Where the HVAC system is located and where the technician should go.
- **Service Needed** (`service_type`, select_multiple, required): Choose one or more: preventive maintenance, repair/troubleshooting, installation estimate, or duct cleaning.
- **HVAC System Type** (`system_type`, select_one, optional): The type of equipment needing service, so the right parts and expertise are assigned.
- **Preferred Date** (`preferred_date`, date, required): Your first choice for the appointment date.
- **Preferred Time Window** (`preferred_time`, select_one, required): Morning, afternoon, evening, or no preference.
- **Alternate Date** (`alternate_date`, date, optional): A backup date if your first choice cannot be accommodated.
- **Describe the Issue or Service Request** (`issue_description`, text, optional): Short description of noises, warm/cold spots, error codes, or what you want maintained.
- **Property Access Instructions** (`access_instructions`, text, optional): Gate codes, directions, pets, parking, or who will be home.
- **Confirmation** (`confirmation_consent`, select_one, required): Confirms the details are correct and that you agree to be contacted about scheduling.

## Before publishing

Tailor the service list, system types, and time windows to what your team actually offers — remove options you do not service. This form books an appointment request; it does not guarantee a date until staff confirms availability. Do not use it to collect payment; handle deposits or dispatch fees separately. If technicians need model or serial numbers in advance, add those as optional fields. Keep the confirmation wording aligned with your contact and privacy practices, and send reminders only to the address or number the submitter provided. Retain submissions only as long as needed for scheduling and warranty records.

## Tips

- Offer a next-day emergency option separately if you provide urgent service — do not overload the standard booking windows.
- If you serve multiple cities, confirm the address falls inside your service area before confirming the appointment.
- Confirm that the person booking has authority to grant property access for the visit.
