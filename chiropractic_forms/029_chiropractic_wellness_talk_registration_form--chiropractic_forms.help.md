# Chiropractic Wellness Talk Registration Form - Help Guide

## Purpose

This form registers attendees for a chiropractic wellness talk, such as a session on spinal health, stress management, ergonomics, or nutrition. It is for anyone who wants to reserve a spot, and it collects the attendee's contact details, which session and location they prefer, how many people are attending, any dietary or accessibility needs, and how they will pay for the registration. The clinic uses it to plan seating, materials, and refreshments, and to confirm each registration.

## How to complete this form

1. Enter your contact details in the attendee information section (first and last name, phone, and email are required).
2. Choose the wellness talk session you want, your preferred date and time, and where you will attend (in person or online).
3. If you are bringing guests, say how many people are attending and list their names. Also let us know any dietary restrictions and accessibility accommodations you need.
4. Choose the registration category and fee that apply, and how you will pay.
5. Add any questions for the speaker or special requests, choose whether you want event and newsletter updates, confirm your contact consent, and sign the form.

## Field guide

- **First Name** (`first_name`, text, required): Your first name.
- **Last Name** (`last_name`, text, required): Your last name.
- **Title** (`title`, text, optional): Mr, Ms, Dr, etc., if you wish to include it.
- **Organization or Company** (`organization`, text, optional): Your organization, if registering through one.
- **Phone Number** (`phone`, text, required): Your contact phone number.
- **Email Address** (`email`, email, required): Your email address, used for event updates and confirmation.
- **Address** (`address`, text, optional): Street, city, state, and zip.
- **Wellness Talk Session** (`event_name`, select, required): The session you would like to attend, such as Spinal Health Fundamentals or the Complete Wellness Series.
- **Preferred Date** (`event_date`, date, required): Your preferred event date.
- **Preferred Time** (`event_time`, time, optional): Your preferred time, if a time is offered.
- **Event Location** (`event_location`, select, required): Main office, community center, online webinar, corporate location, or Other.
- **Number of Attendees** (`number_attending`, number, required): Total people attending, including yourself.
- **Names of Additional Attendees** (`additional_attendees`, text, optional): Names of guests, if applicable.
- **Are you bringing guests** (`guest_attendees`, select, required): Yes or No.
- **Topics of Interest** (`interests_topics`, select multiple, optional): Select all topics you want covered.
- **Do you have any dietary restrictions** (`dietary_restrictions`, select, optional): Choose the one that applies, or None.
- **Please Specify Dietary Restrictions** (`dietary_details`, text, optional): Describe your restrictions if you chose Other.
- **Do you require any accessibility accommodations** (`accessibility_required`, select, optional): Choose No or the accommodations you need.
- **Please Specify Accessibility Needs** (`accessibility_details`, text, optional): Describe accommodations if you chose Other.
- **Registration Category** (`registration_category`, select, required): Individual, Couple, Family, Corporate group, or Community organization.
- **How did you hear about this event** (`referral_source`, select, required): The channel that brought you here.
- **Registration Fee** (`registration_fee`, select, required): Free event or the applicable per-person rate.
- **Payment Method** (`payment_method`, select, optional): Credit card, debit card, check, cash at door, invoice, or already paid.
- **Payment Status** (`payment_status`, select, optional): Paid in full, pending, will pay at event, or invoice requested.
- **Do you have specific questions for the speaker** (`questions_for_speaker`, text, optional): Questions you want addressed.
- **Special Requests** (`special_requests`, text, optional): Any other requests.
- **Would you like to be notified about future events** (`future_events`, select, required): Yes or No.
- **Would you like to join our wellness newsletter** (`newsletter_signup`, select, required): Yes or No.
- **I consent to being contacted about this event** (`consent_contact`, select, required): Yes, I consent, or No, I do not consent.
- **Attendee Signature** (`attendee_signature`, text, required): Type your name to confirm your registration.
- **Date of Registration** (`registration_date`, date, required): The date the registration is submitted.

## Before publishing

- This form registers people for a wellness talk; it does not provide medical advice, diagnosis, or treatment. Do not imply that attending changes or replaces any individual's medical care, and make sure the session descriptions do not promise health outcomes.
- Confirm the registration fees, session dates, times, and locations shown in the dropdowns are current before sharing, and make the free/corporate/group rate rules clear so attendees pick the right option.
- If the event is paid, decide how payment happens (at the door, invoice, or online) and who follows up on pending payments; do not send attendees to a payment link that is not set up yet.
- Only contact attendees for the reasons they consented to: keep the future-events and newsletter opt-ins separate from the required event contact consent.
- Test the submission path, confirmation message, and attendee list export with non-production data before publishing.
