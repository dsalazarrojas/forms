# Fleet Vehicle Maintenance Checklist - Help Guide

## Purpose
This checklist gives fleet managers and technicians a consistent way to log routine maintenance performed on a company vehicle. Each entry records which vehicle was serviced, the tasks completed, when the work finished, and whether the vehicle went back on the road. Over time the entries become a per-vehicle service history you can use to schedule the next service and justify repair costs.

## How To Complete This Form
1. Identify the vehicle by entering its make, model, and model year.
2. Select every maintenance task that was actually completed during this service.
3. Add any work details worth keeping - parts used, issues spotted, or extra work done beyond the standard task list.
4. Enter the date the work was performed and, optionally, the completion time.
5. Note any special tools or diagnostic equipment used.
6. Finish by selecting the vehicle's status after this round of maintenance.

## Field-by-Field Explanation

* **Vehicle Make and Model** (`vehicle_make`, text, required) - The make and model of the vehicle being serviced, for example "Ford Transit 350".
* **Vehicle Year** (`vehicle_year`, number, required) - The four-digit model year of the vehicle.
* **Maintenance Tasks Performed** (`maintenance_tasks`, select_multiple, required) - Every task completed during this service, from oil changes to belt inspections; choose "Other (describe below)" for anything not listed and explain it in Work Details.
* **Work Details** (`maintenance_tasks_description`, text, optional) - Notes about parts used, problems found, or additional work beyond the selected tasks.
* **Maintenance Date** (`maintenance_date`, date, required) - The date the maintenance was performed.
* **Completion Time** (`maintenance_time`, time, optional) - Roughly when the work finished, if you track hours in the shop.
* **Tools or Equipment Used** (`assigned_tool`, text, optional) - Special tools or diagnostic equipment used on this job, if worth recording.
* **Vehicle Status After Maintenance** (`vehicle_maintenance_status`, select_one, required) - Whether the vehicle returned to service, is awaiting further work, or is out of service.

## Tips
* Fill in one checklist per service visit - bundling several vehicles into one entry makes the history useless later.
* If you select "Other (describe below)", always describe it in Work Details so nothing is lost.
* Use the same task names every time so service histories stay comparable across vehicles.

## Before publishing
* Edit the Maintenance Tasks list to match your fleet's actual service intervals and the manufacturer's recommended schedule for your vehicle classes.
* Decide where completed checklists are stored and how long you keep them - service records are often needed for warranty claims, resale, and safety audits.
* This checklist records what work was done; it does not certify a vehicle as roadworthy. Statutory inspections and any required certifications must still be carried out under your local regulations.
* Brief technicians on the three status options before rollout so "Awaiting further work" versus "Out of service" is used consistently.
