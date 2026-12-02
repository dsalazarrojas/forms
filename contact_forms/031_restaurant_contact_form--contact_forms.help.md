# Restaurant Contact Form - Help Guide
## Purpose

This form lets a guest reach the restaurant directly — to request a reservation, book a private event, give feedback about a recent visit, or ask a question about hours and menu. The dining team uses the details to route the message to the right person. It collects the restaurant location, the guest's name and contact details, the reason for contact, and any reservation specifics (date, party size) the guest wants to share.

## How To Complete This Form

To complete this form, follow these steps:

* Enter the restaurant location and your first and last name.
* Provide an email so we can reply, plus a phone number if you're likely to be called about your request.
* Select the reason for contact — reservation, private event, feedback, a general question, or an employment inquiry.
* For a reservation, add the intended date, preferred time, and party size.
* Then describe the request in the message, and send it.

## Field-by-Field Explanation

* **Restaurant** (`restaurant_name`, text, required): The name or location of the restaurant you are contacting.
* **First Name** (`first_name`, text, required): Your first name.
* **Last Name** (`last_name`, text, required): Your last name, so we can find an existing booking if there is one.
* **Email Address** (`email`, email, required): Where we send the reply. It should be checked regularly.
* **Phone Number** (`phone_number`, text, optional): A number we can call if the request needs confirmation.
* **Reason for Contact** (`contact_topic`, select_one, required): Reservation, private event, feedback, a question, or employment.
* **Date of Your Visit or Booking** (`visit_date`, date, optional): Your planned visit or existing booking date, in YYYY-MM-DD.
* **Preferred Time** (`preferred_time`, time, optional): The intended arrival time, mainly for reservations.
* **Number of Guests** (`party_size`, number, optional): How many people, for a reservation or group event.
* **Message** (`message`, text, required): The full details of the request or feedback.

## Before Publishing

This form collects guest PII (name, email, phone) and is meant for message-related communication only. Only use it for signaled contact, and never use it to ask for credit card numbers, passwords, or full identity information — a contact form is not a payment channel. If the message field is published publicly (for example, as a message wall), strip it of personal information not relevant to the restaurant. Do not imply the form guarantees a reservation, callback, or employment consideration; reply times vary and the restaurant does not commit to any specific outcome. If you advertise the form as a reservation channel, make sure the venue planning uses the captured dates/times to avoid overbooking. Include only fields the team will actually review, so the guest is not asked to fill empty or intimidating data.