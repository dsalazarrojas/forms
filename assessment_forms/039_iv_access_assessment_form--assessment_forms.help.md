# IV Access Assessment Form - Help Guide

## Purpose

This form captures a bedside assessment of a patient's peripheral or midline IV access at a single point in time. It is used by nurses and clinical staff to document site location, insertion details, site and dressing condition, patency, pain, and actions taken. The record supports safe monitoring for complications and continuity across shift handoffs.

## How To Complete This Form

Complete the form at the bedside after inspecting the site and testing patency, following your unit's hand hygiene and documentation standards. Record identifiers, site location, and insertion date first, then observe the site and dressing, flush as permitted, and mark the findings that match what you see. Select at least one action taken before signing with your name and credentials.

## Field-by-Field Explanation

* **Patient Name** (`patient_name`, text, required): Full name matching the wristband and medical record.
* **Assessment Date** (`assessment_date`, date, required): Date of this bedside check.
* **Assessment Time** (`assessment_time`, time, optional): Time the site was inspected.
* **IV Site Location** (`site_location`, select_one, required): Choose the single anatomical site where the catheter currently sits; use Other and describe in notes if not listed.
* **Catheter Gauge and Type** (`catheter_gauge`, text, optional): Gauge and catheter type as labeled on the device, for example 20G peripheral.
* **Insertion Date** (`insertion_date`, date, optional): Date the current catheter was placed; leave blank if unknown and note that in assessor notes.
* **Indication for IV Access** (`indication`, text, optional): Reason access is needed today.
* **Site Condition** (`site_condition`, select_multiple, required): Check every observation that applies; include Clean/dry/intact only if no concerning signs are present.
* **Pain at Site (0-10)** (`pain_rating`, number, optional): Standard 0-10 score; enter N/A in the next field's notes if the patient cannot report pain.
* **Patency and Function** (`patency`, select_one, required): Single best description of flushing and blood return.
* **Dressing Condition** (`dressing_condition`, select_one, optional): Condition of the transparent dressing and securement device.
* **Action Taken** (`action_taken`, select_multiple, optional): Check all interventions performed during this check.
* **Assessor Notes** (`assessor_notes`, text, optional): Any additional context, patient teaching, or provider notification details.
* **Assessor Name and Credentials** (`assessor_name`, text, required): Name and credentials of the clinician accountable for this assessment.

## Before publishing

This form is a clinical documentation aid for bedside monitoring and does not replace clinical judgment, assessment of IV complications by a qualified provider, or your organization's vascular access policy. It does not establish diagnosis, prescribe treatment, or certify compliance with any infusion or infection-control standard; suspected phlebitis, infiltration, or infection must be escalated per protocol and documented in the medical record. Store completed forms as protected health information with access limited to the care team, and have your nursing education or quality team confirm that site-condition options and dwell-time rules match current evidence-based guidelines before routine use.
