# Menu Planning Consent Form — Help Guide

## Purpose

Collect the dietary needs and food allergy information the catering team needs to plan a safe menu for an event, together with the participant's consent to use that information. It is filled out by each attendee (or a parent or guardian for a minor) during event registration so the kitchen can plan around allergies, restrictions, and meal preferences before the event date.

## What it collects

The template contains 12 focused fields. Required questions identify the participant, the event, dietary restrictions, and the explicit consent to use the information; optional questions cover contact details, allergies and their severity, meal preference, and other notes. Labels, hints, and choice lists are written for the participant rather than as internal placeholders.

## When to use it

Use during event registration whenever meals are provided to attendees. It records dietary and allergy information for menu planning only; it does not replace a food-safety plan, allergen handling procedures, or any venue-specific catering requirements.

## Field guide

- **Participant full name** (`participant_name`): Enter the full name of the person the meal is being planned for. Type: `text`; required.
- **Email address** (`participant_email`): Enter the email address for confirmation about the menu. Type: `email`; required.
- **Phone number** (`participant_phone`): Enter a phone number where you can be reached about the meal, if needed. Type: `text`; optional.
- **Event name** (`event_name`): Enter the name of the event this menu is being planned for. Type: `text`; required.
- **Event date** (`event_date`): Choose the date of the event. Type: `date`; required.
- **Dietary restrictions** (`dietary_restrictions`): Select every dietary restriction that applies to the meal. Type: `select_multiple`; required. Choices: No restrictions, Vegetarian, Vegan, Gluten-free, Dairy-free, Halal, Kosher, Diabetic-friendly, Low-sodium, Other.
- **Food allergies** (`food_allergies`): Select any food allergies the participant has. Type: `select_multiple`; optional. Choices: No known allergies, Peanuts, Tree nuts, Eggs, Milk, Soy, Wheat or gluten, Fish, Shellfish, Sesame, Other.
- **Allergy details** (`allergy_details`): Describe each allergy, its severity, and any emergency action needed. Type: `text`; optional.
- **Meal preference** (`meal_preference`): Choose the meal option you would like, if one is offered. Type: `select_one`; optional. Choices: No preference, Standard meal, Vegetarian meal, Vegan meal, Gluten-free meal.
- **Consent to use this information** (`consent_statement`): Confirm the catering team may use your dietary and allergy information to plan the meal. Type: `select_one`; required. Choices: I consent to my dietary and allergy information being used for menu planning.
- **Consent status** (`parental_consent`): Choose the option that applies if the participant is a minor. Type: `select_one`; required. Choices: I am 18 or older; I am under 18 and my parent or guardian has reviewed this form; I am completing this form for a minor and hold parental or guardian consent.
- **Other notes** (`other_notes`): Add any other information the catering team should know about the meal. Type: `text`; optional.

## Before publishing

- Decide how allergy and dietary information is shared with the kitchen and how it is kept confidential; treat it as sensitive personal data.
- Confirm how the catering team will act on severity and emergency-action details before you collect them, so the information does not sit unread.
- Keep the consent statement accurate about exactly what the information will be used for, and retain records as long as your event or catering policy requires.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
