# Mental Health Counseling Booking Form - Help Guide

## Purpose

This form lets new and returning clients request an appointment with a mental health counselor. It is used by individuals, couples, and families to choose a session type, pick a preferred date and time, and tell the counseling office what they'd like to work on so the counselor can prepare. The form collects contact information, scheduling preferences, and a short summary of the reason for the session. It is a booking request only - it does not collect health records, insurance details, or emergency information.

## How To Complete This Form

1. Enter your name, age, email, and a phone number we can use to reach you.
2. Choose the type of session you want (individual, couples, family, group, or telehealth).
3. Optionally let us know if you already have a preferred counselor.
4. Pick your appointment date, start time, and desired session length.
5. Tell us briefly what you'd like to focus on so the counselor can prepare.
6. Review your details and confirm the booking request.

## Field-by-Field Explanation

* **Full Name** (`client_name`, Text, Required): Enter your name as you'd like it to appear on your appointment record.
* **Age** (`client_age`, Text, Optional): Your age helps the office match you with an appropriate counselor and session.
* **Email Address** (`client_email`, Email, Required): We'll send your confirmation and appointment reminders here.
* **Phone Number** (`client_phone`, Text, Required): A number where the counseling office can reach you if your appointment changes.
* **Session Type** (`session_type`, Select One, Required): Choose the format that fits your situation, such as an individual, couples, family, group, or telehealth session.
* **Preferred Counselor** (`preferred_counselor`, Text, Optional): Name a specific counselor if you already have one; leave blank to be matched by availability.
* **Appointment Date** (`appointment_date`, Date, Required): The calendar date you'd like to be seen.
* **Start Time** (`start_time`, Time, Required): The time you'd like your session to begin.
* **Session Length** (`session_length`, Select One, Required): How long your session should last. Your counselor can confirm what is appropriate for your needs.
* **Appointment Location** (`appointment_location`, Text, Optional): The office address, room number, or video link where the session will take place.
* **Reason for Your Session** (`reason_for_session`, Text, Required): A short note on what you'd like to focus on so the counselor can come prepared. Keep it to a sentence or two.
* **Additional Notes** (`booking_notes`, Text, Optional): Anything else the office should know, such as accessibility needs or scheduling limitations.
* **Confirm Booking Request** (`confirm_booking`, Select One, Required): Say yes only after double-checking that your date, time, and contact details are correct.

## Before Publishing

This form schedules appointments; it does not provide or confirm clinical care. Do not mark it as a substitute for a clinical intake or for urgent help - if someone is in crisis, a booking request is not the right path, and you should add a visible note directing visitors to call emergency services or a local crisis line. Keep the "Reason for Your Session" field a brief summary; do not ask clients to type diagnoses, medications, or detailed health history into this form, since those details carry privacy and confidentiality obligations that a simple form workflow does not meet. Verify that every counselor referenced is actually licensed and available to practice in your location, and make sure the notice you show clients does not imply services or insurance coverage you don't offer. Finally, store completed responses somewhere with restricted access, and review that any email confirmations you send do not leak sensitive context about the session.