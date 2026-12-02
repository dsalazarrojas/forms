# Parking Lot Condition Inspection Form - Help Guide

## Purpose
This form is used by property managers and facilities staff to document the routine condition walk of a parking lot. The inspector records pavement state, striping and signage visibility, lighting, drainage, accessibility features, and cleanliness, then flags hazards and any immediate actions needed. Completed forms build a history per lot, which supports repair budgeting and shows due diligence if a slip-and-fall or vehicle-damage claim arises. One form is filled per lot per visit.

## How To Complete This Form

1. Identify yourself, the property and lot, and the inspection date; note the weather since it affects what you can see.
2. Walk the lot and rate pavement, striping, lighting, drainage, accessibility, gates/equipment, and cleanliness as you go.
3. Record hazards and immediate actions in the notes fields, decide whether a follow-up work order is needed, and give an overall pass/fail result.

## Field-by-Field Explanation

* **Facility and Lot Name** (`general_information`, text, required): Which property and lot was inspected.
* **Inspector Name** (`inspector_name`, text, required): Who performed the walk.
* **Inspection Date** (`inspection_date`, date, required): Date of the visit.
* **Weather During Inspection** (`weather_conditions`, select_one): Clear, rain, snow, icy, or other — context for surface ratings.
* **Pavement Surface Condition** (`parking_lot_condition`, select_one, required): Overall asphalt/concrete state from excellent to poor.
* **Potholes and Cracks Noted** (`potholes_and_cracks`, note): Locations and sizes of potholes, cracking, or trip edges.
* **Striping and Signage Visibility** (`striping_signage`, select_one, required): Whether stall lines, arrows, and signs are visible, faded, or missing.
* **Lighting Condition** (`lighting_condition`, select_one, required): All pole lights working, some outages, or most out.
* **Drainage Condition** (`drainage_condition`, select_one): Drains properly, ponding water, or blocked drains.
* **Accessibility Features Present** (`accessibility_features`, select_multiple, required): Marked accessible spaces, clear aisles, curb ramps, accessible route — or none observed.
* **Gates and Entry Equipment** (`parking_lot_equipment`, text): Condition of gates, arms, ticket machines, card readers.
* **Equipment Malfunctions Noted** (`equipment_issues`, note): Anything broken or intermittent.
* **Cleanliness Rating** (`parking_lot_cleanliness`, select_one, required): From clean to heavily soiled.
* **Trash Receptacles** (`trash_receptacles`, select_one): Adequate, insufficient, or none provided.
* **Safety Hazards Observed** (`hazards_noted`, note): Immediate risks such as exposed rebar, glass, or sinkholes.
* **Immediate Actions Required** (`immediate_actions`, note): What must happen before the lot is safe, e.g. cone off a row.
* **Follow-Up Work Order Needed?** (`follow_up_needed`, select_one, required): Whether repairs should be ticketed.
* **Overall Inspection Result** (`overall_rating`, select_one, required): Pass, pass with observations, or fail.
* **Photo Links** (`photos_links`, text): Links to photos documenting damage or issues.
* **Additional Comments** (`comments`, text): Anything else from the walk-through.

## Before publishing
- This checklist documents observed condition; it is not a professional engineering assessment and does not certify compliance with ADA, local building codes, or fire code. Keep code-compliance inspections with qualified inspectors.
- If your insurer or risk manager requires specific inspection frequency or evidence (photos, timestamps), confirm this form captures everything they ask for before relying on it in a claim.
- Decide where completed forms and photos are stored and who can access them — they become part of the property's liability record.

## Tips
* Walk the lot in the same pattern every time (perimeter first, then rows) so nothing gets skipped between visits.
* Photograph every hazard before coning it off — before/after photos speed up repair approval.
* Re-inspect after major weather events even if it is not on the regular schedule.
