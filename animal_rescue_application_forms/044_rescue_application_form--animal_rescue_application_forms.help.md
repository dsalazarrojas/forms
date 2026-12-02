# Animal Rescue Adoption Application - Help Guide

## Purpose
This application is for individuals who want to adopt an animal from a rescue organization or shelter. It collects the applicant's contact details, the animal they are interested in, and information about their home environment. Rescue staff use the responses to assess whether the applicant can provide a safe and suitable home for the animal.

## How To Complete This Form
1. Enter your full name, email address, and phone number.
2. Provide the animal ID and select the animal type from the listing you are applying for.
3. Describe your housing, household members, and pet ownership experience, and explain why you want to adopt.
4. Select your preferred adoption location and type your full name as your signature to confirm the information is accurate.

## Field-by-Field Explanation
* **Applicant Name** (`applicant_name`, text, required): Your full legal name.
* **Email Address** (`applicant_email`, email, required): A valid email for follow-up from the rescue team.
* **Contact Number** (`contact_number`, text, required): The best phone number to reach you.
* **Animal ID** (`animal_id`, text, required): The identifier of the animal you want to adopt, as shown in the shelter listing.
* **Animal Type** (`animal_type`, select_one, required): Whether you are applying for a dog, cat, or other animal.
* **Housing Type** (`housing_type`, select_one, required): The kind of home where the animal will live.
* **Do You Have a Secure Outdoor Space?** (`has_yard`, select_one, required): Whether you have a secure yard or outdoor area.
* **Household Members** (`household_members`, text, required): Who lives in your household, including adults, children, and other pets.
* **Prior Pet Ownership Experience** (`adoption_experience`, text, optional): A brief description of your experience caring for animals.
* **Why Do You Want to Adopt?** (`adopter_message`, text, required): Your motivation for adopting this animal.
* **Preferred Adoption Location** (`rescue_location_preference`, select_one, optional): Where you would prefer to meet or collect the animal.
* **Applicant Signature** (`adopter_signature`, text, required): Type your full name to confirm your information is accurate.

## Before Publishing
This application is a request — submission does not guarantee approval, and final placement decisions rest with the rescue organization after any required home checks or interviews. Update the animal IDs and listings before publishing so applicants reference real, available animals. Store applicant contact and household information securely and retain it only as long as your adoption process requires. Do not use this form to collect government IDs or payment details; adoption fees, if any, should be handled through a separate, secure process.

## Tips
* Be thorough in the household and experience fields — details help staff match you with the right animal.
* Use the message field to mention work schedules or time at home, which helps assess care availability.
