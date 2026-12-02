# Parental Consent for Minor Medical or Dental Procedures - Help Guide

## Purpose

This form records a parent's or legal guardian's written permission for a medical or dental procedure to be performed on a minor. It is completed by the parent or guardian before the scheduled date and given to the provider, school, camp, or youth program arranging the care. It collects the child's identity details, a description of the procedure, guardian contact information, emergency contacts, and the consenting adult's signature.

## How To Complete This Form

1. Read the **Consent Overview** note so you know what you are authorizing.
2. Enter your name in **Parent's Name** as it appears on your identification.
3. Review the **Consent Statement** - it explains what your signature confirms.
4. Select the **Type of Procedure** (Dental, Medical, or Emergency).
5. In **Associated Program**, select any school, camp, or youth program setting that applies; leave blank if none does.
6. Enter **Today's Date**.
7. Describe the procedure in **Procedure Description** using the wording your provider gave you.
8. Type your full name in **Parent Signature** - this acts as your electronic signature. If a legal guardian other than you is consenting, they also complete **Guardian Signature**.
9. Enter the **Date of Signing**.
10. Complete the child details: **Child's Full Name** and **Child's Date of Birth**.
11. If someone other than the parent is the legal guardian, fill in **Legal Guardian's Name**, **Relationship to Child**, **Guardian Phone**, and **Guardian Email**; otherwise leave these blank.
12. Name a primary **Emergency Contact Name**, choose their **Emergency Contact Relationship**, and provide their **Emergency Contact Phone**; add an **Alternate Emergency Contact Name** and email if you wish.
13. If the procedure happens at a school, camp, or youth program, enter the **Program Address** and **School Name**.
14. List allergies, medications, or special care instructions in **Additional Instructions or Precautions**.
15. Enter the scheduled **Date of Procedure**.

## Field-by-Field Explanation

* **Consent Overview** (`minor_consent_for_procedures_page`, note): Explains what completing this form authorizes.
* **Parent's Name** (`parent_name`, text, required): Full name of the parent completing this form, as it appears on their identification.
* **Consent Statement** (`signature`, note): Confirms the signer is the parent or legal guardian with authority to consent.
* **Type of Procedure** (`consent_details`, select_one, required): The kind of procedure being consented to - Dental, Medical, or Emergency.
* **Associated Program** (`school_camp_youth_program`, select_multiple, optional): Any school, camp, or youth program setting that applies to this procedure.
* **Today's Date** (`date`, date, required): The date the form is being completed.
* **Procedure Description** (`procedure_description`, text, required): Brief description of the procedure, using the provider's wording.
* **Parent Signature** (`parent_signature`, text, required): Typed full name acting as the parent's electronic signature.
* **Guardian Signature** (`guardian_signature`, text, optional): Typed full name of a legal guardian other than the parent, if one is consenting.
* **Date of Signing** (`date_of_signing`, date, required): Date the parent or guardian signs the consent.
* **Child's Full Name** (`name_of_child`, text, required): Full legal name of the child receiving the procedure.
* **Child's Date of Birth** (`birth_date`, date, required): Used to verify the child's identity and age.
* **Legal Guardian's Name** (`name_of_guardian`, text, optional): Full name of the legal guardian if different from the parent.
* **Relationship to Child** (`relationship`, text, optional): How the named guardian is related to the child.
* **Guardian Phone** (`guardian_phone`, text, optional): Daytime phone number for the named guardian.
* **Guardian Email** (`guardian_email`, email, optional): Email address for the named guardian.
* **Emergency Contact Name** (`emergency_contact_person`, text, required): Person to call if the parent or guardian cannot be reached.
* **Emergency Contact Relationship** (`emergency_contact_relationship`, select_one, required): How the emergency contact is related to the child.
* **Alternate Emergency Contact Name** (`emergency_contact`, text, optional): Second person to call if the first cannot be reached.
* **Emergency Contact Phone** (`emergency_contact_phone`, text, required): Phone number for the primary emergency contact.
* **Emergency Contact Email** (`emergency_contact_email`, email, optional): Optional email for the primary emergency contact.
* **Program Address** (`school_camp_youth_program_address`, text, optional): Address of the school, camp, or program where the procedure happens.
* **Additional Instructions or Precautions** (`procedure_description_part_2`, text, optional): Allergies, current medications, or special care instructions the provider should know.
* **School Name** (`school_name`, text, optional): Name of the associated school, if applicable.
* **Date of Procedure** (`date_of_procedure`, date, required): Scheduled date of the procedure.

## Before Publishing

* Consent rules for minors vary by jurisdiction - confirm with your provider or program who is legally allowed to sign before submitting, especially for guardianship or custody situations.
* This form records permission only. It is not medical advice, and it does not replace the informed-consent discussion with the doctor or dentist performing the procedure - ask them about risks, benefits, and alternatives before signing.
* For Emergency-type consents, check whether your provider requires additional authorization for treatment beyond the scope described here.
* Keep a signed copy for your own records and give the original to the provider or program office; include any allergy and medication details in the precautions field so staff can respond correctly.
