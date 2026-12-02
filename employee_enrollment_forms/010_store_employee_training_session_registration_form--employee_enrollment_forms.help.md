# Store Employee Training Session Registration — Help Guide

## Purpose

Register a store employee for a specific training session so the training coordinator knows who is attending, which topic they signed up for, and when they are available. It is filled out by the employee (or their manager on their behalf) before the session and produces the list the coordinator uses to build the schedule and send confirmations.

## What it collects

The template contains 13 focused fields. Required questions capture the employee's name and contact, the training topic, the preferred date and time, availability, and an agreement to attend; optional questions cover employee ID, department, location, manager approval, and any accommodations. Labels, hints, and choice lists are written for the employee rather than as internal placeholders.

## When to use it

Use whenever a training session is announced and employees need to sign up. It captures enrollment and scheduling preferences; it does not replace a manager-approved attendance policy or any certification requirements for regulated training topics.

## Field guide

- **Employee full name** (`employee_name`): Enter your full name as it appears on your employee records. Type: `text`; required.
- **Employee ID** (`employee_id`): Enter your employee or badge number, if your store uses one. Type: `text`; optional.
- **Work email address** (`email`): Enter the email address where your session confirmation should be sent. Type: `email`; required.
- **Phone number** (`phone`): Enter a phone number where you can be reached about the session, if needed. Type: `text`; optional.
- **Department or team** (`department`): Enter your department or team, if applicable. Type: `text`; optional.
- **Training topic** (`training_topic`): Choose the training topic you are registering for. Type: `select_one`; required. Choices: New employee onboarding, Customer service skills, Cash handling and point of sale, Workplace safety procedures, Product knowledge, Other.
- **Session date** (`session_date`): Choose the date of the training session you wish to attend. Type: `date`; required.
- **Session start time** (`session_time`): Enter the time the session begins. Type: `time`; required.
- **Session location** (`training_location`): Enter the room, training area, or site where the session will take place, if known. Type: `text`; optional.
- **Manager name** (`manager_name`): Enter your manager's name if approval is required for the session. Type: `text`; optional.
- **Accommodations needed** (`accommodations`): Describe any schedule, accessibility, or other accommodations you need. Type: `text`; optional.
- **Availability confirmation** (`attendance_confirmation`): Confirm whether you can attend the session at the date and time selected. Type: `select_one`; required. Choices: I confirm I am available; I need a different date or time.
- **Agreement to attend** (`agree`): Confirm you agree to attend the session and follow the store's training policy. Type: `select_one`; required. Choices: I agree to the training session terms.

## Before publishing

- Decide who receives the registrations and how confirmations are sent, so employees are not left waiting on an unread submission.
- Confirm the training topics and locations are current before sharing the form; remove any topics not actually offered.
- If the session is mandatory or safety-related, check your store's scheduling and notification policy so registered employees are cleared with their managers.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
