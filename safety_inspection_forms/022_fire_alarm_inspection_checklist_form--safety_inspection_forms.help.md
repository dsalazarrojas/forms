# Fire Alarm Inspection Checklist Form — Help Guide

## Purpose

Create a traceable fire-alarm inspection record for system identity, power, initiating devices, notification, monitoring, records, deficiencies, and disposition.

## What it collects

The template contains 17 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use only by qualified personnel as part of the inspection procedure required for the installed system and jurisdiction.

## Field guide

- **Inspector name** (`inspector_name`): Enter the qualified person who performed the inspection. Type: `text`; required.
- **Inspection date** (`inspection_date`): Choose the date testing was performed. Type: `date`; required.
- **Site name** (`site_name`): Enter the building, customer, or facility name. Type: `text`; required.
- **Site address** (`site_address`): Enter the complete location of the inspected system. Type: `text`; required.
- **System or panel ID** (`system_id`): Enter the panel designation, account number, or equipment reference. Type: `text`; required.
- **Control panel status** (`panel_status`): Check normal state, indicators, display, trouble history, and enclosure. Type: `select_one`; required. Choices: Pass, Deficiency, Not tested.
- **Primary power** (`primary_power`): Verify supply, disconnect labeling, and fault indication. Type: `select_one`; required. Choices: Pass, Deficiency, Not tested.
- **Secondary power and batteries** (`battery_power`): Check condition, date, connections, charger, and required test result. Type: `select_one`; required. Choices: Pass, Deficiency, Not tested.
- **Automatic initiating devices** (`initiating_devices`): Record the approved sample or test reference for smoke, heat, duct, or other devices. Type: `select_one`; required. Choices: Pass, Deficiency, Not applicable.
- **Manual stations** (`manual_stations`): Test accessibility, operation, reset, labeling, and resulting signal. Type: `select_one`; required. Choices: Pass, Deficiency, Not applicable.
- **Notification appliances** (`notification_appliances`): Check audible, visual, voice, synchronization, and circuit supervision as applicable. Type: `select_one`; required. Choices: Pass, Deficiency, Not applicable.
- **Supervising station signal** (`monitoring_signal`): Confirm alarm, supervisory, and trouble transmissions where monitored. Type: `select_one`; required. Choices: Pass, Deficiency, Not applicable.
- **Records and labels** (`records_updated`): Check inspection tags, device records, zone maps, and documentation updates. Type: `select_one`; required. Choices: Complete, Update needed, Not applicable.
- **Deficiencies** (`deficiencies`): List each failed item with device or location identifiers and priority. Type: `text`; optional.
- **Immediate corrective action** (`corrective_action`): Record repairs, impairment procedure, notifications, and work-order references. Type: `text`; optional.
- **Inspection result** (`overall_result`): Choose the documented system disposition. Type: `select_one`; required. Choices: Pass, Pass with deficiencies, Fail or impaired.
- **Follow-up due date** (`followup_date`): Set a date for unresolved deficiencies when applicable. Type: `date`; optional.

## Before publishing

- Align device sampling, test methods, and pass criteria with applicable codes and contracts.
- A failed life-safety condition requires immediate escalation outside this form.
- Retain inspection records, signatures, and corrective evidence for the required period.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
