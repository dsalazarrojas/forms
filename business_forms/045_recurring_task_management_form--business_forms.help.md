# Recurring Task Management Form - Help Guide

## Purpose
This form lets a team member or manager set up or update a recurring task. It records the task's name, description, assignee, status, priority, and repeating schedule, plus the next due date and reminder preference. The responses keep the team's recurring-work list current and give the assignee a clear, agreed schedule.

## How To Complete This Form
1. Give the task a clear name and describe what it involves.
2. Name the person responsible for the task.
3. Set the task status and priority.
4. Choose how often the task repeats and, if needed, which day it falls on.
5. Enter the start date and the next due date (and due time if it has a fixed one).
6. Choose a reminder preference and add any notes before submitting.

## Field-by-Field Explanation

* **Task Name** (`task_name`, `text`, required): A short, clear name for the recurring task.
* **Task Description** (`task_description`, `text`, optional): What the task involves and what counts as complete.
* **Assignee** (`assignee`, `text`, required): The person responsible for completing the task each cycle.
* **Task Status** (`task_status`, `select_one`, required): Active, Paused, Completed, or Cancelled.
* **Priority** (`priority`, `select_one`, required): High, Medium, or Low, depending on how urgent the task is.
* **Recurrence** (`recurrence_type`, `select_one`, required): How often the task repeats — Daily, Weekly, Monthly, Quarterly, or Does Not Repeat.
* **Recurrence Day** (`recurrence_day`, `text`, optional): The specific day or days the task falls on, such as "Every Monday".
* **Start Date** (`start_date`, `date`, optional): When the recurring task first starts.
* **Next Due Date** (`due_date`, `date`, required): The next date the task must be completed by.
* **Due Time** (`due_time`, `time`, optional): The time of day the task should be completed, if it has a fixed time.
* **Reminder** (`reminder_time`, `select_one`, optional): How long before the due date the assignee should be reminded, or None.
* **Completion Notes** (`completion_notes`, `text`, optional): What was completed or blocked during the current cycle.
* **Additional Comments** (`comments`, `text`, optional): Anything else the team should know.

## Before Publishing
- Decide whether this form creates new tasks or edits existing ones, and who is allowed to submit. A form open to everyone can let anyone reassign tasks, so restrict access if that matters.
- Assign tasks only to named people who have agreed to take them on, and say so in the form copy so submissions are realistic.
- Make clear how completion is verified and who schedules the next cycle — this form records the schedule, it does not enforce it.
- Reminders only work if they are wired to the tools your team actually uses (email, calendar, or chat), so configure that where the form's responses are stored.
- This is a planning form, not a formal work-order or service-level agreement, so do not present it as guaranteeing deadlines or service commitments.
