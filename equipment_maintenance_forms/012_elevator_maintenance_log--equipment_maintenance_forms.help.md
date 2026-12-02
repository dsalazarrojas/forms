# Elevator Maintenance Log - Help Guide

## Purpose
This log records each routine maintenance visit made to an elevator in your building, so there is a dated trail of who serviced which unit and what was done. Facility managers use it to confirm visits happened on schedule, and technicians use it to hand over context about issues to watch before the next visit. Each entry captures the building and specific elevator, the make and model if known, the service and next-due dates, a summary of the work performed, and the technician's name.

## How To Complete This Form
1. Enter the building or facility name.
2. Identify the exact elevator serviced (for example "Car 3, north stack").
3. Add the make and model if you have them from the manufacturer's plate.
4. Record the date of this service visit and the date the next one is due.
5. Summarize the work performed and any observations worth monitoring.
6. Sign off with your full name as the servicing technician.

## Field-by-Field Explanation
* **Facility or building name** (`facility_info`, text, required): Names the building so records stay organized across multi-site portfolios.
* **Elevator make** (`elevator_make`, text, optional): Manufacturer of the unit, helpful when ordering parts.
* **Elevator model** (`elevator_model`, text, optional): Model designation from the manufacturer's plate inside the car or machine room.
* **Elevator location within facility** (`elevator_location`, text, required): Identifies exactly which elevator was serviced when a building has several.
* **Date of this service visit** (`last_service_date`, date, required): The day the maintenance work was actually carried out.
* **Next service due** (`next_service_due`, date, required): The scheduled date for the next routine visit, so nothing slips through.
* **Work performed this visit** (`service_history`, text, optional): Summary of checks and repairs completed during this visit.
* **Notes and observations** (`notes`, text, optional): Conditions to monitor until the next visit, such as unusual noise or slow leveling.
* **Serviced by (name)** (`form_signature`, text, required): The technician confirming the record is accurate — this is what makes the entry accountable.

## Tips
* Fill the log in at the end of the visit, not days later from memory.
* Be specific in "Work performed" ("adjusted door rollers, tested emergency phone") rather than writing "routine check".
* If you spot anything safety-relevant that can't be fixed on the spot, record it here and escalate it through your supervisor immediately.
* Check the previous entry for this elevator before you start so known issues get re-inspected.

## Before publishing
* Decide whether your jurisdiction requires a state-licensed inspector's certificate for periodic elevator tests — this operational log does not substitute for those statutory inspections or their paperwork.
* Confirm the next-service interval you enter matches your maintenance contract, not just habit.
* Consider requiring photo attachments for any repair work, not just routine checks.
* If multiple vendors service the same elevators, agree where this log lives so every vendor writes to the same history.
