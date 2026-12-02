# Mechanical Services Shift Report - Help Guide
## Purpose
This form documents what mechanical services were delivered during a single shift. It is completed by technicians or shift supervisors to record who worked, where, which equipment was serviced, and any issues that need follow-up. The report creates a handover record for the next crew and for maintenance planning.

## How To Complete This Form
1. Enter the Shift Date, Shift Type, and Shift Location for the period you are reporting.
2. Add your Technician Name and any other Team Members on Duty during the shift.
3. Select all Services Performed, list Equipment Serviced, and describe any Issues Encountered.
4. Indicate Safety Incidents and add Handover Notes so the next shift knows what remains open, then submit.

## Field-by-Field Explanation
* **Shift Date** (`shift_date`, `date`, required): The date the shift took place.
* **Shift Type** (`shift_type`, `select_one`, required): Day, Evening, Night, or Rotating shift.
* **Shift Location** (`shift_location`, `text`, required): Site or workshop where services were performed.
* **Technician Name** (`technician_name`, `text`, required): Person submitting the report.
* **Team Members on Duty** (`team_members`, `text`, optional): Other staff who worked this shift.
* **Services Performed** (`services_performed`, `select_multiple`, required): All categories of work done — maintenance, repair, inspection, installation, emergency, or cleaning.
* **Equipment Serviced** (`equipment_serviced`, `text`, optional): Asset names or IDs you worked on.
* **Issues Encountered** (`issues_encountered`, `text`, optional): Faults, parts used, or unresolved problems requiring follow-up.
* **Safety Incidents** (`safety_incidents`, `select_one`, required): Whether any incident or near miss occurred.
* **Handover Notes** (`handover_notes`, `text`, optional): Pending tasks, cautions, or instructions for the incoming shift.

## Before Publishing
Align Services Performed options with your actual work orders and ensure shift-type labels match your rostering system. This report is an operational log, not a certified safety or compliance inspection — do not present it as formal regulatory evidence. Require review of any reported safety incident through your official incident reporting channel, and set retention and access controls for shift data before publishing.
