# Fingerprinting Quote Request Form — Help Guide

## Purpose

Collect the service, volume, location, and timing details a fingerprinting provider needs to return an accurate quote. HR staff, hiring managers, and individuals use it to request ink-card, live-scan, or background-check fingerprinting for one person or a group. It gathers the requester's contact information, the expected number of people, where service should take place, and required turnaround, so the provider can price the job before any identity requirements or appointment availability are confirmed.

## What it collects

The template contains 11 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use for individual, group, or mobile-service inquiries before confirming identity requirements and appointment availability.

## Field guide

- **Requester name** (`requester_name`): Enter the person coordinating the quote. Type: `text`; required.
- **Organization** (`organization`): Optional: enter the employer, agency, or group requesting service. Type: `text`; optional.
- **Email address** (`email`): We will send the quote to this address. Type: `email`; required.
- **Phone number** (`phone`): Enter the best number for clarifying service requirements. Type: `text`; required.
- **Fingerprinting service** (`service_type`): Choose the closest service; the provider will confirm eligibility. Type: `select_one`; required. Choices: Ink card, Digital live scan, Background-check bundle, Mobile onsite service, Not sure.
- **Number of people** (`people_count`): Enter the expected number of individuals to be fingerprinted. Type: `integer`; required.
- **Service location** (`service_location`): Choose where the fingerprinting should take place. Type: `select_one`; required. Choices: Provider office, Customer site, No preference.
- **City and postal code** (`city_postal`): Enter the location used to estimate travel or find the nearest office. Type: `text`; required.
- **Preferred service date** (`preferred_date`): Choose a target date; availability will be confirmed separately. Type: `date`; optional.
- **Required turnaround** (`turnaround`): Choose when completed results or cards are needed. Type: `select_one`; required. Choices: Standard, Within one week, Within two business days, Not sure.
- **Agency requirements or notes** (`requirements_notes`): Name the requesting agency, card type, or jurisdiction without entering sensitive identification numbers. Type: `text`; optional.

## Before publishing

- List only fingerprinting methods and jurisdictions you support.
- Do not ask applicants to submit government ID numbers through an unsecured form.
- State that the quote is not an appointment confirmation.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
