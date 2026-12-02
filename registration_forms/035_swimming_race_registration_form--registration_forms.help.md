# Swimming Race Registration Form - Help Guide

## Purpose
The Swimming Race Registration Form collects entries for a timed swimming competition. It is used by swimmers — or parents and guardians registering a minor — to provide identity, age-group, event selection, emergency contact, and consent information needed to create start lists and ensure safety on race day. Organizers use the data to assign heats, verify eligibility, and contact participants about schedule changes.

## How To Complete This Form
1. Enter the swimmer's full name, date of birth, and gender category as defined in the event rules.
2. Provide an email and phone for confirmation and race-day contact, then select your race event and age group.
3. Add club or team information if applicable, and enter emergency contact and any medical notes.
4. Indicate photo consent, acknowledge the event waiver, enter today's date, and submit. Check your email for confirmation.

## Field-by-Field Explanation
* **Participant Full Name** (`participant_name`, text, required): Legal name for the start list and results.
* **Date of Birth** (`date_of_birth`, date, required): Used to verify age-group placement.
* **Gender Category** (`gender_category`, select_one, required): Choose Female, Male, Open, or Prefer not to say per event rules.
* **Contact Email** (`contact_email`, email, required): For confirmation and updates.
* **Contact Phone** (`contact_phone`, text, required): Race-day phone contact.
* **Race Event** (`race_event`, select_one, required): Distance and stroke you are entering.
* **Age Group** (`age_group`, select_one, required): Confirm or select Not sure for organizer assignment.
* **Club or Team (if any)** (`club_or_team`, text, optional): Affiliated club name.
* **Emergency Contact Name** (`emergency_contact_name`, text, required): Person to contact in an emergency.
* **Emergency Contact Phone** (`emergency_contact_phone`, text, required): Their phone number.
* **Medical Conditions or Allergies** (`medical_notes`, text, optional): Share conditions for the safety team, or write None.
* **Photo and Video Consent** (`photo_consent`, select_one, required): Yes or No for event media.
* **Waiver Acknowledgment** (`waiver_acknowledgment`, select_one, required): Confirm you have read and agree to the waiver.
* **Registration Date** (`registration_date`, date, required): Today's date.

## Tips
* Use the swimmer's legal name exactly as it appears on ID — results are published by this name.
* If you are unsure about age group, select Not sure; do not guess.
* List medical conditions concisely and include any poolside action the safety team should take.

## Before publishing
Update race events, age groups, and gender categories to match your official event rules and update the waiver link before publishing — this form does not itself constitute a legally binding waiver without a separate signed agreement where required by law. Confirm capacity, entry fees, and refund policy, and display them near the form. Handle medical and emergency-contact data as sensitive, restrict access to safety staff, and retain it only as long as needed for the event. Honor photo-consent choices in any published results or media. For minors, collect parent or guardian consent in line with local requirements.
