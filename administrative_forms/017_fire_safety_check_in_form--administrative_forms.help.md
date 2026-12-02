# Fire Safety Drill Check-In - Help Guide

## Purpose
This form records attendance and observations during a fire drill, real evacuation, or safety training session. It is used by safety officers, floor wardens, and building managers to confirm that employees and visitors were accounted for at the assembly point and to note equipment checks. The result supports after-action reviews and compliance documentation.

## How To Complete This Form
Enter the date, time, location, and what type of activity occurred, then record the organizer. List employees and visitors accounted for and anyone missing. Check which fire equipment you inspected, choose the overall drill status, describe any issues observed, and note required follow-up actions and an emergency contact number.

## Field-by-Field Explanation
* **Drill or Check-In Date** (`check_in_date`, date, required): Day the drill or check occurred.
* **Check-In Time** (`check_in_time`, time, required): When headcount was completed at the assembly point.
* **Building and Location** (`location`, text, required): Building name, floor, and assembly point.
* **Type of Fire Safety Activity** (`drill_type`, select_one, required): Scheduled Drill, Unannounced Drill, Real Activation, or Training Session.
* **Organizer Name** (`organizer_name`, text, required): Safety officer or warden who ran the drill.
* **Employees Accounted For** (`employees_accounted`, text, required): Names or headcount; be specific.
* **Visitors Accounted For** (`visitors_accounted`, text, optional): Visitor names or "None."
* **Missing or Unaccounted Persons** (`missing_persons`, text, optional): Anyone not found and last known location.
* **Fire Equipment Checked** (`fire_equipment_checked`, select_multiple, optional): Fire Extinguishers, Smoke Detectors, Emergency Exits Clear, Assembly Point Signage, Alarm System.
* **Overall Drill Status** (`drill_status`, select_one, required): Completed Successfully, Completed with Issues, or Incomplete — Follow-Up Required.
* **Issues or Observations** (`issues_noted`, text, optional): Blocked exits, faulty alarms, or slow evacuation.
* **Follow-Up Action Required** (`follow_up_action`, text, optional): Owner and deadline for fixes (e.g., "Facilities — clear Exit B by 5/12").
* **Emergency Contact Number** (`contact_number`, text, optional): Reach number for the organizer on duty.

## Before Publishing
This form documents attendance and observations but does not certify fire-code compliance or replace inspection by a licensed fire-protection professional. Customize the equipment checklist and drill types to match your building's evacuation plan and local fire regulations, and ensure personal data (attendance lists) is stored with restricted access. Require review by your safety manager before marking any drill as successfully completed.
