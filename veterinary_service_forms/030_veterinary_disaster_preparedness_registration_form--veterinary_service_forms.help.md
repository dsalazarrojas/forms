# Veterinary Disaster Preparedness Registration Form - Help Guide

## Purpose
This form registers an animal so that emergency responders and animal shelters can plan for its care during a disaster. Pet owners provide the animal's identifying details, medical needs, and vaccination status, along with their own contact information, a veterinarian contact, and an emergency contact. Veterinary clinics and emergency response teams use the submissions to coordinate housing, medical care, and reunification if an evacuation or emergency occurs.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your name, phone number, email, and home address.
2. Provide details about your animal: type, name, breed, age, weight, and sex.
3. Tell us whether the animal has a microchip and is up to date on vaccinations.
4. List current medications, medical conditions, or special care needs.
5. Enter your veterinarian's name and phone number.
6. Provide an emergency contact who can act for the animal if you are unreachable.
7. Describe your evacuation plan, optional boarding arrangements, and any additional comments.
8. Record the date of registration.

## Field-by-Field Explanation

* **Owner First Name** (owner_first_name, `text`, required): Your first name as it appears on your ID.
* **Owner Last Name** (owner_last_name, `text`, required): Your last name as it appears on your ID.
* **Owner Phone Number** (owner_phone, `text`, required): The best number for emergency responders to reach you.
* **Owner Email Address** (owner_email, `email`, required): Used for registration confirmation and emergency updates.
* **Owner Home Address** (owner_address, `text`, required): Where the animal normally lives, which helps responders locate you.
* **Animal Type** (animal_type, `select_one`, required): The type of animal you are registering. Choose "Other" if none of the listed types fit.
* **Animal Name** (animal_name, `text`, required): Your animal's name, so responders can address them.
* **Breed or Description** (animal_breed, `text`, required): The breed, or a short description if the breed is unknown.
* **Animal Age (Years)** (animal_age, `number`, required): Approximate age in years.
* **Animal Weight (Lbs)** (animal_weight, `number`, required): Approximate weight in pounds.
* **Animal Sex** (animal_sex, `select_one`, required): Select Male, Female, Spayed or Neutered, or Unknown.
* **Does the Animal Have a Microchip?** (animal_microchip, `select_one`, required): Helps responders reunite you with your pet.
* **Microchip Number** (microchip_number, `text`, optional): The microchip number if you have it handy.
* **Is the Animal Up to Date on Vaccinations?** (vaccination_status, `select_one`, required): Choose "Not sure" if you need to check with your veterinarian.
* **Current Medications or Medical Conditions** (current_medications, `text`, required): Anything responders should know about for safe care. Write "none" if there is nothing.
* **Special Care Needs** (special_needs, `text`, optional): Dietary restrictions, anxiety, mobility issues, or similar needs.
* **Veterinarian or Clinic Name** (veterinary_name, `text`, required): The clinic that normally provides your animal's care.
* **Veterinarian Phone Number** (veterinary_phone, `text`, required): A phone number for that clinic.
* **Emergency Contact Name** (emergency_contact_name, `text`, required): Someone besides you who can act for the animal.
* **Emergency Contact Phone** (emergency_contact_phone, `text`, required): A working number for that contact.
* **Emergency Contact Relationship** (emergency_contact_relation, `select_one`, required): How that person is connected to you or the animal.
* **Do You Have an Evacuation Plan for Your Animal?** (evacuation_plan, `select_one`, required): Whether you have a written plan, a general idea, or none.
* **If Evacuated, Where Could the Animal Stay?** (boarding_ability, `text`, optional): Examples include a relative's home, a kennel, or a shelter.
* **Additional Comments** (additional_comments, `text`, optional): Any other information responders should know.
* **Registration Date** (registration_date, `date`, required): The date you completed the registration.

## Tips
* Keep the microchip number, vaccination records, and medication list with this form so they are ready in an emergency.
* Tell your emergency contact that you have listed them and where the animal's records are stored.
* Review your registration once a year or whenever your contact details change.
* Photograph your animal and keep the photo with your emergency records to help with identification.

## Before publishing
* This form is a planning and registration tool for pet owners and response teams; it does not guarantee shelter space, evacuation assistance, or veterinary care during a disaster. Do not state or imply that registration guarantees services.
* Registration forms contain personal information about owners and animals. Before using this form, confirm your data handling protects this information and limits access to authorized response staff.
* Health-related fields (vaccinations, medications) are owner-reported. Have a note or process in place clarifying that response teams should verify medical information with the listed veterinarian before providing care.
* Coordinate with your local emergency management office and animal control to confirm the registered data matches what they need, and make a plan for keeping the database current.
