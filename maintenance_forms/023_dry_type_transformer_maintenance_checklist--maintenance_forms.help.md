# Dry Type Transformer Maintenance Checklist - Help Guide

## Purpose

This checklist is used by maintenance technicians to record the periodic inspection of a dry type transformer. The technician fills it out to log the transformer's identification, the date and frequency of the inspection, and the result of each visual and operational check. It provides a documented maintenance record for the transformer and flags any item that needs corrective action.

## How To Complete This Form

To complete this form, follow these steps:

1. Enter the transformer model, serial number, and location, taken from the unit's nameplate and installation records.
2. Enter the inspection date, and the scheduled frequency if the transformer is on a recurring program.
3. Work through each check - windings, enclosure, connections, cooling, and abnormal noise - and mark Passed or Failed.
4. Select the overall inspection result (Passed or Failed).
5. Enter your name, and your ID and organization if required.
6. In the maintenance notes, record any corrective action needed, parts required, or follow-up work.

## Field-by-Field Explanation

* **Transformer Model** (`transformer_model`, text, required): Model number of the transformer being inspected.
* **Serial Number** (`transformer_serial_number`, text, required): Serial number printed on the transformer nameplate.
* **Transformer Location** (`transformer_location`, text, required): Where the transformer is installed, such as building or bay number.
* **Transformer Age (Years)** (`transformer_age`, number, optional): Approximate age of the transformer in years.
* **Inspection Date** (`inspection_date`, date, required): Date the inspection was performed.
* **Inspection Frequency** (`inspection_frequency`, select_one, optional): How often this transformer is scheduled to be inspected - Monthly, Quarterly, Semi-Annually, or Annually.
* **Windings Visually Clean and Dry** (`winding_visual_condition`, select_one, required): Confirm there is no dust, moisture, or discoloration on the windings.
* **Enclosure and Guards Intact** (`enclosure_condition`, select_one, required): Confirm the enclosure, doors, and guards are secure and undamaged.
* **Terminals and Connections Tight** (`connections_condition`, select_one, required): Confirm terminals and bus connections show no signs of overheating or looseness.
* **Cooling System Working** (`cooling_condition`, select_one, required): Confirm fans and ventilation are clear and operating correctly - Passed, Failed, or Not Applicable.
* **No Abnormal Noise or Vibration** (`abnormal_noise`, select_one, required): Confirm there is no unusual humming, buzzing, or vibration from the unit.
* **Overall Inspection Result** (`overall_result`, select_one, required): Overall outcome of the inspection - Passed or Failed.
* **Inspector Name** (`inspector_name`, text, required): Name of the technician who performed the inspection.
* **Inspector ID** (`inspector_id`, text, optional): Employee or license ID of the inspector.
* **Organization** (`inspector_organization`, text, optional): Company or department the inspector works for.
* **Maintenance Notes** (`maintenance_notes`, note, optional): Details of any corrective action needed, parts required, or follow-up work.

## Before Publishing

This form records an electrical maintenance activity, so it should only be completed by technicians qualified to work on and inspect electrical equipment, and it must not be used as a substitute for procedures required by your facility's electrical safety program or applicable codes. The checks here are visual and operational only - do not claim that a "Passed" result certifies the transformer as electrically safe or compliant with standards such as IEEE or NETA. Add a place to record the equipment number or asset tag if your facility tracks transformers by asset ID, and retain completed checklists as part of the transformer's maintenance history.
