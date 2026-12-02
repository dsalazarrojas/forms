# Recurring Meeting Scheduling Form - Help Guide

## Purpose

This form schedules a recurring meeting series in one submission instead of creating the same event over and over. An organizer fills it in with the meeting name, attendees, first date, start and end times, and the repeat interval. It collects everything needed to set up the calendar series and share it with the group, including location, agenda, and how long the series should run.

## How To Complete This Form

1. Give the meeting a clear title and confirm you are the organizer (or the person submitting on their behalf).
2. Set the first meeting date and the start and end times; the repeat settings build the rest of the series from these.
3. Pick the repeat interval that matches the intended schedule, and set a "repeat until" date if the series is not open-ended.
4. Add location and agenda so attendees know where to go and what will be covered.

## Field-by-Field Explanation

* **Meeting title** (`meeting_title`, `text`, required)
	+ A short name for the meeting series so it is easy to identify.
* **Meeting organizer** (`organizer`, `text`, required)
	+ Your name or the person coordinating the series.
* **Who should attend?** (`attendees`, `text`, optional)
	+ List each person's name and, if you have them, email addresses.
* **First meeting date** (`first_meeting_date`, `date`, required)
	+ The date of the first session in the series.
* **Start time** (`start_time`, `time`, required)
	+ The time each session begins.
* **End time** (`end_time`, `time`, required)
	+ The time each session ends.
* **How often should the meeting repeat?** (`repeat_frequency`, `select_one`, required)
	+ Pick the interval for the series, from weekly to quarterly, or "Only once" if it is a single meeting.
* **Which days of the week should it fall on?** (`recurring_days`, `select_multiple`, optional)
	+ For a weekly meeting, pick the weekday that suits everyone.
* **Repeat until** (`recurring_until`, `date`, optional)
	+ The last date the series should run; leave blank if it continues indefinitely.
* **Meeting duration in minutes** (`duration_minutes`, `number`, optional)
	+ How long each session should last, if different from the start and end times above.
* **Meeting location** (`meeting_location`, `text`, optional)
	+ Room, address, or video call link.
* **Agenda items** (`agenda`, `text`, optional)
	+ A short list of topics to cover in each session.
* **Notes or special requests** (`notes`, `text`, optional)
	+ Anything the organizer or attendees should know in advance.

## Before Publishing

* If the form is public, collect attendee details only from the organizer and keep the attendee list confidential — do not display who is invited to anyone outside the group.
* State how long the series runs (via the "Repeat until" field) before publishing, so attendees know the commitment they are signing up for.
* For recurring meetings that involve clients or minors, confirm that consent to record or share the meeting link is covered separately; a scheduling form does not grant that permission.
* Decide whether recurring sessions should be auto-created or sent to the organizer for approval first; unexpected auto-invites annoy people, so make the process clear in the submission confirmation.

Tips:

* A descriptive title plus location makes each calendar entry recognizable at a glance.
* Double-check the first meeting date and start time before submitting — they anchor the whole series.
* Set a "repeat until" date for finite series so the calendar does not run forever.
