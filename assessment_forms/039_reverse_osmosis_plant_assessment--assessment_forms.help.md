# Reverse Osmosis Plant Assessment — Help Guide

## Purpose

This assessment records the current condition and performance of a reverse osmosis plant so operators, engineers, and facility managers can track operation, spot deterioration, and plan maintenance. It is used during routine rounds or after a fault to capture who assessed the plant, where and when, key readings such as temperature and pressure, visual findings, pending maintenance, risk level, and next steps.

## How To Complete This Form

Complete the form on site or from logged readings as close to the assessment time as possible. Enter the plant identifier exactly as it appears in your asset register, record readings with units, check only maintenance items that are actually due, and choose a risk level that matches your facility's escalation policy. Add corrective actions with an owner and date so the record can be closed on the next visit.

## Field-by-Field Explanation

* **Assessor Name** (`assessor_name`, `text`, required): Person completing this assessment.
* **Assessor Role** (`assessor_role`, `select_one`, required): Role that determines who can approve or escalate actions.
* **Assessment Date** (`assessment_date`, `date`, required): Date the plant was assessed.
* **Plant Identifier** (`plant_identifier`, `text`, required): Asset name or number from facility records.
* **Plant Location** (`plant_location`, `text`, required): Building or area for locating the plant quickly.
* **Plant Status** (`plant_status`, `select_one`, required): Current operating state from Operational to Decommissioned.
* **Feed Water Temperature (C)** (`feed_water_temperature`, `number`, optional): Temperature in degrees Celsius if measured.
* **Feed Pressure (bar)** (`feed_pressure`, `number`, optional): Pressure reading if available from gauges.
* **Permeate Flow Rate** (`permeate_flow_rate`, `text`, optional): Flow with unit, for example m3 per hour, if measured.
* **Observed Salt Rejection or Water Quality** (`salt_rejection_observed`, `text`, optional): Brief summary of recent quality readings or lab results.
* **Visual Inspection Findings** (`visual_inspection_findings`, `text`, optional): Leaks, scaling, fouling, noise, or other observations.
* **Maintenance Actions Due** (`maintenance_due`, `select_multiple`, optional): Check items due such as membrane cleaning, filter replacement, or calibration.
* **Overall Risk Level** (`risk_level`, `select_one`, required): Overall risk from Low to Critical based on findings.
* **Corrective Actions Recommended** (`corrective_actions`, `text`, optional): Actions, owner, and target date.
* **Next Assessment Date** (`next_assessment_date`, `date`, optional): Planned date for the next check.
* **Contact Email** (`contact_email`, `email`, optional): Email for follow-up questions.
* **Additional Notes** (`additional_notes`, `text`, optional): Other observations or references to attached logs or photos.

## Before publishing

This is an operational record, not a safety certification — do not present a completed form as proof that the plant meets drinking-water, environmental, or manufacturer standards, and confirm that risk-level wording matches your site's own procedure for escalation and shutdown. Verify that any reading the form requests (temperature, pressure, flow, water quality) is actually measured at your plant; remove or relabel items you do not monitor so operators are not forced to invent numbers. Store completed assessments where your maintenance and compliance records are kept, limit access to authorized staff, and have a qualified engineer review any High or Critical rating before the plant is returned to service.

## Tips

* Attach photos or log excerpts by referencing the file name in Additional Notes rather than pasting large blocks of data into text fields.
* Keep the maintenance checklist aligned with your preventive-maintenance plan so each option maps to a real work order type.
