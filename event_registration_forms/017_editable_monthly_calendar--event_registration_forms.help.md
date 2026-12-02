# Monthly Calendar Event Form - Help Guide

## Purpose
The Monthly Calendar Event Form lets a user add or edit an event on a shared monthly calendar, including one-time and repeating events. Team members, event organizers, and schedulers use it to publish meetings, appointments, deadlines, and social events so everyone sees them on the calendar. The form collects the event title, type, date and time, location, attendees, repetition rules, and reminders.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter a short event title and choose the event type.
2. Add a description if you want people to know more about the event.
3. Enter the date, start time, and end time, and indicate whether it is an all-day event.
4. Add the location and list the attendees.
5. Choose how often the event repeats and, if it repeats, the last date it should occur.
6. Set a reminder if you would like one, and add any notes.
7. Review your entries and save the event to the calendar.

## Field-by-Field Explanation

* **Event Title** (`1`, `text`, required): Enter a short name for the event, such as "Team stand-up".
* **Event Type** (`2`, `select_one`, required): Choose the kind of event you are adding to the calendar.
* **Description** (`3`, `text`, optional): Add a short description of what the event is about.
* **Date** (`4`, `date`, required): Enter the date of the event.
* **Start Time** (`5`, `time`, required): Enter the time the event starts.
* **End Time** (`6`, `time`, optional): Enter the time the event ends. Leave blank for a deadline or open-ended event.
* **All Day Event** (`7`, `select_one`, required): Choose whether the event lasts the whole day.
* **Location** (`8`, `text`, optional): Enter where the event takes place, such as a room, address, or online link.
* **Attendees** (`9`, `text`, optional): List the people invited or required to attend.
* **Repeats** (`10`, `select_one`, required): Choose how often the event repeats, if it is recurring.
* **Repeat Until** (`11`, `date`, optional): Enter the last date the event should repeat, if it is recurring.
* **Reminder** (`12`, `select_one`, optional): Choose how far in advance you would like a reminder.
* **Notes** (`13`, `text`, optional): Add any other details about the event.

## Before publishing

- Confirm the Event Type and Repeats options match the calendar's use, and update them if your team schedules kinds of events not listed here.
- Decide whether End Time should stay optional, since deadlines and all-day events may not need one.
- If attendees receive invitations automatically, verify the notification wording so event invitations are not sent before the organizer confirms the event.
