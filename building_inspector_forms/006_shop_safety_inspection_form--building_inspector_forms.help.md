# Shop Safety Inspection Form - Help Guide

## Purpose
This form documents a walkthrough safety inspection of a retail or workshop shop, noting hazards, fire protection, first aid, spill containment, and electrical safety. It is used by shop managers, safety officers, or building inspectors to record conditions on a specific date. The completed form supports corrective-action planning and follow-up verification.

## How To Complete This Form
Walk the shop and observe each area before selecting a status; do not guess at systems you cannot verify. Describe any hazards specifically and note the location. Count only stocked, accessible first aid kits and check extinguisher tags for dates. Record required corrective actions with an owner and target date, then sign.

## Field-by-Field Explanation
- **Inspector Name** (`inspector_name`, text, required): Person who performed the walkthrough.
- **Inspection Date** (`inspection_date`, date, required): Date the inspection was conducted.
- **Shop Name** (`shop_name`, text, required): Name of the business or facility inspected.
- **Shop Address or Location** (`shop_location`, text, required): Street address plus the specific zone or room inspected.
- **Areas Where Hazards Were Observed** (`hazard_areas_observed`, select_multiple, required): All zones where a hazard was noted. Select "No Hazards Observed" only if applicable.
- **Description of Hazards Found** (`hazard_description`, text, optional): Concrete description of each hazard or "None." Include location and nature.
- **Fire Extinguisher Status** (`fire_extinguisher_status`, select_one, required): Whether extinguishers are present, charged, and in date.
- **Fire Suppression System Status** (`fire_suppression_status`, select_one, required): Condition of sprinkler or suppression systems if present; use "Unable to Verify" if you cannot inspect.
- **Number of First Aid Kits Available** (`first_aid_kit_count`, number, required): Number of stocked, accessible kits counted.
- **First Aid Kit Location** (`first_aid_kit_location`, text, optional): Storage location(s) of kits.
- **Spill Containment Status** (`spill_containment_status`, select_one, required): Whether containment for liquids or chemicals is present and functional.
- **Electrical Safety Observations** (`electrical_safety`, select_one, required): Judgment on wiring, outlets, and equipment condition.
- **Corrective Actions Required** (`corrective_actions`, text, optional): Actions needed, with owner and target date, or "None."
- **Overall Risk Rating** (`overall_risk`, select_one, required): Overall judgment at the time of the visit.
- **Inspector Signature (Type Full Name)** (`inspector_signature`, text, required): Typed name attests the record is accurate to your knowledge. This is not a certified electronic signature.

## Before publishing
This form records observations; it is not a code-compliance inspection, safety certification, or guarantee that a shop is hazard-free. Publish who is qualified to inspect, how reports are stored and who can view them, and the process for verifying corrective actions. Ensure reports containing location or personnel details are stored with restricted access and a published retention period. If local fire or workplace-safety rules apply, add a note to consult the applicable code and a qualified professional rather than relying solely on this checklist.
