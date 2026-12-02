# Rocket Launch Failure and Anomaly Report Form - Help Guide

## Purpose

This form captures a structured, factual report of rocket launch failures and flight anomalies for engineering and safety review. It is used by launch operators, range safety teams, and mission managers to document when and how an anomaly occurred, what systems were affected, and what immediate actions were taken. One report should be filed per launch attempt to support root-cause investigation.

## How To Complete This Form

File the report as soon as the vehicle is safed and personnel are accounted for, using observed facts rather than speculation. Enter the launch identity and timing, select the flight phase and failure category that best fits the first off-nominal event, then narrate the sequence, damage, and corrective actions in the free-text fields before signing with your name and role.

## Field-by-Field Explanation

- **Confidential Safety Report** (`introduction`, note): Reminder that the report is for internal safety learning — stick to verifiable facts, not blame or guesswork.
- **Report Date** (`report_date`, date, required): When you are submitting this report.
- **Launch Date** (`launch_date`, date, required): Date of the affected launch attempt.
- **Launch Time (Local)** (`launch_time`, time, required): Local lift-off attempt time. Include timezone in notes if the site spans zones.
- **Vehicle and Configuration** (`vehicle_name`, text, required): Vehicle name, block, and configuration. Example: "Electron Flight 42, Curie kick stage."
- **Launch Site and Pad** (`launch_site`, text): Pad and range. Example: "Cape Canaveral SLC-40."
- **Phase When Anomaly Occurred** (`failure_phase`, select_one, required): Where the first sign appeared — from pre-launch through recovery.
- **Primary Failure Category** (`failure_type`, select_one, required): Best-fit system category; use "Unknown Pending Investigation" only when truly undetermined.
- **Observed Cause and Sequence of Events** (`cause_description`, text, required): Chronological narrative with UTC times, telemetry callouts, and visible events. Separate observations from hypotheses.
- **Personnel or Crew Involvement** (`personnel_involved`, select_one, required): Safety-critical field indicating whether ground crew or flight crew were at risk.
- **Damage and Impact Summary** (`damage_description`, text): Vehicle, payload, pad, and environmental damage. If none, write "No damage beyond vehicle loss."
- **Immediate Corrective Actions Taken** (`corrective_actions`, text): Safing steps, flight holds, notifications to range, customers, and regulators.
- **Reported By** (`reported_by`, text, required): Your full name, title, and contact so investigators can follow up.

## Before publishing

Tailor vehicle, site, and phase options to your actual fleet and ranges — generic example vehicles delay reporting if teams have to free-type every time. This form supports internal anomaly tracking; it does not certify flightworthiness, replace formal mishap reporting to regulators (such as FAA, NASA, or your national authority), or guarantee future launch success. Add your handling caveats for proprietary and export-controlled data, link to your formal incident investigation procedure, and ensure submissions route to flight safety and quality with restricted access.

## Tips

- Encourage reporters to file a preliminary version within hours based on observations, then an update after data review — delayed reports lose detail.
- Require at least one narrative field (cause sequence) so category-only submissions can still be investigated.
