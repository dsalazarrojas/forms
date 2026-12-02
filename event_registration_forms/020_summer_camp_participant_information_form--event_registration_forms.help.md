# Summer Camp Participant Information Form - Help Guide

## Purpose

A parent or guardian completes this form once for each camper attending a summer camp session. It captures who the camper is and their age group, how to reach you during the day, an alternate adult we can call if you're unavailable, and the health details our staff need to keep your child safe. It also records your decision on activity photography so we can honor it all week.

## How To Complete This Form

1. Enter your camper's **First Name**, **Last Name**, and **Date of Birth** so we can place them in the right age group.
2. Fill in your **Parent or Guardian** name, email, and phone, plus your **Home Address**.
3. Write which **Camp Session Attending** exactly as shown on the camp schedule.
4. Name an **Emergency Contact** who isn't you, with their relationship and a phone answered during camp hours.
5. Complete **Allergies or Medical Conditions Staff Should Know About** - write "None" if that's the case - and list any **Medications Taken During Camp Hours** with instructions.
6. Answer **Photo and Video Consent**, add any **Additional Notes**, and submit one form per camper.

## Field-by-Field Explanation

* **Camper First Name** (`camper_first_name`, `text`, required): The name your child goes by at camp.
* **Camper Last Name** (`camper_last_name`, `text`, required): Family name used on rosters and check-in lists.
* **Date of Birth** (`date_of_birth`, `date`, required): Determines your camper's age group placement.
* **Parent or Guardian Name** (`parent_guardian_name`, `text`, required): The adult we contact about this registration.
* **Parent or Guardian Email** (`parent_guardian_email`, `email`, required): Receives schedules, updates, and camp-wide messages.
* **Parent or Guardian Phone** (`parent_guardian_phone`, `text`, required): Daytime number for urgent calls.
* **Home Address** (`home_address`, `text`, required): Where the camper lives; also used for county health reporting requirements if applicable.
* **Camp Session Attending** (`camp_session`, `text`, required): The specific week or session from the published schedule.
* **Emergency Contact Name** (`emergency_contact_name`, `text`, required): An alternate adult authorized to be contacted and to pick up your child.
* **Emergency Contact Relationship** (`emergency_contact_relationship`, `select_one`, required): How this person relates to the camper.
* **Emergency Contact Phone** (`emergency_contact_phone`, `text`, required): A number reachable during camp hours.
* **Allergies or Medical Conditions Staff Should Know About** (`medical_conditions`, `text`, required): Food/insect allergies, asthma, seizures, etc.; write "None" if none. Seen only by the camp health lead.
* **Medications Taken During Camp Hours** (`medications_at_camp`, `text`, optional): Medication names plus dosing instructions; the health lead follows up before day one.
* **Photo and Video Consent** (`photo_consent`, `select_one`, required): Your yes-or-no decision on photography of your child for camp newsletters and social media.
* **Additional Notes** (`additional_notes`, `text`, optional): Anything else that helps us support your camper.

## Tips

- Submit at least a week before your session starts so the health lead has time to follow up on medications.
- Choose an emergency contact who actually answers their phone mid-day.
- You can update health information any time before camp starts by contacting us - just resubmitting with changes noted works too.

## Before Publishing

- Collect only what you actually use: this form intentionally skips insurance IDs and full medical histories because camp staff aren't providing medical care; keep it that way unless your program genuinely requires more.
- Route the allergy and medication answers to a designated health lead with restricted access - not the whole staff inbox - and say so in your confirmation email.
- Check your state or provincial day-camp licensing rules for required health-form elements before launch; this template doesn't certify compliance with any licensing or accreditation standard.
- State your medication policy (original packaging, written instructions, check-in procedure) in the confirmation message rather than relying on this form alone.
- Publish your data-retention period for children's records and delete photos of campers whose parents declined consent - the consent answer is only meaningful if it's enforced downstream.
