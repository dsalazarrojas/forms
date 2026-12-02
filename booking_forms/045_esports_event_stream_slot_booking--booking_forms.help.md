# Esports Event Stream Slot Booking Form - Help Guide

## Purpose
This form requests a scheduled streaming slot during an esports event or tournament. It is used by teams, casters, and creators who need airtime on the official broadcast schedule. The form collects your contact details, team or channel name, platform, game title, and your requested date, start time, and duration so organizers can place you on the calendar without overlapping other streams.

## How To Complete This Form
Enter your contact information and the team or channel name as it should appear on the public schedule. Select your streaming platform and enter the game or title for this slot. Pick the date, start time, and how long you need, then add the parent event name and a short description of what you plan to stream. Use the notes field for any technical needs such as commentary, overlays, or match delays.

## Field-by-Field Explanation
* **Your Full Name** (`requester_name`, `text`, required): The person making the request and receiving the confirmation.
* **Contact Email** (`requester_email`, `email`, required): Where we will send the approval, schedule link, and any time changes.
* **Contact Phone** (`requester_phone`, `text`, optional): For urgent day-of updates only; leave blank if email is sufficient.
* **Team or Channel Name** (`team_name`, `text`, required): The name that will be listed in the published slot schedule.
* **Team Captain or Main Contact** (`team_leader`, `text`, optional): The lead for this slot if different from the requester.
* **Streaming Platform** (`platform`, `select_one`, required): Choose Twitch, YouTube, Facebook Gaming, or Kick.
* **Game or Title** (`game_title`, `text`, required): The game or broadcast title for this slot.
* **Requested Stream Date** (`stream_date`, `date`, required): The calendar date you are requesting.
* **Requested Start Time** (`stream_start_time`, `time`, required): Your preferred start time in the event time zone shown on the event page.
* **Requested Duration** (`stream_duration`, `select_one`, required): How long you need - 30, 60, 90, or 120 minutes.
* **Event or Tournament Name** (`event_name`, `text`, optional): The larger event this stream is part of, if applicable.
* **Stream Description** (`stream_description`, `text`, optional): A one- or two-sentence summary of the match or content planned.
* **Technical or Scheduling Notes** (`special_requirements`, `text`, optional): Anything organizers should know about setup, co-streams, or availability constraints.

## Before Publishing
A submitted request is not a confirmed slot until organizers approve it and publish the schedule. Before publishing, set and display the event time zone, the conflict and overlap rules, and how approvals and cancellations are communicated. Keep the request window and slot lengths aligned with your actual broadcast capacity and avoid collecting platform credentials in this form.
