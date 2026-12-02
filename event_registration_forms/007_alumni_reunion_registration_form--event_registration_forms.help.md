# Alumni Reunion Registration Form — Help Guide

## Purpose

Alumni and their guests use this form to register for a reunion, providing the attendance, meal, and guest-count details organizers need to plan. Organizers use the responses to prepare seating, dietary, accessibility, and communication follow-ups for each attendee.

## What it collects

The template contains 12 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use after the reunion schedule and capacity are known, then connect registrations to ticketing or payment when applicable.

## Field guide

- **Alumni name** (`full_name`): Enter the name you would like shown on your badge. Type: `text`; required.
- **Graduation year** (`graduation_year`): Enter the four-digit year associated with your class. Type: `integer`; required.
- **Email address** (`email`): We will send registration updates to this address. Type: `email`; required.
- **Phone number** (`phone`): Optional: use for last-minute event updates. Type: `text`; optional.
- **Number of guests** (`guest_count`): Do not include yourself in this number. Type: `integer`; required.
- **Events attending** (`attendance_days`): Select every part of the reunion you plan to attend. Type: `select_multiple`; required. Choices: Welcome reception, Campus program, Reunion dinner, Farewell gathering.
- **Meal preference** (`meal_preference`): Choose the main meal option for the alumnus. Type: `select_one`; required. Choices: Standard, Vegetarian, Vegan, No meal.
- **Dietary needs** (`dietary_needs`): List allergies or restrictions for you and your guests, with names where helpful. Type: `text`; optional.
- **Accessibility needs** (`accessibility_needs`): Describe mobility, hearing, visual, seating, or other accommodations. Type: `text`; optional.
- **Shirt size** (`shirt_size`): Choose a size only if reunion merchandise is included. Type: `select_one`; optional. Choices: XS, S, M, L, XL, 2XL, 3XL, No shirt.
- **Volunteer interest** (`volunteer_interest`): Tell organizers if they may contact you about helping. Type: `select_one`; optional. Choices: Yes, No, Maybe.
- **Reunion updates** (`updates_consent`): Choose whether the alumni office may send future reunion updates. Type: `select_one`; required. Choices: Yes, send updates, No future updates.

## Before publishing

- Replace attendance options with the actual reunion program.
- Add pricing, refund, guest, and photography terms before publishing.
- Use Stripe Payment Link in Publish settings for payment rather than collecting card data in form fields.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
