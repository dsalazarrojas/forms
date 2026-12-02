# Air Conditioner HVAC Installation Checklist — Help Guide

## Purpose

Document installation identity, safety checks, connections, drainage, controls, testing, evidence, and final status for an HVAC handoff. It is completed by the qualified technician who performed the work, so the customer and the installing company share a dated record of what was verified and whether any corrections are still outstanding before the unit is handed over.

## What it collects

The template contains 17 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use by qualified technicians after installation and before customer handoff, alongside manufacturer instructions and required code records.

## Field guide

- **Technician name** (`technician_name`): Enter the qualified person responsible for this checklist. Type: `text`; required.
- **Installation date** (`installation_date`): Choose the date work was completed. Type: `date`; required.
- **Customer and site** (`customer_site`): Enter the customer name and complete installation location. Type: `text`; required.
- **Equipment make** (`unit_make`): Enter the manufacturer shown on the nameplate. Type: `text`; required.
- **Model number** (`unit_model`): Copy the model number exactly from the nameplate. Type: `text`; required.
- **Serial number** (`serial_number`): Copy the serial number exactly for warranty records. Type: `text`; required.
- **System type** (`system_type`): Choose the closest installed configuration. Type: `select_one`; required. Choices: Split system, Mini-split, Packaged unit, Heat pump, Other.
- **Permit and design confirmed** (`permit_confirmed`): Verify required permits, equipment sizing, and approved design. Type: `select_one`; required. Choices: Confirmed, Not required, Issue found.
- **Electrical supply and isolation** (`power_safety`): Check disconnect, overcurrent protection, grounding, voltage, and safe access. Type: `select_one`; required. Choices: Pass, Correction needed.
- **Mounting and clearances** (`mounting_clearance`): Check level, support, vibration control, service access, and required clearances. Type: `select_one`; required. Choices: Pass, Correction needed.
- **Refrigerant circuit** (`refrigerant_connections`): Check approved piping, insulation, evacuation, leak test, and charge procedure. Type: `select_one`; required. Choices: Pass, Correction needed, Not applicable.
- **Condensate drainage** (`drainage`): Check slope, trap, termination, overflow protection, and leak-free operation. Type: `select_one`; required. Choices: Pass, Correction needed, Not applicable.
- **Thermostat and controls** (`controls`): Verify wiring, placement, programming, communication, and operating modes. Type: `select_one`; required. Choices: Pass, Correction needed.
- **Startup and airflow test** (`performance_test`): Record measured temperatures, pressures, current, airflow, or the approved test reference. Type: `text`; required.
- **Installation photo** (`installation_photo`): Capture installed equipment and required labels without exposing unnecessary personal details. Type: `image`; optional.
- **Issues and corrective actions** (`issues_actions`): Describe any failed check, correction made, and outstanding work. Type: `text`; optional.
- **Installation status** (`final_status`): Choose the status at customer handoff. Type: `select_one`; required. Choices: Complete and operating, Complete with follow-up, Not ready for service.

## Before publishing

- Adapt checkpoints to the equipment type, manufacturer instructions, permits, and local code.
- Define acceptable test ranges in technician procedures rather than vague pass criteria.
- Store serial numbers and photos according to warranty and customer privacy policies.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
