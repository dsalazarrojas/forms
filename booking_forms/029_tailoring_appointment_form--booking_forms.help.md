# Tailoring Appointment Form - Help Guide
## Purpose
This form books a tailoring appointment at the shop. It collects the customer's name and contact details, a preferred date and time, the type of service they need, and a description of the garment so the shop can prepare ahead of the visit. Use it to manage new garment fittings, alterations, measurements, repairs, and consultations from a single booking list.

## How To Complete This Form
1. Enter your first and last name, your email, and a phone number so the shop can confirm the booking.
2. Choose an appointment date, time, and the type of service you need, naming a preferred tailor if you have one.
3. Describe the garments you are bringing and any work needed, then submit to receive your confirmation.

## Field-by-Field Explanation
* **First Name** (`first_name`, text, required): Enter your first name as you would like it on the appointment.
* **Last Name** (`last_name`, text, required): Enter your family name.
* **Email** (`email`, email, required): Enter the address where the booking confirmation and reminders should be sent.
* **Phone Number** (`phone`, text, required): Enter the best number to reach you if the shop needs to confirm your appointment.
* **Appointment Date** (`appointment_date`, date, required): Select the date you would like to come in.
* **Appointment Time** (`appointment_time`, time, required): Select your preferred time slot. The shop will confirm availability.
* **Appointment Type** (`appointment_type`, select_one, required): Choose the kind of tailoring service you are booking.
* **Garment Details** (`garment_description`, text, optional): Describe the garments you are bringing and the work needed, such as hemming or taking in a suit.
* **Preferred Tailor** (`preferred_tailor`, text, optional): Name a specific tailor you would like to work with, if you have one.
* **Additional Comments** (`additional_comments`, text, optional): Add anything else the shop should know before your visit.

## Before publishing
Confirm your available appointment slots and each tailor's schedule before going live, and set a clear cancellation and rescheduling policy so it can be shown to customers. Tell customers what to bring, such as the garment, existing measurements, or shoes for a suit fitting, and how fees, deposits, or estimates work. Make sure a submitted form actually reserves the slot on your booking calendar, and have someone review and confirm appointments promptly to avoid double bookings.
