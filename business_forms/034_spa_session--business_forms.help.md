# Spa Session Booking Form - Help Guide
## Purpose
This form lets clients request a spa appointment by sharing their contact details, preferred service, and scheduling preferences. It is used by guests booking a treatment and by front-desk staff who coordinate therapist availability. The form collects who is booking, which service is wanted, when the session is preferred, and any health or comfort notes for the therapist.

## How To Complete This Form
1. Enter your name and contact details so the spa can confirm your appointment.
2. Choose the service type and your preferred date and time.
3. Add a therapist preference and any health or special requests, then submit.

## Field-by-Field Explanation
* **Client Name** (`client_name`, text, required): Your full name as it should appear on the booking.
* **Email Address** (`client_email`, email, required): Your email for the booking confirmation and any schedule updates.
* **Phone Number** (`client_phone`, text, optional): A phone number for same-day changes or reminders.
* **Service Type** (`service_type`, select_one, required): The treatment you are requesting. Choose the closest option or "Other" and clarify below.
* **Preferred Date** (`preferred_date`, date, required): The date you would like the session.
* **Preferred Time** (`preferred_time`, time, required): The time you would like the session. Staff will confirm availability.
* **Preferred Therapist** (`preferred_therapist`, text, optional): A specific therapist by name, or leave blank for any available practitioner.
* **Special Requests or Health Notes** (`special_requests`, text, optional): Allergies, medical conditions, pressure preferences, or accessibility needs the therapist should know in advance.

## Before publishing
This form collects a booking request, not a guaranteed reservation — confirm that availability, pricing, and cancellation terms are shown on the page alongside the form. Keep health notes and contact details access-restricted and retain them only as long as needed for scheduling and safety. Make clear that staff will confirm the appointment by email or phone, and add your actual cancellation, deposit, and late-arrival policy so clients are not surprised. Do not present a therapist preference as a promise of a specific practitioner.
