# Declaration of Presence — Help Guide

## Purpose

This form creates a dated record that a person was present at a specific location or event, along with how they traveled there and why. It is completed by the attendee — an employee, student, contractor, or visitor — and reviewed by the organization hosting or overseeing that location. It collects your identity and contact details, the date, arrival time and length of the visit, the location(s) involved, your mode of transport, and the purpose of the visit.

## How To Complete This Form

1. Enter your full legal name, email address, and (optionally) a phone number.
2. Enter the date you were present and your approximate arrival time; add the duration in minutes if you know it.
3. Select how you traveled to the location. If you choose Other, describe your transport in one line.
4. Select every location where your presence is being declared. If it is not listed, choose Other and name the building, room, or venue.
5. Choose the main purpose of your visit, or describe it under Other Purpose of Visit.
6. Read the declaration statement and submit.

## Field-by-Field Explanation

* **Full Legal Name** (`full_name`, `text`, required): Your name as it should appear on the attendance record.
* **Email Address** (`email`, `email`, required): Where your declaration copy and any follow-up questions are sent.
* **Phone Number** (`phone`, `text`, optional): Only needed if the organizer may have to reach you quickly about this visit.
* **Date of Visit** (`date_of_visit`, `date`, required): The calendar date you were present.
* **Arrival Time** (`time_of_visit`, `time`, required): Your approximate arrival time; estimates are fine.
* **Duration of Visit (Minutes)** (`duration_of_visit`, `number`, optional): How long you stayed, in whole minutes.
* **Mode of Transport** (`mode_of_transport`, `select_one`, optional): Walk, Drive, Bicycle, Public Transit, or Other.
* **Other Mode of Transport** (`mode_of_transport_other`, `text`, optional): A short description if you selected Other (e.g., rideshare, motorcycle).
* **Location(s) Visited** (`location`, `select_multiple`, required): Every area or venue covered by this declaration — select all that apply.
* **Other Location** (`location_other`, `text`, optional): The specific building, room, or venue if you selected Other.
* **Purpose of Visit** (`purpose_of_visit`, `select_one`, required): Meeting, Training, Event, Site Visit, or Other.
* **Other Purpose of Visit** (`purpose_of_visit_other`, `text`, optional): A brief statement of the reason for your visit if you selected Other.
* **Declaration** (`declaration_statement`, `note`): A reminder that submitting the form declares the details above are true.

# Tips

* Submit one declaration per visit — do not combine several dates or locations into a single submission unless they share the same visit details.
* If you are unsure of exact times, give your best estimate rather than leaving the field blank.

## Before Publishing

* This form captures a typed submission, not a handwritten signature. If your process legally requires a signed attestation, pair it with an in-person sign-in sheet or an e-signature step before relying on it.
* Replace the default Location(s) Visited options with your actual site names before launch — the shipped list only covers common cases.
* Submissions contain personal movement data. Restrict who can review them and set a retention period consistent with your privacy policy.
* A submitted declaration is a self-reported attendance record. It is not identity verification or certified proof of attendance, so do not present it as either.
