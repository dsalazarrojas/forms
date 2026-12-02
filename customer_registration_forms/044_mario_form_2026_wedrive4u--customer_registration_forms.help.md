# WeDrive4U 2026 Customer Registration — Help Guide

## Purpose

This form registers you as a WeDrive4U customer so you can book rides throughout the 2026 service year. It is completed by new riders (or someone registering on their behalf) and collects your contact details, your usual pickup location, and the kinds of rides you expect to book. Once registered, you can request rides by phone or email and we will match you with a driver.

## How To Complete This Form

1. Enter your name, email, and mobile number — these are how we confirm bookings and reach your driver.
2. Add your usual pickup address and country so we can check we cover your area.
3. Tell us which kinds of rides interest you and note any accessibility needs or special requests.
4. Read the privacy note, accept the service terms, and submit.

## Field-by-Field Explanation

* **First Name** (`first_name`, `text`, **required**): Your first name as it should appear on your customer profile.
* **Last Name** (`last_name`, `text`, **required**): Your last name as it should appear on your customer profile.
* **Email Address** (`email`, `email`, **required**): Booking confirmations and receipts are sent to this address.
* **Mobile Phone Number** (`phone_number`, `text`, **required**): The number your driver will call or text on pickup day. Include the country code if outside the US.
* **Date Of Birth** (`date_of_birth`, `date`, **optional**): Only needed where a booked service has an age requirement. Leave blank otherwise.
* **Street Address** (`street_address`, `text`, **optional**): Your usual pickup address, saved to your profile so you don't retype it each booking.
* **City** (`city`, `text`, **optional**): City for your saved pickup address.
* **State Or Province** (`state`, `text`, **optional**): State or province for your saved pickup address.
* **Zip Or Postal Code** (`zip`, `text`, **optional**): Zip or postal code for your saved pickup address.
* **Country** (`country`, `select_one`, **required**): Where you will mostly be riding: United States, Canada, Mexico, United Kingdom, or Other.
* **Rides You Are Interested In** (`service_interests`, `select_multiple`, **optional**): Choose all that appeal — airport transfers, work commutes, medical appointments, events and nights out, errands and shopping. This helps us plan coverage and the right vehicles.
* **How Did You Hear About Us** (`how_heard`, `select_one`, **optional**): Referral, social media, online search, saw a vehicle or advertisement, or other.
* **Accessibility Needs Or Special Requests** (`accessibility_needs`, `text`, **optional**): Wheelchair access, child seats, boarding assistance, or anything else we should prepare for. We will confirm what we can provide before your first ride.
* **How We Use Your Information** (`privacy_note`, static note): Explains what happens to your data — profile creation, ride scheduling, booking updates — and your right to ask for deletion at any time.
* **Service Terms Acceptance** (`terms_acceptance`, `select_one`, **required**): You must accept the current service terms and privacy policy to complete registration.

## Before publishing

* Confirm the country list matches your actual service area — remove countries you do not serve and say in the help text where service is unavailable, rather than letting registrants pick a country you cannot cover.
* Decide whether age verification is required for any service; if so, make Date Of Birth required and state why it is collected.
* Link the current service terms and privacy policy next to the acceptance field and version them, so each registration records which terms were accepted.
* Check that the privacy note's promises (no selling of data, deletion on request) match your actual data practices before publishing.
* The title references "2026" — update it (and this guide) when the service year rolls over, or drop the year from the title entirely.
