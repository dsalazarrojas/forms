# Food Delivery Personnel Onboarding Form - Help Guide

## Purpose

This form is used to onboard new food delivery personnel. It collects identity and contact details, the type of vehicle used for deliveries, vehicle specifics, and an emergency contact. The operations and HR teams use this information to set up the worker in the system, confirm vehicle eligibility, and assign delivery zones and shifts.

## How To Complete This Form

1. Fill in all required fields, which are marked as "required".
2. Only provide vehicle details and your driver's license number if you will use a personal vehicle for deliveries.
3. Select all shifts you can work; leave the field empty if your availability is open.
4. Once you have completed the form, submit it and our team will follow up on next steps.

## Field-by-Field Explanation

* **First Name** (`first_name`, `text`, required): Your first name as it appears on official documents.
* **Last Name** (`last_name`, `text`, required): Your last name as it appears on official documents.
* **Email Address** (`email`, `email`, required): A working email address we can use to reach you.
* **Phone Number** (`phone`, `text`, required): The best phone number to reach you during shifts.
* **Home Address** (`home_address`, `text`, optional): Your current home address.
* **City** (`city`, `text`, optional): The city where you are based.
* **State Or Province** (`state`, `text`, optional): The state or province where you are based.
* **Delivery Vehicle Type** (`delivery_vehicle_type`, `select_one`, required): The type of vehicle you will use for deliveries.
* **Vehicle Make** (`vehicle_make`, `text`, optional): The make of the vehicle used for deliveries, for example Toyota.
* **Vehicle Model** (`vehicle_model`, `text`, optional): The model of the vehicle used for deliveries.
* **Vehicle Year** (`vehicle_year`, `number`, optional): The year of the vehicle used for deliveries.
* **Vehicle Color** (`vehicle_color`, `text`, optional): The color of the vehicle used for deliveries.
* **License Plate Number** (`license_plate`, `text`, optional): The license plate of the vehicle used for deliveries.
* **Drivers License Number** (`drivers_license_number`, `text`, optional): Your driver's license number, only if your role involves driving. This is stored securely and seen only by HR.
* **Vehicle Insurance Provider** (`insurance_provider`, `text`, optional): Your auto insurance provider, if you use a personal vehicle.
* **Preferred Work Hours** (`preferred_hours`, `select_multiple`, optional): All shifts you prefer to work.
* **Preferred Delivery Zone** (`preferred_delivery_zone`, `text`, optional): The area you would prefer to deliver in.
* **Emergency Contact Name** (`emergency_contact_name`, `text`, optional): Full name of a person to contact in an emergency.
* **Emergency Contact Phone** (`emergency_contact_phone`, `text`, optional): Phone number of your emergency contact.
* **Emergency Contact Relationship** (`emergency_contact_relationship`, `text`, optional): Your relationship to the emergency contact, for example spouse or parent.
* **Additional Notes** (`additional_notes`, `text`, optional): Anything else our operations team should know about your onboarding.

## Tips

* Provide a phone number you check frequently, since shift scheduling uses it.
* Only fill in vehicle and insurance fields if you will use a personal vehicle; skip them if the company provides one.
* Double-check your license plate and vehicle details, as they are used to identify you on the road.
* Keep your emergency contact information current and update it when it changes.

## Before Publishing

Before you make this form live, note that it collects personal data including your address, driver's license number, and vehicle insurance provider. Store this information securely, restrict access to HR and operations, and never use it for purposes other than onboarding without consent. Decide in advance whether drivers must provide their own insurance and proof of a valid license, and state those requirements clearly to applicants. This form is for employment onboarding only and does not confirm that an applicant is legally allowed to drive; verify eligibility separately as required by local law.
