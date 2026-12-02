# Tattoo Booking Request Form — Help Guide

## Purpose

This form lets clients request a tattoo appointment with a studio or artist. It is used by new and returning clients to describe the desired design, placement, and size and to propose a date and preferred artist. The studio uses the request to estimate time and cost, check availability, and schedule a consultation if needed.

## How to Complete This Form

1. Enter your first and last name, email address, phone number, and date of birth so the studio can verify the age requirement and reach you to confirm.
2. Describe the tattoo, choose placement and approximate size, and select a preferred date, time window, and artist, noting whether this is your first tattoo.
3. Add any additional details or references and confirm that you meet the age requirement and will present valid ID before submitting.

## Field-by-Field Explanation

* **First Name** (`first_name`, text, required): Your first name.
* **Last Name** (`last_name`, text, required): Your last name.
* **Email Address** (`email`, email, required): Where appointment confirmation will be sent.
* **Phone Number** (`phone`, text, required): Best number for scheduling follow-up.
* **Date of Birth** (`date_of_birth`, date, required): Used to verify minimum age.
* **Tattoo Description** (`tattoo_description`, text, required): Design, style, and size details.
* **Placement on Body** (`placement`, select_one, required): Area where you want the tattoo.
* **Approximate Size** (`approximate_size`, select_one, optional): Small, medium, large, or need consultation.
* **Preferred Date** (`preferred_date`, date, required): First-choice session date.
* **Preferred Time** (`preferred_time`, select_one, optional): Morning, afternoon, evening, or flexible.
* **Preferred Artist** (`preferred_artist`, select_one, optional): No preference or named artist.
* **Is This Your First Tattoo?** (`previous_tattoo`, select_one, optional): Helps the artist plan consultation time.
* **Additional Details or Reference Images** (`message`, text, optional): References, image notes, or questions.
* **I Confirm I Meet the Minimum Age Requirement and Will Show Valid ID** (`agree_to_age_policy`, select_one, required): Acknowledges ID verification at the appointment.

## Before Publishing

Update this form to reflect your studio’s real age policy (commonly 18+, or 16+ with guardian consent where local law permits) and state it on the page that hosts the form — do not imply the form alone verifies eligibility. List your deposit, cancellation, and hygiene/aftercare policies clearly, and replace the placeholder artist names with your actual roster or a portfolio link. Because tattooing involves health considerations, note that clients should disclose relevant conditions or allergies in consultation and that aftercare instructions will be provided by the artist; do not present this booking form as medical guidance. Keep date-of-birth and contact data access-restricted and retained only as long as needed for the booking.
