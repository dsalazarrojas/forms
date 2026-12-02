# Web Development Consultation Booking Form - Help Guide

## Purpose
This form books a one-on-one web development consultation with our team. It is used by prospective clients who want to discuss a new site, a redesign, or ongoing support before committing to a project. The form collects your contact details, preferred date and time, how you want to meet, the services you need, and a short description of your project so we can prepare for the call.

## How To Complete This Form
Fill in your name and email, choose your preferred consultation date and time, and tell us how you would like to meet. Pick the service that closest matches your goal and add a brief description of your project, including any existing website address. If you have a budget range in mind, select it; otherwise leave it as Not Sure Yet and add any scheduling notes before submitting.

## Field-by-Field Explanation
* **First Name** (`first_name`, `text`, required): Your first name so we can address you correctly in confirmations.
* **Last Name** (`last_name`, `text`, required): Your last name for the booking record.
* **Email Address** (`email`, `email`, required): The address we will use to confirm the appointment and send a calendar invite.
* **Phone Number** (`phone`, `text`, optional): A backup contact number in case we need to reschedule. Leave blank if you prefer email only.
* **Company or Project Name** (`company_name`, `text`, optional): The business or project name this consultation relates to, so we can look up any existing work.
* **Preferred Consultation Date** (`appointment_date`, `date`, required): The calendar date you would like to meet.
* **Preferred Consultation Time** (`preferred_time`, `time`, required): The start time you prefer on that date.
* **Consultation Format** (`consultation_format`, `select_one`, required): Choose Video Call, Phone Call, or In Person depending on how you want to meet.
* **Services You Are Interested In** (`services`, `select_one`, required): Pick the best fit from New Website Build, Website Redesign, E-Commerce Development, Maintenance and Support, or Custom Web Application.
* **Tell Us About Your Project** (`project_description`, `text`, optional): A few sentences on your goals, audience, current site, and any must-have features.
* **Estimated Budget Range** (`budget_range`, `select_one`, optional): Helps us recommend a realistic scope; choose Not Sure Yet if you are still exploring.
* **Anything Else We Should Know** (`additional_notes`, `text`, optional): Use this for questions you want answered on the call or constraints like time-zone or availability windows.

## Before Publishing
This form collects a preferred date and time, not a confirmed appointment. Before publishing, connect it to a calendar or manual confirmation step so clients receive a confirmed slot and time zone is clear. If you offer paid consultations, add your fee and cancellation policy outside this form rather than implying the booking itself is a commitment. Keep notifications to the address the client provides and do not add marketing opt-in here without separate consent.
