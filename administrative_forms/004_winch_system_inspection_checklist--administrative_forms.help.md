# Winch System Safety Inspection Checklist - Help Guide

## Purpose

This checklist guides a competent person through a documented safety inspection of a winch system — cable, brake, and safety devices — to determine whether it is safe to operate. It is used by maintenance technicians, site supervisors, and safety officers to record findings and track corrective actions over time.

## How To Complete This Form

Inspect the winch where it is installed, following the manufacturer's manual and your site's lockout and testing procedures. Work through the checklist in order, test each function without exceeding safe loads, and record what you actually observed rather than what you expect. If any item fails, tag the equipment out of service and notify supervision immediately.

## Field-by-Field Explanation

- **Inspection Date** (`inspection_date`, date, required): Calendar date of this inspection.
- **Inspector Name** (`inspector_name`, text, required): Person accountable for the accuracy of this checklist.
- **Winch Equipment ID** (`equipment_id`, text, required): Unique identifier so records trace to the correct unit.
- **Wire Rope and Cable Condition** (`wire_rope_condition`, select_one, required): Visual and tactile check for kinking, fraying, corrosion, or bird-caging.
- **Brake and Clutch Function** (`brake_function`, select_one, required): Operational test of holding and release. Choose "Not tested" only if testing was unsafe and explain why.
- **Safety Devices Checked** (`safety_devices`, select_multiple, required): Confirm each guard and interlock that was verified present and functional.
- **Deficiencies or Issues Found** (`deficiencies_found`, text, optional): Factual description of any problem, location on the equipment, and severity.
- **Corrective Action Taken** (`corrective_action`, text, optional): Immediate action and follow-up work order or tag-out reference.
- **Overall Inspection Result** (`overall_result`, select_one, required): Final disposition. "Fail" means the winch must not be used until repaired and re-inspected.
- **Next Inspection Due Date** (`next_inspection_due`, date, optional): Per the maintenance schedule for this equipment class.

## Before Publishing

A winch failure can cause serious injury, so this checklist must match your actual equipment and procedures before use. Replace generic options with your manufacturer-specific inspection points, reference the applicable standard (such as ASME B30.7 or local equivalent), require the inspector's qualification level, and link the "Fail" outcome to your formal tag-out and work-order process. This form does not certify compliance on its own — retain completed inspections per your safety records policy and have a qualified person review the workflow.
