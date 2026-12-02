# Smart Tenant Interaction System Application Form - Help Guide

## Purpose
This form enrolls tenants in a property's tenant interaction system, which sends maintenance alerts, payment reminders, and community updates. Property management staff use it to record each tenant's contact information and which notifications they want to receive. It collects the tenant's name, email, phone, address, preferred contact method, communication preferences, and consent to electronic communication. The consent is required before the system can contact the tenant.

## How To Complete This Form
1. Enter the tenant's name, email, phone, and address.
2. Select the tenant's preferred contact method and the notification types they want.
3. Read the consent statement and select whether the tenant agrees to electronic communication.
4. Add any notes and submit.

## Field-by-Field Explanation

* **Full Name** (`full_name`, text, required): Enter the tenant's full legal name.
* **Email** (`email`, email, required): Enter the email address where the tenant wants to receive system notifications.
* **Phone** (`phone`, text, required): Enter a phone number where the tenant can be reached for urgent notices.
* **Address** (`address`, text, required): Enter the street address and apartment or unit number of the rental.
* **ZIP Code** (`zip_code`, text, optional): Enter the ZIP or postal code for the address.
* **Preferred Contact Method** (`preferred_contact`, select_one, required): Select how the tenant prefers to receive updates (Email, Phone, or Text Message).
* **Communication Preferences** (`communication_preferences`, select_multiple, optional): Select the types of notifications the tenant wants to receive. Choose all that apply.
* **Consent to Electronic Communication** (`consent`, select_one, required): Select whether the tenant agrees to receive electronic communications through the tenant interaction system.
* **Notes** (`notes`, note, optional): Add anything else property management should know about the tenant's preferences.

## Before publishing
- Make sure the consent wording matches your actual privacy notice and how the system will contact tenants, and tell tenants they can withdraw consent later.
- Keep the communication preferences list aligned with what the system can actually send; don't list notification types the system doesn't support.
- This form is for your own tenant records; review the privacy and electronic-communication requirements that apply in your area before using it, and do not present it as legal advice.
- Confirm who can see tenant contact details and how long records are kept after a tenant moves out.
