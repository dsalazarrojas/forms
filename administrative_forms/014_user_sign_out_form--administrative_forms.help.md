# Employee Sign Out Form - Help Guide

## Purpose

This form logs when an employee signs out during or at the end of the workday. It is completed by the departing employee to record who left, when, and why. Supervisors and HR use these entries to reconcile daily attendance, coordinate coverage, and keep an accurate record of who is on site.

## How To Complete This Form

1. Enter your name, employee ID, department, and the date and time you are signing out.
2. Select the reason for signing out and add details if you chose Other.
3. Enter the manager who was notified and submit the entry.

## Field-by-Field Explanation

* **Employee Name** (`employee_name`, text, required): Your full name as listed in HR records.
* **Employee ID** (`employee_id`, text, required): Your badge or employee number.
* **Department** (`department`, select_one, required): Your team or unit.
* **Sign Out Date** (`sign_out_date`, date, required): Day of this sign-out entry.
* **Sign Out Time** (`sign_out_time`, time, required): Time you are leaving.
* **Reason for Signing Out** (`reason`, select_one, required): End of Shift, Off Site Assignment, Personal Leave, Medical Appointment, or Other.
* **Reason Details** (`reason_details`, text, optional): Brief context for the reason selected.
* **Manager Name** (`manager_name`, text, optional): Manager who was informed or who approved the sign-out.

## Before publishing

Decide whether this form is an informal attendance log or the official time record and label it accordingly — if it feeds payroll, ensure wage-and-hour capture requirements are met by the real timekeeping system, not just this sign-out. Collect only the attendance data you need and keep employee IDs and departure times private under your HR privacy policy; do not publish individual sign-out lists. Make clear how staff should correct an entry or report a missed sign-out, and archive records according to your retention schedule.
