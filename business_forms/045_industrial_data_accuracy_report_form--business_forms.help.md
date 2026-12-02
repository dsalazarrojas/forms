# Industrial Data Accuracy Report — Help Guide

## Purpose

This form documents suspected inaccuracies in production, sensor, or operational data before they affect downstream decisions. It is used by operators, quality analysts, or engineers who spot a mismatch between reported values and reality to flag the issue, rate its severity, and track correction. The report captures what is wrong, supporting evidence, and the status of corrective action so the team can restore data integrity.

## How To Complete This Form

1. Enter a short report title and select the discrepancy type and severity rating.
2. Describe the discrepancy in detail — include expected versus actual values, affected equipment or dataset, and the time window.
3. List evidence references, corrective actions, and update the action status. Enter your name and the report date before submitting.

## Field-by-Field Explanation

* **Report Title** (required): Working title for tracking, e.g. "Furnace 2 temperature offset — July 18."
* **Discrepancy Type** (required): Choose Measurement Error, Missing Records, Duplicate or Conflicting Entry, Calculation or Formula Error, System Sync Failure, or Other.
* **Severity Rating** (required): Critical for safety or compliance impact, Moderate when accuracy is affected but a workaround exists, Minor for low-impact issues.
* **Data Discrepancy Description** (required): Detailed account of the anomaly — what you expected, what the system shows, and when you noticed it.
* **Evidence Reference** (optional): Filenames, screenshot descriptions, log IDs, or links that support the report.
* **Corrective Action Taken** (optional): Steps taken or planned, such as recalCalibration, data re-import, or formula correction.
* **Corrective Action Status** (required): Open, In Progress, or Closed — Verified once the fix is confirmed.
* **Submitted By** (required): Name of the person filing the report.
* **Report Date** (required): Date the report was finalized.

## Before Publishing

Map the discrepancy types and severity levels to your actual escalation procedure — for example, define who is paged for Critical and what verification is required to move a ticket to Closed — Verified. This form is a reporting and tracking tool only; it does not itself validate data or guarantee compliance with ISO, audit, or regulatory standards, so pair it with your independent verification process. Remove or rename fields that do not fit your workflow, such as evidence references if you use an attached-files system. Restrict edit access so only quality or engineering leads can close verified actions.

## Tips

* Include raw numbers — "expected 4.2 bar, recorded 3.1 bar from 14:00–15:30" — rather than "values look off."
* Attach or reference before-and-after exports to make verification fast.
* Do not mark an action Closed until someone independent of the reporter has confirmed the corrected data.
