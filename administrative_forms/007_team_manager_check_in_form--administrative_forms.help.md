# Team Manager Weekly Check-In - Help Guide

## Purpose
This form structures a regular one-on-one or team check-in led by a manager. It is used by team leads and managers to record attendance, what was discussed, and next steps so follow-up stays consistent week to week. The completed form creates a short shared record that both manager and team can reference.

## How To Complete This Form
Enter the date, time, manager name, and who attended, then choose the purpose of the check-in. Summarize topics discussed, progress since last time, and any blockers, and list action items with owners and due dates. Close by selecting the overall team status and scheduling the next check-in.

## Field-by-Field Explanation
* **Check-In Date** (`check_in_date`, date, required): Date this check-in occurred.
* **Check-In Time** (`check_in_time`, time, optional): Start time of the meeting.
* **Manager Name** (`manager_name`, text, required): Person facilitating the check-in.
* **Team Members Present** (`team_members_present`, text, required): Comma-separated names of attendees; note absentees if relevant.
* **Purpose of Check-In** (`check_in_purpose`, select_one, required): Weekly Status Update, Project Kickoff, Performance Review, or Issue Resolution.
* **Topics Discussed** (`topics_discussed`, text, required): 2–4 bullet-style sentences covering what was reviewed.
* **Progress Summary** (`progress_summary`, text, optional): Concrete wins or completed tasks since last check-in.
* **Blockers or Concerns** (`blockers`, text, optional): Anything slowing the team down and what help is needed.
* **Action Items** (`action_items`, text, optional): Tasks agreed to, with owner initials and deadline (e.g., "Alex — draft Q3 plan by 6/10").
* **Overall Team Status** (`overall_status`, select_one, required): On Track, At Risk, Behind Schedule, or Completed.
* **Next Check-In Date** (`next_check_in_date`, date, optional): Set the follow-up so it appears on calendars.
* **Additional Feedback** (`additional_feedback`, note, optional): Open space for kudos, morale notes, or process ideas.

## Before Publishing
This is an internal communication record, not a formal performance evaluation or HR action. Avoid putting sensitive personnel decisions or disciplinary language in the form itself — handle those through your HR system. Customize the purpose options and status levels to match your cadence (weekly, biweekly), and decide who can view submissions so feedback stays constructively shared within the team.
