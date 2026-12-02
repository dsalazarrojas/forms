# Pranic Healing Session Form - Help Guide

## Purpose

This form is used by a wellness clinic to book and track pranic healing sessions for clients. The practitioner or front-desk staff fills it out when scheduling a session, recording the client's contact details, the session date and time, the assigned therapist, and the session status. It captures everything needed to run the clinic's appointment calendar and follow up with clients.

## How To Complete This Form

To complete this form, follow these steps:

1. Enter the client's name, phone number, and email address so the clinic can confirm the booking and send reminders.
2. Choose the session date and the start time; add an end time or duration if the session differs from the standard length.
3. Select whether the session is private or a group session.
4. Assign a therapist who will conduct the session.
5. Set the initial status (Booked) and update it to Cancelled or Done as needed.
6. Add any session notes, such as techniques used or client feedback.

## Field-by-Field Explanation

* **Client Name** (`client_name`, text, required): Full name of the client receiving the session.
* **Client Phone Number** (`client_phone`, text, required): Best phone number to reach the client for scheduling and reminders.
* **Client Email Address** (`client_email`, email, required): Email address for booking confirmation and session reminders.
* **Session Date** (`session_date`, date, required): Date of the scheduled healing session.
* **Start Time** (`session_start_time`, time, required): Time the session is scheduled to begin.
* **End Time** (`session_end_time`, time, optional): Time the session is expected to end. Leave blank to use the standard duration.
* **Duration (Minutes)** (`session_duration`, number, optional): Planned session length in minutes.
* **Session Type** (`session_type`, select_one, required): Choose Private for a one-on-one session or Group for a group session.
* **Assigned Therapist** (`assigned_to`, select_one, required): Select the therapist who will conduct the session (Jimmy, Sarah, or Jane).
* **Session Status** (`session_status`, select_one, required): Current status of the session - Booked, Cancelled, or Done.
* **Session Notes** (`session_note`, note, optional): Any notes about the session, such as techniques used or client feedback.

## Before Publishing

Pranic healing is a complementary wellness practice and is not a licensed medical treatment. Do not claim in this form's wording that pranic healing diagnoses, treats, cures, or prevents any medical condition, and do not imply regulatory approval from any health authority. If clients may ask health-related questions, make it clear in your clinic's intake materials that a qualified medical professional should be consulted for medical concerns. Also keep the therapist list (Jimmy, Sarah, Jane) current with your actual staff, and ensure client contact details are stored and disposed of in line with your clinic's privacy obligations, since this form collects personal information such as phone numbers and email addresses.
