# Rugby League Participation Agreement - Help Guide

## Purpose
This agreement registers a participant with the rugby league club and collects the details needed to run the season safely. It records the participant's identity, emergency contact, and relevant medical information so coaches and medics can respond properly if needed, and captures the consent and signatures that confirm the participant can take part. Parents or legal guardians sign alongside the participant when the participant is under 18.

## How To Complete This Form
1. Enter the participant's name, date of birth, and contact details.
2. Provide the emergency contact name, relationship, and phone number.
3. List any medical conditions, allergies, or medications the club should know about.
4. Confirm participation by selecting "I agree" under Consent to Participation.
5. Sign (type your full name) and add today's date. If the participant is under 18, a parent or guardian must also sign and date the form.

## Field-by-Field Explanation
* **Participant First Name** (`first_name`, `text`, required): The participant's legal first name.
* **Participant Last Name** (`last_name`, `text`, required): The participant's legal last name.
* **Date of Birth** (`date_of_birth`, `date`, required): The participant's birth date in MM/DD/YYYY format.
* **Contact Email** (`contact_email`, `email`, required): Email for team announcements and the signed copy of this agreement.
* **Contact Phone** (`contact_phone`, `text`, required): Phone number where a coach can reach the participant or a parent.
* **Emergency Contact Full Name** (`emergency_contact_name`, `text`, required): Person to contact in an emergency.
* **Relationship to Participant** (`emergency_contact_relationship`, `text`, required): How that person is connected to the participant.
* **Emergency Contact Phone** (`emergency_contact_phone`, `text`, required): A phone number that must work in an emergency.
* **Medical Conditions** (`medical_condition`, `text`, optional): Conditions coaches should know (asthma, concussion history, etc.).
* **Allergies** (`medical_allergies`, `text`, optional): Any allergies, especially severe ones.
* **Current Medications** (`medical_medication`, `text`, optional): Medications that coaches or medics should know about.
* **Consent to Participation** (`consent_to_participation`, `select_one`, required): Select "I agree" to grant consent.
* **Participant Signature** (`participant_signature`, `text`, required): Typed name acting as the participant's signature.
* **Signature Date** (`signature_date`, `date`, required): The day the participant signs.
* **Parent or Guardian Signature** (`guardian_name`, `text`, optional): Required when the participant is under 18.
* **Guardian Relationship** (`guardian_relationship`, `text`, optional): The guardian's relationship, used with their signature.
* **Guardian Signature Date** (`guardian_signature_date`, `date`, optional): The day the guardian signs.

## Before Publishing
Have the agreement wording reviewed by legal counsel before publishing, because waiver and consent law varies by region and this form does not guarantee legal enforcement. Make clear that a typed signature is an electronic signature and confirm it is acceptable for your league and jurisdiction. State how medical information will be stored, who can see it, and when it will be deleted - and only promise what you actually do. Remember that the club cannot determine individual fitness for play; encourage participants to consult a doctor or health professional before starting contact sport if there are concerns.