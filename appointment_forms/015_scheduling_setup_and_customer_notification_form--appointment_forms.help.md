# Scheduling Setup and Customer Notification Form - Help Guide

## Purpose
This form lets a staff member book an appointment for a customer and set up how that customer is notified about it. Schedulers, receptionists, or service coordinators use it to record who the appointment is for, which service it covers, when it starts and ends, and what confirmation or reminder messages should be sent. It collects the customer's contact details, the appointment date and times, and the notification preferences, plus any notes the team needs to remember.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Customer Name** and a **Customer Phone** where the customer can be reached. Add the **Customer Email** if you will send a written confirmation or calendar invite.
2. Choose the **Service Type** so the right team knows what the appointment is for.
3. Set the **Appointment Date**, **Start Time**, and **End Time**. Fill in **Duration (Minutes)** only if the length differs from those times.
4. Choose a **Customer Notification** option to set how the customer is told about the appointment.
5. If you want reminders, set the **Reminder Lead Time (Hours)** and **Max Reminders**.
6. Add any **Notes** the customer or your team should know, then submit.

## Field-by-Field Explanation
* **Customer Name** (`customer_name`, `text`, required: true): Full name of the customer being scheduled.
* **Customer Phone** (`customer_phone`, `text`, required: true): The number used to reach the customer about the appointment and to send notifications.
* **Customer Email** (`customer_email`, `email`, required: false): Email address for a written confirmation or calendar invite, if the customer wants one.
* **Service Type** (`service_type`, `select_one`, required: true): What kind of appointment is being scheduled, such as Consultation, Installation, Maintenance, or Repair.
* **Appointment Date** (`appointment_date`, `date`, required: true): The day the appointment is scheduled for.
* **Start Time** (`start_time`, `time`, required: true): The time the appointment begins.
* **End Time** (`end_time`, `time`, required: true): The time the appointment is expected to end.
* **Duration (Minutes)** (`duration_minutes`, `number`, required: false): Appointment length in minutes, only when it differs from the start and end times.
* **Customer Notification** (`notification_preference`, `select_one`, required: true): Whether to send a confirmation and reminders, reminders only, or no notifications.
* **Reminder Lead Time (Hours)** (`reminder_lead_hours`, `number`, required: false): How many hours before the appointment the reminder should be sent.
* **Max Reminders** (`max_reminders`, `number`, required: false): The maximum number of reminder messages to send for this appointment.
* **Notes** (`notes`, `note`, required: false): Scheduling notes or special instructions the customer or team needs to know.

## Before Publishing
- Notifications sent from this form should match what the customer actually agreed to. If **Customer Notification** is set to "Do not send notifications," make sure no automated message is triggered later; conversely, a phone-based reminder should not be promised unless the team has the staff to make those calls.
- Check local consent rules before sending SMS or email reminders. In many regions, contacting a customer for the appointment is fine, but marketing-style follow-up messages require separate consent.
- Make **Customer Name**, **Customer Phone**, **Service Type**, **Appointment Date**, **Start Time**, **End Time**, and **Customer Notification** required fields in your publishing settings so a booking is never missing its essential details.
- Decide what happens to the notification settings when the appointment is rescheduled or cancelled, so customers are not sent stale reminders.
