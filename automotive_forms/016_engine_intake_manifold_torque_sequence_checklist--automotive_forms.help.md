# Engine Intake Manifold Torque Sequence Checklist - Help Guide

## Purpose
This checklist helps technicians verify that an engine intake manifold was installed with the correct torque values and bolt sequence. It is used by automotive technicians, shop supervisors, or quality-control inspectors during manifold service or engine assembly. The form records who did the work, on which vehicle and engine, the specification followed, and whether each step was completed correctly.

## How To Complete This Form
1. Enter the technician name, shop name, work date, vehicle identifier, and engine type.
2. Select the manifold type, enter the torque specification with units, and confirm calibration, sequence completion, and gasket condition.
3. Add any technician notes about deviations or follow-up, then type your full name as a quality-check confirmation.

## Field-by-Field Explanation
- **Technician Name** (`technician_name`, text, required): Technician who performed the torque procedure.
- **Shop Name** (`shop_name`, text, required): Workshop or dealership where the work was done.
- **Work Date** (`work_date`, date, required): Date the procedure was completed.
- **Vehicle Identifier** (`vehicle_identifier`, text, required): License plate, VIN, or stock number identifying the vehicle.
- **Engine Type** (`engine_type`, text, required): Engine designation, e.g., 2.0L I4.
- **Manifold Type** (`manifold_type`, select_one, required): Standard, tuned, custom, or performance aftermarket.
- **Torque Specification** (`torque_specification`, text, required): Specified value with units exactly as given by the service manual, e.g., 18 Nm.
- **Torque Wrench Calibrated?** (`torque_wrench_calibrated`, select_one, required): Whether the wrench was within calibration.
- **Torque Sequence Completed in Correct Order?** (`sequence_completed`, select_one, required): Whether every bolt was tightened in the manufacturer-specified order.
- **Gasket Condition** (`gasket_condition`, select_one, required): Status of the intake manifold gasket.
- **Technician Notes** (`technician_notes`, text, optional): Observations, deviations from spec, or follow-up required.
- **Quality Check Signature (Type Full Name)** (`quality_check_signature`, text, required): Typed name confirming the checklist is accurate.

## Tips
- Always verify the torque value and sequence against the current manufacturer service manual for this exact engine — do not rely on memory.
- Use a calibrated torque wrench and note the calibration status honestly; recalibrate before reuse if out of date.
- If the sequence was not completed correctly, mark rework required and do not sign off until corrected.

## Before publishing
This checklist is a workshop quality-control aid, not a certification of repair, safety, or regulatory compliance. Torque values and sequences vary by engine and manifold — ensure the published form references the correct service documentation and does not hard-code values that may not apply to every vehicle your shop services. Require that only qualified technicians perform and sign off on this work, and retain checklists only as long as your warranty and records policy requires. A typed name is an acknowledgment, not a legally binding electronic signature unless your system provides compliant e-signature controls.
