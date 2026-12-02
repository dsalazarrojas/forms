# Rugby League Player Registration Form - Help Guide
## Purpose
This form registers a player for a rugby league team or club program. It is completed by the player or, for players under 18, by a parent or guardian on the player's behalf. It collects the player's personal and contact details, emergency contact information, medical conditions that coaching staff need to know about, and basic rugby experience to help place the player in the right division and position.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the player's **Full Name**, **Date of Birth**, and **Gender**.
2. Provide the **Home Address**, **Phone Number**, and **Email Address** so the club can contact you.
3. Give the name and phone number of an **Emergency Contact** and say how they are related to the player.
4. List any **Known Medical Conditions**, **Allergies**, or **Current Medication** the coaching staff or first aiders should know about.
5. Add **Insurance Provider** and **Insurance Policy Number** details if the player has coverage.
6. Answer the questions about **Playing Experience**, **Preferred Position**, and **Jersey Size**.
7. For players under 18, a **Parent or Guardian** must enter their name.
8. Read and confirm the **Consent and Acknowledgement**, then submit.

## Field-by-Field Explanation
* **Full Name** (`full_name`, `text`, required): Enter the player's legal full name as shown on identification.
* **Date of Birth** (`date_of_birth`, `date`, required): The player's birth date, used to confirm age eligibility for the division.
* **Gender** (`gender`, `select_one`, optional): How the player identifies, used for team placement and records.
* **Home Address** (`home_address`, `text`, required): Full street address including city and postal code.
* **Phone Number** (`phone_number`, `text`, required): A number where the player or a parent or guardian can be reached.
* **Email Address** (`email_address`, `email`, required): Used for registration confirmation and team updates.
* **Emergency Contact Name** (`emergency_contact_name`, `text`, required): The person to reach in an emergency.
* **Emergency Contact Phone Number** (`emergency_contact_phone`, `text`, required): A number where the emergency contact can be reached during play.
* **Emergency Contact Relationship** (`emergency_contact_relationship`, `select_one`, optional): How the emergency contact is related to the player.
* **Known Medical Conditions** (`known_medical_conditions`, `text`, optional): Conditions such as asthma, epilepsy, or heart issues that coaches and first aiders should know about.
* **Allergies** (`allergies`, `text`, optional): Allergies to foods, insect stings, or medications.
* **Current Medication** (`current_medication`, `text`, optional): Regular medication that could matter in an emergency.
* **Insurance Provider** (`insurance_provider`, `text`, optional): The provider covering the player.
* **Insurance Policy Number** (`insurance_policy_number`, `text`, optional): The number on the player's insurance card.
* **Playing Experience** (`playing_experience`, `select_one`, optional): The player's rugby league experience level.
* **Preferred Position** (`preferred_position`, `select_one`, optional): The position the player would most like to play.
* **Jersey Size** (`jersey_size`, `select_one`, optional): The shirt size needed for the team jersey.
* **Parent or Guardian Name** (`parent_guardian_name`, `text`, optional): Required for players under 18; this person accepts responsibility for the registration.
* **Consent and Acknowledgement** (`consent_acknowledgement`, `select_one`, required): Confirms you understand rugby league is a physical contact sport and participation is at your own risk.
* **Registration Date** (`date_of_registration`, `date`, optional): The date the registration is submitted.

## Tips

* Answer the medical questions honestly - they help coaches and first aiders look after the player safely.
* Have the player's insurance card handy before you start.
* For a minor, a parent or guardian should complete and submit the form.
* Double-check the emergency contact phone number before submitting.

## Before publishing

* Confirm the age-eligibility rules for each division in your league before inviting registrations, and make sure the Date of Birth question matches how you calculate divisions.
* Decide who has access to the medical and emergency-contact answers. Keep them private and share them only with coaching staff and first aiders who need them for player safety.
* Check with your local rugby federation whether player registration, insurance, or concussion protocols require you to collect additional fields beyond this form.
* Review your league's child-safety or safeguarding requirements if the form accepts players under 18, and confirm the Parent or Guardian field meets your policy.
