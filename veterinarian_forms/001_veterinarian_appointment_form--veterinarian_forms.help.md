# Veterinarian Appointment Form — Help Guide

## Purpose

Give a veterinary team enough owner, patient, and visit context to schedule safely and prepare before the pet arrives. Pet owners complete it to request an appointment for their animal, providing contact details, the pet's species and age, the reason for the visit, and how urgently care is needed. The clinic uses the responses to confirm a time slot and gather the information staff need before the visit.

## What it collects

The template contains 14 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use for routine appointment requests; direct emergencies to your published emergency number instead of relying on this form.

## Field guide

- **Owner or guardian name** (`owner_name`): Enter the primary contact for this appointment. Type: `text`; required.
- **Email address** (`email`): We will use this for confirmation and preparation instructions. Type: `email`; required.
- **Phone number** (`phone`): Enter the best number for time-sensitive questions. Type: `text`; required.
- **Pet name** (`pet_name`): Enter the name used in the pet's medical record. Type: `text`; required.
- **Species** (`species`): Choose the closest match. Type: `select_one`; required. Choices: Dog, Cat, Bird, Rabbit, Reptile, Other.
- **Breed** (`breed`): Enter the breed or write mixed or unknown. Type: `text`; optional.
- **Approximate age in years** (`pet_age_years`): Decimals are accepted for pets younger than one year. Type: `decimal`; optional.
- **Patient status** (`patient_status`): Tell us whether this pet has visited this clinic before. Type: `select_one`; required. Choices: Existing patient, New patient.
- **Reason for visit** (`visit_reason`): Choose the main reason; describe additional needs below. Type: `select_one`; required. Choices: Wellness exam, Vaccination, Illness or injury, Follow-up, Dental care, Other.
- **Symptoms or concerns** (`symptoms`): Describe what you noticed, when it began, and whether it is changing. Type: `text`; required.
- **Preferred appointment date** (`preferred_date`): Choose your first available date. Type: `date`; required.
- **Preferred time** (`preferred_time`): Choose an approximate time; the clinic will confirm availability. Type: `time`; optional.
- **How soon is care needed?** (`urgency`): This does not replace emergency triage. Type: `select_one`; required. Choices: Routine, Within a few days, As soon as possible.
- **Current medications or other notes** (`medications_notes`): List medications, allergies, handling needs, or a second acceptable appointment time. Type: `text`; optional.

## Before publishing

- Add your emergency-care warning and phone number above the form.
- Replace visit types and appointment windows with services your clinic actually offers.
- Confirm how medical information and uploaded records should be handled.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
