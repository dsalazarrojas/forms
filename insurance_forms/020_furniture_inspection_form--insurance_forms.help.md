# Furniture Inspection Form - Help Guide

## Purpose

This form is used by insurance claims adjusters or loss assessors to record the condition of a piece of furniture during a claim inspection. The inspector fills it out to document the item, its condition, any damage found, and the owner's contact details. It captures the evidence needed to decide whether the item is repairable, replaced, or written off under a policy.

## How To Complete This Form

To complete this form, follow these steps:

1. Identify the furniture item with a clear description and any reference or serial number.
2. Record its current condition and describe any damage, wear, or defects in detail.
3. Enter the inspection date and your name as the inspector.
4. Add the owner's or policyholder's contact name, email, and phone.
5. Choose the inspection status - Passed, Needs Repair, or Write-off.
6. Add notes about supporting evidence such as photos taken or measurements before submitting.

## Field-by-Field Explanation

* **Furniture Item** (`furniture_item`, text, required): Name or description of the piece of furniture being inspected, such as "3-seat leather sofa."
* **Furniture Reference or Serial Number** (`furniture_id`, text, optional): Any reference number, model, or serial number used to identify the item.
* **Condition** (`condition`, text, required): Current condition of the furniture, such as good, fair, or poor.
* **Damage or Issues** (`damage`, text, required): Describe any damage, wear, or defects found during the inspection.
* **Inspection Date** (`inspection_date`, date, required): Date the inspection took place.
* **Inspected By** (`inspected_by`, text, required): Name of the inspector who performed the inspection.
* **Contact Name** (`contact_name`, text, required): Name of the furniture owner or policyholder to contact about this item.
* **Contact Email** (`contact_email`, email, optional): Email address of the furniture owner or policyholder.
* **Contact Phone** (`contact_phone`, text, optional): Phone number of the furniture owner or policyholder.
* **Inspection Status** (`inspection_status`, select_one, required): Overall outcome of the inspection - Passed, Needs Repair, or Write-off.
* **Inspection Notes** (`inspection_notes`, note, optional): Additional observations, such as photos taken, measurements, or recommended next steps.

## Before Publishing

This form documents evidence used in an insurance claim, so it should only be completed by an authorized inspector, and the recorded findings should be supported by photos or other evidence kept with the claim file. Do not use this form to imply that a "Write-off" status is a final coverage decision - settlement remains subject to policy terms and claim review. Keep owner contact details and inspection findings confidential, since they relate to an individual's personal data and an active claim.
