# Pet Cremation Service Request - Help Guide
## Purpose
This form lets a pet owner request cremation services for a pet that has passed away. It collects the pet's details, the disposition preference, and the owner's contact information so the service can be arranged with care. Complete it at your own pace, and contact the service directly if you have questions about pricing or timing.

## How To Complete This Form
1. Enter your pet's name, breed, and age.
2. Select the preferred date (and time, if offered) for the service.
3. Choose the disposition preference for your pet's remains.
4. Select a service package if you have one in mind, or choose "Help Me Choose".
5. Enter the facility name if you have a specific crematorium in mind.
6. Note where you plan to scatter ashes or place a memorial, if you know yet.
7. Enter your name, email, phone, and relationship to the pet.
8. Confirm the authorization statements, add any special requests, and submit.

## Field-by-Field Explanation
* **Pet's Name** (`pet_cremation_service_request_form`, text, required): Enter your pet's name.
* **Breed** (`pet_breed`, text, optional): Enter your pet's breed, if known.
* **Pet's Age** (`pet_age`, text, optional): Enter your pet's age in years, if known.
* **Preferred Date** (`cremation_date`, date, required): Select the preferred date for the service.
* **Preferred Time** (`cremation_service_time`, time, optional): Select a preferred time, if the service offers time slots.
* **Disposition Preference** (`cremation_preferences`, select_one, required): Choose how you want your pet's remains handled.
* **Service Package** (`cremation_service`, select_one, optional): Select a service package, or "Help Me Choose".
* **Crematorium** (`cremation_service_provider`, text, optional): Name the facility handling the cremation, if you have a preference.
* **Memorial or Scattering Location** (`burial_location`, text, optional): Tell us where you plan to scatter ashes or place a memorial.
* **Your Name** (`pet_owner_contact_name`, text, required): Enter your full name.
* **Email Address** (`pet_owner_contact_email`, email, required): Enter the best email for confirmation and follow-up.
* **Phone Number** (`pet_owner_phone`, text, required): Enter a phone number where you can be reached.
* **Your Relationship to the Pet** (`pet_owner_relationship`, text, optional): For example, pet owner, or a relative arranging the service.
* **Authorization** (`authorization_confirmation`, select_multiple, required): Confirm you have authority to make this request and understand fees are confirmed separately.
* **Special Requests** (`special_requests`, text, optional): Note things like keeping a hair sample or arranging a specific urn.

## Before Publishing
- This form deals with the loss of a pet, so keep the language calm and respectful and let people know they will receive a direct confirmation before anything is scheduled.
- Do not imply licensing, certification, or regulatory approval that the service does not hold; verify with the operating facility that it complies with local laws governing the disposal of animal remains before going live.
- Pricing and service packages are confirmed separately, so avoid printing fees on the form unless you are prepared to keep them current.
- Review the disposition options (cremation types, burial) against what this service actually provides, and remove any that are not offered.
