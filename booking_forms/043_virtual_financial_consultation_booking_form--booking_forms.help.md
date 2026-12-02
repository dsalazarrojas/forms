# Virtual Financial Consultation Booking Form - Help Guide

## Purpose

This form lets clients book a one-on-one video consultation with a financial professional. It is used by individuals seeking personal financial guidance and by the advisory team that schedules, confirms, and hosts the session. The form collects contact details, the topic to be discussed, preferred date and time, session length, and language and platform preferences.

## How To Complete This Form

1. Enter your full name, email, and optional phone number so the adviser can send the video link and reach you if needed.
2. Select the main topic you want to discuss and choose your preferred date, time, and duration.
3. Pick a preferred adviser, language, and video platform if you have preferences; otherwise leave the defaults.
4. Add any background or questions in the comments box and submit. You will receive a confirmation email with the meeting link.

## Field-by-Field Explanation

* **Your Full Name** (`client_name`, `text`, required): Your name as it should appear on the appointment and calendar invite.
* **Email Address** (`client_email`, `email`, required): Where the confirmation and video link will be sent. Double-check spelling.
* **Phone Number** (`client_phone`, `text`, optional): Backup contact if the video connection fails.
* **What Would You Like to Discuss?** (`consultation_topic`, `select_one`, required): Main focus of the session. Choose Other if your topic is not listed and explain in comments.
* **Preferred Date** (`consultation_date`, `date`, required): Your first-choice date. Availability is confirmed by email.
* **Preferred Time** (`time_of_day`, `time`, required): Preferred start time in your local time zone. Mention time zone in comments if you are traveling.
* **Preferred Duration** (`booking_duration`, `select_one`, required): How long you expect the meeting to run. First meetings are usually 30 or 60 minutes.
* **Preferred Adviser** (`financial_professional`, `select_one`, optional): Request a specific adviser or choose No Preference for automatic matching.
* **Preferred Language** (`preferred_language`, `select_one`, optional): Language for the session. Choose Other if yours is not listed.
* **Preferred Video Platform** (`preferred_platform`, `select_one`, optional): Zoom, Google Meet, Teams, or a phone call if you prefer audio only.
* **Additional Comments or Questions** (`additional_comments`, `text`, optional): Context, documents you will bring, or questions to shape the agenda.
* **Consent to Virtual Consultation** (`consent_notice`, `note`, optional): Informational notice that submitting the request does not obligate you to purchase a product.

## Before publishing

Tailor the adviser names, topics, durations, and platform options to your actual team and scheduling system, and connect the form to a calendar that blocks unavailable slots and sends confirmation, reminder, and cancellation emails with the correct time zone. Do not imply the consultation is regulated financial advice, guarantees a specific outcome, or creates an adviser-client relationship — describe it as a general information session and have compliance review the wording. Handle contact and financial-topic data as sensitive personal information, apply your privacy notice, limit retention, and avoid collecting account numbers or government IDs through this booking form.

## Tips

* Offer a time-zone selector or clarify the time zone in the hint if you serve clients across regions.
* Keep the adviser list current and remove names of staff who are on leave so clients are not disappointed.
