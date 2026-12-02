# Nail Technician Client Consultation Form - Help Guide

## Purpose

This consultation form is completed by a new client sitting down with a nail technician for the first time, so the technician understands what the client wants before any service is booked. It records who the client is, which service they are mainly interested in, how often they usually get nail care, and roughly what they plan to spend per visit. It also captures contact details for scheduling, a preferred appointment time, and notes such as allergies or product sensitivities. The technician uses these answers to recommend the right services and a realistic maintenance schedule.

## How To Complete This Form

1. Enter your full name in **Client Name** so the consultation is attached to the right person.
2. Pick the service you are most interested in under **Preferred Service**: manicure, pedicure, polish, or nail extension.
3. Tell us how often you normally get professional nail care under **Nail Care Frequency** — pick "This is my first visit" if that applies.
4. Enter a rough per-visit budget in **Nail Care Budget** if you are comfortable sharing it; it helps the technician suggest suitable options.
5. Add your email and/or phone number if you want confirmations and scheduling calls.
6. Share your date of birth only if you want birthday offers or if age verification applies.
7. Choose the **Preferred Appointment Time** that suits you; the salon confirms the exact slot.
8. Use **Notes** for allergies, sensitivities, or looks you want to reference.

## Field-by-Field Explanation

*   **Client Name** (`client_preferences`, `text`, `required`): Your full name, so the consultation is attached to the right person.
*   **Preferred Service** (`preferred_service`, `select_one`, `required`): Manicure, Pedicure, Polish, or Nail Extension.
*   **Nail Care Frequency** (`nail_care_frequency`, `select_one`, `optional`): How often you typically get professional nail care, from weekly to every six weeks or more.
*   **Nail Care Budget** (`nail_care_budget`, `number`, `optional`): Approximate amount you plan to spend per visit, in dollars.
*   **Email** (`email`, `email`, `optional`): For appointment confirmations and reminders.
*   **Phone Number** (`phone_number`, `text`, `optional`): For scheduling calls and changes.
*   **Date of Birth** (`date_of_birth`, `date`, `optional`): Needed only for birthday offers or age verification.
*   **Preferred Appointment Time** (`time_of_visit`, `time`, `optional`): The time of day that works best for you.
*   **Notes** (`note`, `note`, `optional`): Allergies, product sensitivities, or styles you want to reference.

## Before Publishing

*   Say plainly why you ask for a date of birth (for example, a birthday reward program) and link your privacy policy; if you have no such program, remove the field rather than collect data you will not use.
*   Post your salon's license number as required by your state board, and keep in mind this form does not replace the in-person assessment — a technician should still examine nails and skin before the first service.
*   This form does not diagnose or treat nail or skin conditions; clients with signs of infection should be referred to a medical professional before services are performed.
*   Update the **Preferred Service** options to match your actual menu and price list, and mark as required whichever fields your booking system needs.
