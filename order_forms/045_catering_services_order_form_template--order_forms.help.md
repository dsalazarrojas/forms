# Catering Services Order Form — Help Guide

## Purpose

Collect event, guest, menu, dietary, staffing, equipment, setup, location, and budget details for a catering proposal or order confirmation.

## What it collects

The template contains 16 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use after publishing service boundaries and lead times; the caterer should confirm availability, final quantities, price, and contract separately.

## Field guide

- **Customer name** (`customer_name`): Enter the person authorized to approve the catering order. Type: `text`; required.
- **Company or organization** (`company`): Optional: enter the organization hosting or paying for the event. Type: `text`; optional.
- **Email address** (`email`): Proposal, confirmation, and final-count reminders will be sent here. Type: `email`; required.
- **Phone number** (`phone`): Enter a number reachable during event planning and setup. Type: `text`; required.
- **Event date** (`event_date`): Choose the date guests will be served. Type: `date`; required.
- **Service time** (`service_time`): Enter the planned meal or service time. Type: `time`; required.
- **Venue and address** (`venue`): Include venue name, room, street address, and access instructions. Type: `text`; required.
- **Estimated guest count** (`guest_count`): Enter the current estimate; the caterer will set a final-count deadline. Type: `integer`; required.
- **Service style** (`service_style`): Choose the preferred service format. Type: `select_one`; required. Choices: Drop-off, Buffet, Plated meal, Passed appetizers, Food stations, Not sure.
- **Menu preferences** (`menu_preferences`): Select broad directions and add specifics below. Type: `select_multiple`; required. Choices: Breakfast or brunch, Lunch, Dinner, Appetizers, Desserts, Vegetarian-forward, Custom menu.
- **Dietary restrictions and allergies** (`dietary_needs`): List known counts and allergens; final safety capability must be confirmed with the caterer. Type: `text`; optional.
- **Beverage service** (`beverages`): Describe non-alcoholic or licensed beverage needs and estimated quantities. Type: `text`; optional.
- **Staff and equipment** (`equipment_staff`): List servers, bartenders, rentals, linens, tableware, warming equipment, or cleanup needs. Type: `text`; optional.
- **Venue access or setup time** (`setup_time`): Enter when the catering team may enter and when cleanup must finish. Type: `time`; optional.
- **Estimated catering budget** (`budget`): Enter the amount before tax, fees, or gratuity in your working currency. Type: `decimal`; optional.
- **Event notes** (`event_notes`): Include theme, schedule, kitchen access, parking, loading, contact onsite, and decision deadline. Type: `text`; optional.

## Before publishing

- Replace menu and service-style options with your current offerings.
- Publish deposit, final-count, cancellation, delivery, allergy, tax, and gratuity terms.
- Use Stripe Payment Link in Publish settings; never add card-number or security-code fields.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
