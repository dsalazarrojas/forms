# Employee Work Performance And Resource Usage Report - Help Guide

## Purpose
This report records one employee's performance and productivity during a set reporting period, together with the company resources they used. Operations managers and team leads submit it at the end of each weekly or monthly cycle to track worked hours, labor cost, and the hours and cost of resources such as equipment or software licenses. It collects the employee's ID and contact details, the reporting period dates, work hours and cost, and matching resource usage figures so results can be compared across employees, teams, and periods.

## How To Complete This Form
1. Enter the employee's ID, name (if needed), department, location, and contact details.
2. Set the start and end dates for the reporting period.
3. Record total work hours and the associated labor cost for those hours.
4. Answer Yes to "Resource Used?" if equipment, software, or facilities were used, then complete the resource ID, name, usage hours, and cost; answer No and leave the resource fields blank if the report covers work time only.
5. Summarize work performance and resource usage in your own words, then review all figures before submitting.

## Field-by-Field Explanation

* **Work Performance Summary** (`text`, optional): A short narrative of the employee's main outputs, goals met, and any performance issues during the period.
* **Resource Usage Summary** (`text`, optional): A short narrative of which resources were used and how actual usage compared to plan.
* **Employee ID** (`number`, required): The employee's unique HR or payroll ID so the report links to the right person.
* **Start Date** (`date`, required): First day of the reporting period.
* **End Date** (`date`, required): Last day of the reporting period.
* **Resource ID** (`number`, optional): The asset or license ID from your equipment or software register; leave blank if no resource was used.
* **Resource Used?** (`select_one`, required): Choose Yes if company resources were used this period, No if the report covers work time only.
* **Resource Name** (`text`, optional): Name or short description of the resource, for example "Forklift 3" or "Adobe Creative Cloud license".
* **Resource Usage Hours** (`number`, optional): Total hours the resource was used during the period.
* **Resource Cost** (`number`, optional): Total chargeable cost of the resource for the period, in your local currency.
* **Work Hours** (`number`, required): Total hours the employee worked during the reporting period.
* **Work Cost** (`number`, required): Total labor cost for the hours worked, including salary allocation.
* **Employee Name** (`text`, optional): The employee's full name, if it is not already known from the employee ID.
* **Department** (`text`, optional): The department or team the employee belongs to.
* **Location** (`text`, optional): The site, branch, or remote arrangement where the work was performed.
* **Notes** (`text`, optional): Context a reviewing manager should know, such as approved overtime or equipment downtime.
* **Email** (`email`, required): The employee's work email address.
* **Phone** (`text`, required): A contact phone number including country or area code.

## Before Publishing
This form collects personally identifiable employee data (ID, name, email, phone), so share submissions only with managers and HR staff who need them and follow your local employee-privacy rules before storing or forwarding them. Cost figures are recorded as reported: reconcile Work Cost against payroll and Resource Cost against finance or procurement records before using this report in budget decisions. If your teams do not track billable resources, state in your distribution that the resource section should be left blank rather than removing fields ad hoc, and adjust required fields to match your approval workflow (for example, requiring a supervisor's contact details) before sharing the form link.
