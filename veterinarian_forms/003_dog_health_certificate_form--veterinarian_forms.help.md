# Dog Health Certificate Form - Help Guide

## Purpose
This form records a veterinarian's health assessment of a dog, typically required for travel, boarding, adoption, or event participation. It is completed jointly: the owner provides identifying information about themselves and the dog, and the examining veterinarian records vaccination status, general health findings, and clinic details before both parties sign. The completed form serves as a point-in-time health record for the receiving organization to review.

## How To Complete This Form
1. The owner enters their name, phone, and email, and the dog's name, breed, age, sex, and microchip number if applicable.
2. The owner or clinic staff marks whether rabies, distemper, and parvovirus vaccinations are current, then the veterinarian describes the general health assessment and any known conditions or medications.
3. The veterinarian enters the exam date, their name, license number, clinic, and phone, then both the owner and veterinarian type their names as signatures and select the signature date.

## Field-by-Field Explanation
* **Owner Name** (`owner_name`, text, required): Full name of the dog's owner.
* **Owner Phone** (`owner_phone`, text, required): Phone number where the owner can be reached.
* **Owner Email** (`owner_email`, email, optional): Email for follow-up or sending the certificate.
* **Dog Name** (`dog_name`, text, required): Dog's name as on vaccination records.
* **Breed** (`breed`, text, required): Breed of the dog.
* **Age** (`age`, text, required): Age in years and months.
* **Sex** (`sex`, select one, required): Male or Female.
* **Microchip Number** (`microchip_number`, text, optional): Microchip ID or "None."
* **Rabies Vaccination Current?** (`rabies_vaccination`, select one, required): Whether rabies vaccination is up to date.
* **Distemper Vaccination Current?** (`distemper_vaccination`, select one, required): Whether distemper vaccination is up to date.
* **Parvovirus Vaccination Current?** (`parvovirus_vaccination`, select one, required): Whether parvovirus vaccination is up to date.
* **General Health Assessment** (`general_health`, text, required): Veterinarian's brief assessment of current health and findings.
* **Known Medical Conditions or Medications** (`medical_conditions`, text, optional): Conditions or medications, or "None."
* **Examination Date** (`exam_date`, date, required): Date the dog was examined.
* **Veterinarian Name** (`veterinarian_name`, text, required): Full name of the examining veterinarian.
* **Veterinary License Number** (`veterinary_license_number`, text, required): License number of the veterinarian.
* **Veterinary Clinic or Facility** (`veterinary_clinic`, text, required): Clinic name and address.
* **Veterinarian Phone** (`veterinarian_phone`, text, required): Clinic phone number.
* **Owner Signature** (`owner_signature`, text, required): Owner types their full name to confirm accuracy.
* **Veterinarian Signature** (`veterinarian_signature`, text, required): Veterinarian types their full name to attest to the findings.
* **Signature Date** (`signature_date`, date, required): Date the form is signed.

## Before Publishing
This form records a veterinarian's findings at a specific exam date — it is not itself a government health certificate for interstate or international travel unless it is completed and signed by a licensed veterinarian in the format and timeframe required by the destination authority (such as APHIS/USDA in the United States or the equivalent in your jurisdiction). Confirm which official certificate, timeline, and additional testing the receiving airline, boarding facility, or border authority actually requires, and link to those requirements from the page that hosts this form. Keep health and contact data access-controlled and retain the record per your practice's retention policy. A typed name in this form is a convenience for digital intake; where an original ink signature or official form is required, obtain it separately rather than relying on this submission alone.
