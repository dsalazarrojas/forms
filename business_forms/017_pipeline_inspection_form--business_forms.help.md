# Pipeline Inspection Form - Help Guide

## Purpose

This form records on-site inspections of pipeline segments. It is used by field inspectors, integrity engineers, or operations staff to document the pipeline's observable condition and any defects or follow-up actions. The form collects the asset identifier, location, inspection type and timing, condition rating, observations, and inspector details.

## How To Complete This Form

1. Enter the pipeline identifier, location, and any distinguishing details, then record the inspection date, time, and type.
2. Select the overall condition observed and describe any defects, corrosion, leaks, or exposures — or note None observed if nothing was found.
3. Record actions taken or recommended and the inspector name, then add any additional notes before submitting.

## Field-by-Field Explanation

* **Pipeline Inspection Record** (`intro_note`, `note`, optional): Guidance to record direct observations and note unverifiable conditions.
* **Pipeline Identifier** (`pipeline_identifier`, `text`, required): Name, segment ID, or asset number from the register.
* **Location** (`pipeline_location`, `text`, required): Site name, chainage, or GPS for the inspected segment.
* **Pipeline Details** (`pipeline_details`, `text`, optional): Diameter, material, product, or year to identify the segment.
* **Inspection Date** (`inspection_date`, `date`, required): Date of the on-site inspection.
* **Inspection Time** (`inspection_time`, `time`, optional): Start time on site.
* **Type of Inspection** (`inspection_type`, `select_one`, required): Routine walk, scheduled integrity check, post-incident follow-up, pre-commissioning, or other.
* **Condition Observed** (`condition_of_line`, `select_one`, required): Overall condition from Good to Critical based on observation.
* **Defects or Observations** (`issues_found`, `text`, optional): Defects or conditions noted. Write None observed if clear.
* **Action Taken or Recommended** (`action_taken`, `text`, optional): Immediate actions and recommended follow-up.
* **Inspector Name** (`assigned_inspector_name`, `text`, required): Person who carried out the inspection.
* **Additional Notes** (`notes`, `text`, optional): Weather, access constraints, or photo references.

## Before publishing

Align the inspection types and condition scale with your integrity-management plan, standard operating procedures, and applicable safety regulations — this form is a field record and does not by itself certify pipeline integrity or regulatory compliance. Require that any critical finding triggers your separate urgent-notification and work-control process rather than relying on form submission alone. Handle location and asset data as operationally sensitive, apply your data-protection notice, and retain records for the period required by your management system and local regulations.

## Tips

* Attach photographs or instrument readings through your designated evidence system and reference them in the notes rather than relying on text alone.
* Keep one submission per segment per visit so the date, condition, and inspector always refer to a single observation point.
