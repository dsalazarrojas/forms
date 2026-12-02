# Fire Extinguisher Inspection Form - Help Guide

## Purpose
This form records routine visual inspections of fire extinguishers in a facility or building. It is for safety officers, facility staff, and building managers who check that extinguishers are in place, accessible, and in working condition. The form captures the extinguisher's name, location, tag number, last and next inspection dates, current status, and notes about any issues found.

## How To Complete This Form

To complete this form, follow the instructions below:

1. Enter the name or ID of the fire extinguisher being inspected.
2. Enter where the extinguisher is mounted and, if available, its tag number and model.
3. Enter the date of the last inspection and, if known, the date the next one is due.
4. Select the current status of the extinguisher.
5. Add notes about any problems you found, then enter your name as the person submitting the form.

## Field-by-Field Explanation

* **Fire Extinguisher Name** (`fire_extinguisher_name`, `text`, required: true): Enter the name or ID of the fire extinguisher being inspected.
* **Location** (`location`, `text`, required: true): Enter where the extinguisher is mounted in the building.
* **Tag Number** (`fire_extinguisher_tag`, `text`, required: false): Optional. Enter the inspection tag number on the extinguisher.
* **Model or Type** (`fire_extinguisher_model`, `text`, required: false): Optional. Enter the model or type (e.g., ABC dry chemical).
* **Last Inspection Date** (`last_inspection_date`, `date`, required: true): Enter the date of the last inspection.
* **Next Inspection Date** (`next_inspection_date`, `date`, required: false): Optional. Enter the date the next inspection is due.
* **Fire Extinguisher Status** (`fire_extinguisher_status`, `select_one`, required: true): Select the current condition of the extinguisher:
	+ Working
	+ Needs Recharge
	+ Damaged
	+ Missing
* **Notes** (`notes`, `note`, required: false): Optional. Note any issues found, such as a missing pin or low gauge pressure.
* **Submitted By** (`submitted_by`, `text`, required: true): Enter your name as the person completing this inspection.

## Tips

* Always review the form carefully before submitting it to ensure all fields are filled out accurately.
* Check the pressure gauge, safety pin, and tamper seal, and confirm the extinguisher is not blocked or obstructed.
* If you are unsure about a field, contact the assigned safety officer or a supervisor for guidance.
* Save a copy of the form for your records and flag any extinguisher marked **Needs Recharge**, **Damaged**, or **Missing** for immediate follow-up.

## Before Publishing

Before you publish this form, review the following:

* **Scope of the inspection**: This form documents routine visual inspections and is not a substitute for the annual maintenance and hydrostatic testing performed by qualified service technicians. Do not present a completed form as proof of regulatory compliance (for example, NFPA 10, OSHA, or local fire codes) unless your program actually meets those requirements.
* **Reporting issues**: An extinguisher marked **Needs Recharge**, **Damaged**, or **Missing** should be reported to your safety officer right away. Decide how these results are routed (email, log, or incident tracker) before going live, and confirm the response plan.
* **Consistent dates**: The **Last Inspection Date** should be recorded consistently so the next inspection is scheduled on time. If you track inspections in a separate system, keep this form in sync with it.
* **Inspector accountability**: The **Submitted By** field identifies who completed the inspection. Make sure this field is required so every entry can be traced back to a named person.
