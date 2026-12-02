# Daily Worker Check-Out Form - Help Guide

## Purpose
This form records a worker's end-of-day check-out on a job site or in a facility. It is used by workers checking out and by supervisors who verify attendance and handover. It collects who is checking out, when, what was completed, what tools or equipment were returned, and any notes for the next shift.

## How To Complete This Form
1. Enter your name and today's role or assignment.
2. Select the check-out date and time.
3. List the main tasks completed and any tools or equipment returned.
4. Enter the supervisor's name, add any handover notes, and submit.

## Field-by-Field Explanation

* **Worker Name** (`worker_name`, text, required): Full name of the person checking out.
* **Role or Job Title** (`worker_role`, text, optional): Assignment for the day — for example, "Electrician" or "Warehouse associate."
* **Check-Out Date** (`check_out_date`, date, required): Date of this check-out.
* **Check-Out Time** (`check_out_time`, time, required): Time the worker is checking out.
* **Tasks Completed Today** (`tasks_completed`, text, required): Brief list of work completed during the shift.
* **Tools or Equipment Returned** (`tools_returned`, text, optional): Items returned at check-out, or None if none were checked out.
* **Supervisor Name** (`supervisor_name`, text, required): Supervisor verifying the check-out.
* **Additional Notes** (`notes`, text, optional): Handover or follow-up items for the next shift.

## Tips
* Complete the form before leaving the site so attendance records reflect the actual check-out time.
* Be specific in handover notes — "Left scaffolding materials on level 2 for finishing crew" is more useful than "ongoing."

## Before publishing
Set where completed check-outs are stored and who reviews them, and decide whether a supervisor signature or system login should verify each entry before publishing. Make clear how this form links to attendance or equipment-tracking records and how long records are retained. Do not present the form as a payroll or safety-compliance certification — it is an operational record that supports those processes but does not replace them.
