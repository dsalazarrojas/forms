# Daycare Child Arrival Check-In

## Purpose
This form records a single child's morning check-in at daycare, capturing who dropped the child off, when they arrived, and how to reach the caregiver during the day. It is used by front-desk staff and teachers to maintain an accurate attendance log, verify authorized adults, and note health or care instructions. Submit one form per child, per arrival — do not reuse it for multiple children.

## How to Complete This Form
Complete the form at the entrance with the staff member present. Enter the child's full name and your name exactly as registered, record the drop-off time, and confirm your relationship and contact number. Add any medication, allergy, or mood notes in the instructions field, then provide the expected pickup time if known and submit.

## Field-by-Field Explanation

* **Welcome — Arrival Check-In** (`arrival_details`, note): Overview only. No input needed — confirms you are using the daily arrival form.
* **Has the Child Taken Any Medication This Morning?** (`child`, select one, optional): Choose Yes if medication was administered today and describe it below; otherwise choose No.
* **Drop-Off Time** (`drop_off_time`, time, required): Your observed handoff time. Use the center's clock.
* **Name of Person Dropping Off** (`caregiver_name`, text, required): Full legal name of the adult present.
* **Best Contact Phone for Today** (`phone_number`, text, required): Mobile number where you will answer until pickup.
* **Arrival Time Verified by Staff** (`arrival_time`, time, optional): Staff-confirmed clock-in time. Parents may leave blank for staff to fill.
* **Relationship to Child** (`caregiver_relationship`, select one, required): Select Parent, Legal Guardian, Grandparent, or Other Authorized Adult.
* **Health, Mood, or Special Instructions for Today** (`notes`, text, optional): Free text for allergies, feeding, sleep, or behavior notes.
* **Expected Pickup Time** (`pickup_time`, time, optional): Your planned collection time so staff can prepare the child.
* **Child's Full Name** (`child_name`, text, required): First and last name as enrolled.

## Before Publishing

Customize the relationship options to match your authorized pickup list and local licensing rules. Add your privacy and retention notice for phone numbers and decide whether pickup times create a commitment or are estimates only. Do not use this check-in as a substitute for sign-out: require a separate verified pickup signature. Store these records securely and restrict access to classroom and office staff only, following your jurisdiction's child-care record-keeping requirements.
