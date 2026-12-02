# Daily Time Tracker - Help Guide

## Purpose
This form lets team members log time spent on specific tasks and projects for the day. Managers and freelancers use it to track billable and non-billable hours, understand how time is allocated across projects, and support accurate invoicing and payroll reporting.

## How To Complete This Form
1. Enter a short description of the task you worked on and the project or client it belongs to.
2. Select the work date and the start and end times, then confirm the automatically calculated or manually entered total hours.
3. Choose the task category and whether the time is billable, add any notes about blockers or context, and enter your name and work email before submitting.

## Field-by-Field Explanation
- **Task Description** (`task_description`, text, required): What you worked on in one concise sentence, e.g. "Drafted homepage wireframes."
- **Project Name** (`project_name`, text, required): The project or client code this task rolls up to.
- **Work Date** (`work_date`, date, required): The calendar day the work occurred.
- **Start Time** (`start_time`, time, required): Clock time you began the task.
- **End Time** (`end_time`, time, required): Clock time you finished the task.
- **Total Hours** (`total_hours`, number, required): Duration in decimal hours (e.g. 1.5 for 90 minutes). Cross-check against start/end times.
- **Task Category** (`task_category`, select_one, required): Client Work, Internal Project, Meetings, Research and Planning, Administrative, or Other.
- **Billable?** (`billable`, select_one, required): Select Billable if the client will be charged, otherwise Non-Billable.
- **Notes** (`notes`, text, optional): Optional context such as blockers, tools used, or handoff notes.
- **Submitted By** (`submitted_by`, text, required): Full name of the person logging the time.
- **Email Address** (`email`, email, required): Work email so a manager can follow up if hours need clarification.

## Tips
- Log time daily rather than at the end of the week to avoid rounding errors.
- Keep task descriptions specific enough that a manager who was not in the room can understand what was done.

## Before Publishing
This form collects self-reported time only — it does not verify hours or calculate overtime, and is not a legal time-and-attendance system of record. Customize the Task Category options to match your actual project list so people do not pick "Other" by default, and decide whether entries require manager approval before they flow to payroll or invoicing. Store submissions securely and limit access to managers and payroll staff, and avoid collecting sensitive personal data beyond work email and name.
