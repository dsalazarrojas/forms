# Auto Repair Service Request Form — Help Guide

## Purpose

This form collects the vehicle and symptom details a repair shop needs to triage a service request, prepare follow-up questions, and offer an appointment slot. Vehicle owners and fleet staff use it to request service when a vehicle needs attention. It captures the owner's contact information, the vehicle's year, make, and model, the symptoms or concern described, and scheduling and contact preferences.

## What it collects

The template contains 14 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use for non-emergency service inquiries; the shop should diagnose and approve work separately after inspecting the vehicle.

## Field guide

- **Customer name** (`customer_name`): Enter the person authorized to discuss the vehicle. Type: `text`; required.
- **Email address** (`email`): We will send appointment or estimate updates here. Type: `email`; required.
- **Phone number** (`phone`): Enter the best number for diagnostic questions. Type: `text`; required.
- **Vehicle year** (`vehicle_year`): Enter the four-digit model year. Type: `integer`; required.
- **Make** (`vehicle_make`): Enter the manufacturer. Type: `text`; required.
- **Model** (`vehicle_model`): Enter the model and trim when known. Type: `text`; required.
- **Approximate mileage** (`mileage`): Enter the current odometer reading without punctuation. Type: `integer`; optional.
- **Service needed** (`service_types`): Select all that may apply; the shop will confirm after inspection. Type: `select_multiple`; required. Choices: Maintenance, Brakes, Tires, Engine or transmission, Electrical or battery, Heating or air conditioning, Diagnostic inspection, Other.
- **Describe the concern** (`customer_concern`): Explain symptoms, sounds, smells, conditions, and when the issue began. Type: `text`; required.
- **Warning lights** (`warning_lights`): List illuminated dashboard warnings or enter none. Type: `text`; optional.
- **Preferred service date** (`preferred_date`): Choose your first available date. Type: `date`; required.
- **Preferred arrival time** (`preferred_time`): Choose an approximate time; the shop will confirm availability. Type: `time`; optional.
- **Vehicle mobility** (`tow_needed`): Tell the shop whether the vehicle can be driven safely to the location. Type: `select_one`; required. Choices: Drivable, Tow may be needed, Already at shop.
- **Preferred contact** (`contact_preference`): Choose how the shop should confirm next steps. Type: `select_one`; required. Choices: Phone, Text, Email.

## Before publishing

- State that online descriptions are not a diagnosis or price authorization.
- Publish towing and unsafe-to-drive instructions prominently.
- Replace service types and hours with the shop's actual capabilities.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
