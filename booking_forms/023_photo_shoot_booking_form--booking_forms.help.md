# Photo Shoot Booking Form — Help Guide

## Purpose

This form lets prospective clients request a photo shoot with a photographer or studio. It is used by individuals, couples, and families planning portraits, weddings, or events to share their preferred dates, location, and shoot type. The details help the photographer check availability, prepare a quote, and confirm the booking.

## How to Complete This Form

1. Enter your full name, email address, and phone number so the photographer can confirm availability and send next steps.
2. Choose your shoot type, preferred date (and an alternate date if you have one), preferred time, and location, and note how many people will be photographed.
3. Select a package or duration preference, describe any vision or references for the shoot, and add your budget range and how you heard about the studio before confirming that this is a request and submitting.

## Field-by-Field Explanation

* **Full Name** (`client_name`, text, required): Name for the booking and correspondence.
* **Email Address** (`email`, email, required): Where confirmation and gallery information will be sent.
* **Phone Number** (`phone`, text, required): Best number for scheduling updates.
* **Photo Shoot Type** (`photo_shoot_type`, select_one, required): Portrait, wedding, family, event, corporate/branding, or maternity/newborn.
* **Preferred Date** (`preferred_date`, date, required): Your first-choice shoot date.
* **Alternate Date** (`alternate_date`, date, optional): Backup date if the first choice is unavailable.
* **Preferred Time** (`preferred_time`, time, optional): Ideal start time, such as morning or golden hour.
* **Shoot Location** (`location`, text, required): Studio, venue, or request for a location suggestion.
* **Number of People in Shoot** (`number_of_people`, number, optional): Approximate headcount for planning.
* **Package or Duration Preference** (`package_preference`, select_one, optional): Mini, standard, half-day, full-day, or not sure.
* **Additional Details or Vision** (`additional_details`, text, optional): Style notes, wardrobe, props, or inspiration links.
* **Budget Range** (`budget_range`, select_one, optional): Helps the photographer propose a fitting package.
* **How Did You Hear About Us?** (`how_heard`, text, optional): Referral source.
* **I Understand This Is a Booking Request, Not a Confirmed Appointment** (`agree_to_terms`, select_one, required): Acknowledges that confirmation follows by email.

## Before Publishing

Publish your current packages, pricing logic, and cancellation/rescheduling policy on the page that hosts this form so clients know what a booking request commits them to. If you charge a retainer or deposit to hold a date, state the amount and refund conditions clearly and collect payment through your invoicing or payment processor — not through this form. Keep your calendar and travel-fee schedule up to date so preferred dates and locations do not create unmeetable expectations, and confirm any shoot involving minors has appropriate guardian consent before the session.
