# Straight Truck Pre-Trip Inspection Form — Help Guide

## Purpose

Create a consistent pre-trip record covering the driver, vehicle, safety systems, visible defects, cargo security, and fitness for service. It is filled out by the driver before dispatch so the fleet operator has a timestamped record of what was inspected, any defects reported, and the vehicle disposition decision.

## What it collects

The template contains 17 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use before dispatch as part of an employer's inspection procedure; it does not replace jurisdiction-specific inspection duties or training.

## Field guide

- **Driver name** (`driver_name`): Enter the driver completing the physical inspection. Type: `text`; required.
- **Inspection date** (`inspection_date`): Choose the dispatch date. Type: `date`; required.
- **Inspection time** (`inspection_time`): Record the local time before departure. Type: `time`; required.
- **Vehicle unit or plate** (`vehicle_id`): Enter the fleet unit number or license plate. Type: `text`; required.
- **Odometer reading** (`odometer`): Enter the reading shown at inspection. Type: `integer`; required.
- **Tires and wheels** (`tires_wheels`): Check inflation, damage, tread, fasteners, and visible leaks. Type: `select_one`; required. Choices: Pass, Defect found, Not applicable.
- **Lights and reflectors** (`lights_reflectors`): Check headlights, signals, brake lights, markers, and reflectors. Type: `select_one`; required. Choices: Pass, Defect found, Not applicable.
- **Brakes** (`brakes`): Check service and parking brake operation and visible components. Type: `select_one`; required. Choices: Pass, Defect found, Not applicable.
- **Mirrors and glass** (`mirrors_glass`): Check visibility, mounting, damage, and adjustment. Type: `select_one`; required. Choices: Pass, Defect found, Not applicable.
- **Fluid leaks** (`fluid_leaks`): Inspect beneath and around the vehicle for active leaks. Type: `select_one`; required. Choices: No leak observed, Leak observed, Unable to inspect.
- **Wipers and washers** (`wipers_washers`): Check operation and blade condition. Type: `select_one`; required. Choices: Pass, Defect found, Not applicable.
- **Horn** (`horn`): Confirm the warning device operates. Type: `select_one`; required. Choices: Pass, Defect found.
- **Emergency equipment** (`emergency_equipment`): Check required extinguisher, triangles, and other fleet equipment. Type: `select_one`; required. Choices: Present and serviceable, Missing or defective, Not applicable.
- **Cargo and body secure** (`cargo_secure`): Check load restraint, doors, liftgate, and body condition. Type: `select_one`; required. Choices: Pass, Defect found, No cargo.
- **Defect details** (`defect_details`): Describe each issue, its location, and any supporting work-order reference. Type: `text`; optional.
- **Vehicle disposition** (`fit_for_service`): Do not dispatch a vehicle that fails the applicable standard. Type: `select_one`; required. Choices: Fit for service, Fit after correction, Out of service.
- **Driver certification** (`driver_certification`): Confirm you completed the inspection and reported all known defects. Type: `select_one`; required. Choices: I certify.

## Before publishing

- Align every checkpoint with the vehicle class and local transport regulations.
- Define out-of-service defects and the escalation path outside this form.
- Keep signed records for the period required by your fleet policy and law.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
