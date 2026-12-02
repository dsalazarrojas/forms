# Dog Adoption Application - Help Guide

## Purpose
This application is for individuals who want to adopt a dog from the shelter and provide a safe, caring home. It collects the applicant's contact and housing information, preferences for the dog, and background that helps staff assess readiness and match adopters with suitable dogs. Shelter staff use the responses to guide interviews and placement decisions.

## How To Complete This Form
1. Enter your full name, email, phone, and mailing address.
2. Select your preferred breed or type, age range, and housing situation, and describe why you want to adopt.
3. Share any prior pet experience and a veterinarian reference if you have one, then review and confirm the adoption agreement.

## Field-by-Field Explanation
* **First Name** (`first_name`, text, required): Your first name.
* **Last Name** (`last_name`, text, required): Your last name.
* **Email Address** (`email`, email, required): A valid email the shelter can use to contact you.
* **Phone Number** (`phone`, text, required): The best phone number to reach you.
* **Street Address** (`address`, text, required): Your street address.
* **City** (`city`, text, required): Your city.
* **State or Province** (`state`, text, required): Your state or province.
* **ZIP or Postal Code** (`zip`, text, required): Your ZIP or postal code.
* **Preferred Dog Breed or Type** (`dog_breed`, select_one, required): The breed or type you are hoping to adopt — choose "Other" if not listed.
* **Preferred Dog Age** (`dog_age`, select_one, required): The age range you would prefer.
* **Housing Type** (`housing_type`, select_one, required): Where the dog will primarily live.
* **Why Do You Want to Adopt?** (`adoption_reason`, text, required): A brief explanation of your motivation and living situation.
* **Previous Pet Experience** (`previous_pet_experience`, text, optional): Prior experience caring for dogs or other animals.
* **Veterinarian Reference** (`vet_reference`, text, optional): Your current or previous veterinarian's name or clinic, if applicable.
* **Adoption Agreement** (`adoption_agreement`, select_one, required): Confirm you have read the terms or would like to discuss them.

## Before Publishing
This is an application — submission does not guarantee adoption, and final decisions are made by shelter staff after interviews, reference checks, and any required home visits. Update breed and age options to reflect the dogs currently available, and link to the full adoption terms separately rather than embedding legal text in the form. Store applicant contact and address data securely and retain it only as needed for the adoption process. Do not collect government IDs or payment information through this form; any adoption fees should be processed separately and securely.

## Tips
* Be specific about your daily schedule and who will care for the dog when you are away.
* If you have other pets at home, mention their temperament and vaccination status in the experience field.
