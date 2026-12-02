# Winch System Inspection Checklist - Help Guide

## Purpose

This checklist records the condition and operational status of a winch system during a scheduled inspection. It is used by qualified inspectors, maintenance leads, and site supervisors to document asset identity, inspection findings, deficiencies, and the next due date. It provides a maintenance history — not a certification of compliance.

## How To Complete This Form

Identify the winch by location, model, and serial number, then record the inspection date, your name, and the winch type. Assess overall condition and status, check all inspection items you examined, note safety equipment verified, and describe any deficiencies and corrective actions. Set the next inspection date according to your site's interval and add any photos or notes by reference.

## Field-by-Field Explanation

* **System Location** (`system_location`, text, required): Building, area, or asset location of the winch.
* **System Model** (`system_model`, text, optional): Manufacturer model for asset tracking.
* **Serial Number** (`serial_number`, text, optional): Serial or asset tag to uniquely identify the unit.
* **Winch Type** (`winch_type`, select_one, required): Electric, Hydraulic, Manual, or Other.
* **Inspection Date** (`inspection_date`, date, required): Date the inspection was performed.
* **Inspector Name** (`inspector_name`, text, required): Person who carried out the inspection.
* **Overall System Condition** (`system_condition`, select_one, required): Good, Fair, or Poor with operational guidance.
* **System Status** (`system_status`, select_one, required): Active, Inactive, or Under maintenance.
* **Inspection Items Checked** (`inspection_items`, select_multiple, required): Cable/rope, hook/hardware, brake/clutch, controls/e-stop, guards/labels, lubrication/corrosion.
* **Safety Equipment Verified** (`safety_equipment`, select_multiple, optional): PPE, barriers, slings/shackles, first-aid/communication.
* **Deficiencies Found** (`deficiencies_found`, text, required): Describe defects or write None if clear.
* **Corrective Action Taken or Required** (`corrective_action`, text, optional): Immediate fixes or required follow-up before next use.
* **Next Inspection Date** (`next_inspection_date`, date, optional): Next scheduled inspection.
* **Inspection Frequency** (`inspection_frequency`, select_one, optional): Daily, Weekly, Monthly, or Quarterly per your program.
* **Additional Notes** (`additional_notes`, text, optional): Other observations or photo references.

## Before Publishing

This form is an internal maintenance record and does not certify compliance with any safety standard, regulation, or manufacturer requirement. Inspections must be performed by personnel qualified for winch systems and in accordance with the equipment manual, site procedures, and applicable regulations — add your specific standard references and lockout/tagout requirements to work instructions, not to form options. A Poor condition or unresolved deficiency means the winch must be tagged out until repaired; make that workflow explicit. Retain completed checklists for your audit trail and restrict editing after submission so the history cannot be altered unnoticed.
