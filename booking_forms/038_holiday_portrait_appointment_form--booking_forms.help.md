# Holiday Portrait Appointment Form - Help Guide
## Purpose
This form books a holiday portrait session with a photography studio. It is filled out by a customer who wants to schedule a session. It collects the customer's contact details, the preferred date and time, the type of session (family, couple, individual, or group), the session duration, and any details the photographer needs to prepare.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your **Customer Name**, **Email Address**, and **Phone Number**.
2. Choose a **Preferred Date** and **Preferred Time** for the session.
3. Select the **Session Type** (family, couple, individual, or group) and the **Session Duration**.
4. State the **Number of People** who will be in the portraits.
5. Add any **Session Details** and choose a **Photo Package** if you have decided.
6. Note any **Additional Requests**, then submit.

## Field-by-Field Explanation
* **Customer Name** (`customer_name`, `text`, required): Your full name for the appointment.
* **Email Address** (`customer_email`, `email`, required): Where the confirmation is sent.
* **Phone Number** (`customer_phone`, `text`, optional): A number the studio can reach you at.
* **Preferred Date** (`preferred_date`, `date`, required): The date you want for the session.
* **Preferred Time** (`preferred_time`, `time`, required): The time of day that works best.
* **Session Type** (`session_type`, `select_one`, required): Family, couple, individual, or group.
* **Session Duration** (`session_duration`, `select_one`, required): How long the session runs.
* **Number of People** (`number_of_people`, `number`, optional): How many people will be in the portraits.
* **Session Details** (`session_details`, `text`, optional): Location, props, or outfit plans for the photographer.
* **Photo Package** (`photo_package`, `select_one`, optional): The package you are interested in, if decided.
* **Additional Requests** (`additional_requests`, `text`, optional): Any other requests for the session.

## Tips

* Have your calendar ready so the preferred date and time reflect times you are actually available.
* Choose the session duration that matches your plans - longer sessions allow more setups and outfit changes.
* Add specific session details early so the photographer can prepare props, backdrops, or locations.

## Before publishing

* Decide whether submitting this form confirms a booking or only requests one - if it confirms, the studio must respond and hold the time slot.
* Update the available session types, durations, and photo packages to match what the studio actually offers.
* State your deposit, cancellation, and rescheduling policies clearly if a booked slot is held.
* Collecting emails and phone numbers should follow the studio's privacy practices; limit who can view responses.
