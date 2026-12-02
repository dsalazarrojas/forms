# Industrial Equipment Inspection Form - Help Guide

## Purpose

This form documents a routine inspection of industrial equipment on a shop floor, warehouse, or work site. It is used by trained inspectors or maintenance staff to record what was inspected, when and where, who performed the check, the overall condition found, and any defects or corrective actions needed. The completed record supports maintenance planning and creates a traceable inspection history.

## How To Complete This Form

1. Enter the equipment ID, type, and location so the record can be matched to the correct asset.
2. Enter the inspection date, time, and your name as the inspector.
3. Select the overall condition and describe any defects or corrective actions required. Add your email and the next due date if follow-up or scheduling is needed.

## Field-by-Field Explanation

* **Equipment ID** (`equipment_id`, text, required): Asset tag or identifier for the equipment.
* **Equipment Type** (`equipment_type`, select_one, required): Category of equipment inspected.
* **Inspection Date** (`inspection_date`, date, required): When the inspection was performed.
* **Inspection Time** (`inspection_time`, time, optional): Time the inspection started.
* **Inspector Name** (`inspector_name`, text, required): Person who carried out the inspection.
* **Equipment Location** (`location`, text, required): Where the equipment is located.
* **Overall Condition** (`overall_condition`, select_one, required): Result of the inspection.
* **Defects or Issues Found** (`defects_found`, text, optional): Description of any problems observed.
* **Corrective Action Required** (`corrective_action`, text, optional): Steps needed before returning equipment to service.
* **Inspector Email** (`inspector_email`, email, optional): Contact for questions about this report.
* **Next Inspection Due** (`next_inspection_date`, date, optional): Scheduled date for the next check.

## Before Publishing

* This form records an inspector's observations — it does not by itself certify that equipment is safe, compliant, or fit for use. Do not present a "Pass" result as a regulatory certification; have qualified personnel make formal safety and compliance determinations through your actual inspection program.
* Customize the equipment-type and condition options to match the assets you actually inspect, and add your site's real location names so records are consistent.
* Route "Fail" and "Out of Service" results to maintenance and supervisors immediately and make clear that tagged-out equipment must not be returned to service until corrective action is verified.
* Restrict access to completed inspections to staff who need them and retain records per your workplace safety and equipment-management retention schedule.
