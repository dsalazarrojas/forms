# Daily Time Record - Attendance and Overtime Log - Help Guide

## Purpose

Records one work period's actual attendance so supervisors, HR clerks, and payroll staff can verify what time clock entries an employee actually made. It captures clock-in and clock-out times, minutes late, overtime hours, and a daily grooming/appearance rating, and attaches the calendar date to each clocked entry so the log lines up with the approved on-duty schedule. The result supports attendance review and the overtime figures that feed payroll.

## How to complete this form

1. Start with the primary entry: pick the clock-in and clock-out times, the number of minutes late, overtime hours, and a grooming rating.
2. If the period spans several recorded time blocks, use additional entries 1, 2, and 3 for the clock-in/out times, and entries 1 through 4 for the minutes late and overtime hours, one set per recorded time block.
3. For each recorded day, enter the calendar date of the clock-in and the calendar date of the clock-out in the day slots below.
4. Enter 0 wherever the employee was on time or worked no overtime, so the record is complete.

## Field guide

- **Time In - Primary Entry** (`time_in`, select, required): The employee's clock-in time for the primary entry.
- **Time Out - Primary Entry** (`time_out`, select, required): The employee's clock-out time for the primary entry.
- **Minutes Late - Primary Entry** (`late`, number, required): Minutes late vs. the scheduled start; enter 0 if on time.
- **Overtime Hours - Primary Entry** (`overtime`, number, required): Overtime hours worked; enter 0 if none.
- **Grooming Rating - Primary Entry** (`grooming`, number, required): Grooming/appearance on the department's 1-20 scale (1 = must improve, 20 = exemplary).
- **Time In - Additional Entry 1-3** (`time_in_1`..`time_in_3`, time, required): Clock-in time for each additional entry.
- **Time Out - Additional Entry 1-3** (`time_out_1`..`time_out_3`, time, required): Clock-out time for each additional entry.
- **Minutes Late - Additional Entry 1-4** (`late_1`..`late_4`, number, required): Minutes late for each additional entry (0 if on time).
- **Overtime Hours - Additional Entry 1-4** (`overtime_1`..`overtime_4`, number, required): Overtime hours worked for each additional entry (0 if none).
- **Grooming Rating - Additional Entry 1-3** (`grooming_1`..`grooming_3`, number, required): Grooming/appearance rating for each additional entry.
- **Time In Date - Primary Entry** (`date_in`, date, required): The calendar date of the primary clock-in.
- **Time Out Date - Primary Entry** (`date_out`, date, required): The calendar date of the primary clock-out.
- **Time In/Out Date - Day 1..8** (`date_in_1`..`date_out_8`, date, required): The calendar dates of the clock-in and clock-out for each of the eight recorded days.

## Before publishing

- Confirm the late minutes, overtime hours, and grooming scale in this template match your organization's approved attendance and dress-code policy; adjust the rating scale in the options if your team uses something other than 1-20.
- Verify the form captures the pay period correctly and that the overtime field is the version used for pay computation — this record feeds payroll, so its values should reconcile.
- Treat this as an internal attendance record, not a certified legal timekeeping or payroll system; make sure your actual labor obligations (leaves, rest breaks, overtime compensation) are handled separately and per local labor rules.
- Test the submission path, confirmation message, notification recipient, Excel export, and any workflow handoff with non-production data before sharing the public URL.