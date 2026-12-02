# Daily Operations Log For Crews - Help Guide

## Purpose

The Daily Operations Log For Crews records what a field or service crew accomplished during a shift. The crew lead uses it to log the date and time, the crew and site, the tasks completed, equipment and materials status, and any issues or safety incidents that came up. Supervisors and the next shift use the log to track operations and pick up where the crew left off.

## How To Complete This Form

1. Enter the date and time the log is being submitted.
2. Give the crew name, crew lead, and supervisor for the shift.
3. Name the work site, department, and shift type, and note the weather conditions.
4. Describe the tasks completed and any issues encountered.
5. Report whether there were any safety incidents, then add equipment status, materials used, hours worked, and handoff notes.
6. Submit the log when the shift ends or at the point your supervisor requires it.

## Field-by-Field Explanation

* **Date** (`log_date`, date, required): The date this operations log covers.
* **Time** (`log_time`, time, required): The time the log is being submitted.
* **Crew Name** (`crew_name`, text, required): Name of the crew completing this log.
* **Crew Lead** (`crew_lead`, text, required): Name of the crew lead or foreman for this shift.
* **Supervisor** (`supervisor_name`, text): Name of the supervisor for this shift, if one is assigned.
* **Work Site** (`work_site`, text, required): Name or address of the site where the work took place.
* **Department** (`department`, select_one, required): The department responsible for the work.
* **Shift Type** (`shift_type`, select_one, required): Which shift this log covers.
* **Weather Conditions** (`weather_conditions`, select_one, required): Weather at the work site during this shift. This matters for planning the next day's work.
* **Tasks Completed** (`tasks_completed`, text, required): Briefly describe the work completed during this shift.
* **Were There Any Safety Incidents?** (`safety_incidents`, select_one, required): Report whether an incident occurred. A serious incident should also be reported to your supervisor immediately, not only through this log.
* **Issues or Incidents** (`issues_encountered`, text): Equipment problems, delays, or other issues that occurred during the shift.
* **Equipment Status** (`equipment_status`, select_one): Overall status of the equipment used during this shift.
* **Materials Used** (`materials_used`, text): List materials consumed so they can be restocked.
* **Hours Worked** (`hours_worked`, number, required): Total hours the crew worked this shift.
* **Handoff Notes** (`handoff_notes`, text): Information the next shift or supervisor needs to know.

## Tips

* Fill out the log as soon as the shift ends, while the details are still fresh.
* Be specific in Tasks Completed and Handoff Notes so the next crew knows exactly where work stands.
* For any safety incident, follow your company's reporting procedure in addition to noting it in this log.

## Before Publishing

* Decide who submits this form. If crew leads submit it, confirm which fields are actually available to them and which are completed by the supervisor later.
* This form records safety incidents but does not replace your company's incident-reporting procedure or any regulatory reporting obligations. Do not present it as a substitute for those, and make sure serious incidents are handled through your established channels.
* Review the department, shift, and weather options so they match how your crews describe their work, and update them when your structure changes.
* If the log feeds payroll or hours tracking, confirm with your HR or operations team that the Hours Worked field is collected and used in the correct way.
