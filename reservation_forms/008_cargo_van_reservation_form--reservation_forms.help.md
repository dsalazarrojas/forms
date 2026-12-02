# Cargo Van Reservation Form — Help Guide

## Purpose

Collect dates, driver, cargo, location, and assistance needs so a fleet team can confirm the right van and handoff plan.

## What it collects

The template contains 14 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use for reservation requests; fleet staff should still verify vehicle availability, driver eligibility, and load limits before approval.

## Field guide

- **Requester name** (`requester_name`): Enter the person responsible for this reservation. Type: `text`; required.
- **Email address** (`email`): Confirmation and pickup instructions will be sent here. Type: `email`; required.
- **Phone number** (`phone`): Enter a number reachable during the reservation. Type: `text`; required.
- **Pickup date** (`pickup_date`): Choose the requested pickup date. Type: `date`; required.
- **Pickup time** (`pickup_time`): Enter the requested local pickup time. Type: `time`; required.
- **Return date** (`return_date`): Choose the expected return date. Type: `date`; required.
- **Return time** (`return_time`): Enter the expected local return time. Type: `time`; required.
- **Trip purpose** (`trip_purpose`): Briefly explain the route or work the van will support. Type: `text`; required.
- **Cargo category** (`cargo_category`): Choose the closest category; list restrictions below. Type: `select_one`; required. Choices: Boxes or supplies, Equipment, Furniture, Event materials, Other.
- **Estimated cargo weight** (`estimated_weight`): Enter an approximate weight in the unit your fleet uses. Type: `decimal`; optional.
- **Loading assistance** (`loading_assistance`): Tell the fleet team whether special handling is required. Type: `select_one`; required. Choices: Not needed, Cart or dolly, Lift assistance, Not sure.
- **Driver name** (`driver_name`): Enter the person expected to drive the vehicle. Type: `text`; required.
- **Driver eligibility** (`license_confirmation`): Confirm the driver will meet the published license and authorization requirements. Type: `select_one`; required. Choices: Confirmed, Needs verification.
- **Route, parking, or cargo notes** (`route_notes`): Include destinations, access restrictions, oversized items, or a second acceptable time. Type: `text`; optional.

## Before publishing

- Publish vehicle capacity, prohibited cargo, mileage, fuel, and cancellation rules.
- Verify licenses through your approved process rather than requesting identity-document images here.
- Make clear that submission is a request until the fleet team confirms it.
- Tell requesters what the driver must present at pickup (for example, a valid driver's license matching the reservation) so they can plan ahead.
