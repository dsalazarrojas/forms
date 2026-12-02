# Work Day Sign In Form - Help Guide

## Purpose

This form records daily attendance when employees arrive for work. It is completed by each employee at the start of their shift to log who is present, when they arrived, and where they are working. Managers and HR use these entries to track attendance, reconcile hours, and follow up on late arrivals or absences.

## How To Complete This Form

1. Enter your name, employee ID, and the work date.
2. Record your sign-in time and select your department and work location.
3. Choose the shift type that applies today and add any notes about your arrival if needed, then submit.

## Field-by-Field Explanation

* **Employee Name** (`employee_name`, text, required): Your full name as listed in HR records.
* **Employee ID** (`employee_id`, text, required): Your badge or employee number.
* **Work Date** (`work_date`, date, required): The calendar day this sign-in covers.
* **Sign-In Time** (`in_time`, time, required): The time you started work or arrived on site.
* **Department** (`department`, select_one, required): The team or unit you belong to.
* **Work Location** (`work_location`, text, optional): Building, site, or remote location for this workday.
* **Shift Type** (`shift_type`, select_one, optional): Regular Day, Half Day, Overtime, or Remote.
* **Notes** (`notes`, text, optional): Reason for a late arrival or other assignment context.

## Before publishing

Decide whether this form is the official timekeeping record or an informal attendance log and label it accordingly — an informal sign-in does not replace payroll time clocks where wage-and-hour rules apply. Collect only the minimum attendance data you need and protect employee IDs and timestamps under your organization's privacy policy; do not publish individual attendance. Make clear who can view and correct entries and how errors or missed sign-ins should be reported. Keep the form accessible at the start of each shift and archive entries according to your retention schedule.
