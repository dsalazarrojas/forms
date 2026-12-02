# Product Training Session Confirmation - Help Guide

## Purpose
This form is used by a training coordinator to confirm whether a person is attending a product training session and to record the session details. It collects the participant's name, email, and phone number, the product or course the session covers, and the session date, time, and location. It also tracks the participant's confirmation status and type so the coordinator knows who to expect and who still needs a response.

## How To Complete This Form
1. Enter the participant's name and email, and a phone number if you need one.
2. Add the product or training name and the session date, time, and location.
3. Select the participant's confirmation status and whether they are a new or returning participant.
4. Add any additional information or notes about the confirmation.

## Field-by-Field Explanation
* **Participant Name** (`participant_name`, `text`, required): Full name of the person attending the training session.
* **Participant Email** (`participant_email`, `email`, required): Email address to send the confirmation details to.
* **Participant Phone** (`participant_phone`, `text`, optional): Phone number in case the participant needs to be reached about the session.
* **Product or Training Name** (`training_name`, `text`, required): The product or training course covered in this session.
* **Training Session Date** (`training_session_date`, `date`, required): The date the training session is scheduled for.
* **Training Session Time** (`training_session_time`, `time`, optional): The start time of the session, if scheduled.
* **Session Location** (`session_location`, `text`, optional): Where the session is held, such as a room, address, or video call link.
* **Confirmation Status** (`participant_status`, `select_one`, required): The current confirmation status for this participant.
* **Participant Type** (`participant_type`, `select_one`, optional): Whether the person is new to the training or returning.
* **Additional Information** (`additional_info`, `text`, optional): Any other details the training coordinator should know.
* **Notes** (`notes`, `text`, optional): Internal notes about the confirmation, such as how the participant was contacted.

## Before publishing
- Confirm the session date, time, and location fields match how your training sessions are actually scheduled, and update them for each session rather than leaving stale dates in the form.
- The Confirmation Status list should reflect your real workflow (for example, whether you use waitlists or track no-shows). Remove any statuses you will not use.
- If participant emails and phone numbers are collected, tell participants what the confirmation email will look like and who will contact them, and follow any data-protection rules that apply to your organization.
- Decide who may change a participant's confirmation status and record who made the change, so the list of confirmed attendees stays trustworthy.
