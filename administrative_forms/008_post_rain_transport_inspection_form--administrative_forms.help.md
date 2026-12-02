# Post-Rain Vehicle Safety Inspection - Help Guide

## Purpose
This inspection records the condition of transport vehicles after exposure to rain to confirm they are safe to return to service. It is used by fleet supervisors, drivers, and safety inspectors to document water-related checks before a vehicle is dispatched. The form captures the vehicle identity, checkpoints inspected, and a clear pass/fail decision for the maintenance log.

## How To Complete This Form
Start with your name, the date and time, and the vehicle's license plate and description. Enter the odometer and how long the vehicle was exposed, then check every safety checkpoint you actually inspected. Record the overall condition and final result, add contact details for follow-up, and note any defects in the comments.

## Field-by-Field Explanation
* **Inspector Name** (`inspector_name`, text, required): Person performing the inspection.
* **Inspection Date** (`inspection_date`, date, required): Day you inspected the vehicle.
* **Inspection Time** (`inspection_time`, time, optional): When the inspection started.
* **Vehicle Number / License Plate** (`vehicle_identifier`, text, required): Fleet number or plate as shown on the vehicle.
* **Vehicle Make and Model** (`vehicle_details`, text, optional): Helpful for fleets with similar plates.
* **Assigned Driver** (`driver_name`, text, optional): Driver who will operate the vehicle next.
* **Odometer Reading (km)** (`odometer_reading`, number, required): Numeric reading without commas.
* **Rain Exposure Duration** (`rain_exposure`, select_one, optional): Light/Brief through Continuous Heavy Rain.
* **Post-Rain Safety Checkpoints** (`safety_checkpoints`, select_multiple, required): Brakes, tires, lights, wipers, undercarriage, engine bay, and cargo seals — check each item you examined.
* **Overall Vehicle Condition** (`vehicle_condition`, select_one, required): Roadworthy, Minor Issues, or Major Issues — Do Not Operate.
* **Inspection Result** (`inspection_result`, select_one, required): Pass — Cleared, Conditional Pass, or Fail — Grounded.
* **Inspector Email** (`inspector_email`, email, optional): For the maintenance team to reach you.
* **Inspector Phone** (`inspector_phone`, text, optional): Mobile contact.
* **Additional Comments or Defects Noted** (`additional_comments`, text, optional): Free text for defects, water ingress locations, or photos referenced.

## Before Publishing
This checklist supports operational safety but does not replace a certified mechanical inspection or manufacturer service requirements. Tailor the checkpoint list to your vehicle types and local regulations (e.g., heavy-vehicle inspection rules), and require that any "Fail — Grounded" result routes directly to maintenance before dispatch. Store completed forms with the vehicle's service history and ensure only authorized fleet managers can mark a vehicle cleared for service.
