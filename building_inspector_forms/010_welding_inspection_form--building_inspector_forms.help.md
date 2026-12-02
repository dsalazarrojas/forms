# Welding Inspection Report Form - Help Guide
## Purpose
This form records the results of a weld inspection on a construction, fabrication, or maintenance job. It is used by welding inspectors and quality staff to document who performed the weld, where and when it was inspected, which process and joint were examined, how it was inspected, and whether it was accepted or needs repair. The report creates a traceable record for project files and follow-up.

## How To Complete This Form
Enter the inspection date, time, project name, and location, then identify the welder and the joint or weld ID. Select the welding process and the inspection method you used, choose the overall result, and check any defects observed. Add notes and photos referenced, then sign as the inspector; add a supervisor signature only if your procedure requires a second review.

## Field-by-Field Explanation
* **Inspection Date** (`inspection_date`, `date`, required): The calendar date the inspection was carried out.
* **Inspection Time** (`inspection_time`, `time`, required): The time the inspection started.
* **Project or Job Name** (`project_name`, `text`, required): The project or work order so the report can be filed correctly.
* **Inspection Location** (`location`, `text`, required): The site, shop, or structure where the weld is located.
* **Welder Name** (`welder_name`, `text`, required): The person who performed the weld being inspected.
* **Welder ID or Certification Number** (`welder_id_number`, `text`, optional): The qualification or ID number if your program tracks it.
* **Welding Process** (`welding_process`, `select_one`, required): Choose from SMAW, GMAW (MIG), FCAW, GTAW (TIG), SAW, or Other.
* **Joint or Weld ID** (`joint_identification`, `text`, required): The drawing, spool, or joint identifier for traceability.
* **Inspection Method** (`inspection_method`, `select_one`, required): The technique used, such as Visual, Magnetic Particle, Dye Penetrant, Ultrasonic, or Radiographic.
* **Inspection Result** (`inspection_result`, `select_one`, required): The disposition of the weld, including Re-Inspect After Repair when applicable.
* **Defects Observed** (`defects_observed`, `select_multiple`, optional): Check any defects found; leave as No Defects when none are present.
* **Inspection Notes** (`inspection_notes`, `text`, optional): Measurements, acceptance criteria referenced, photo numbers, or repair instructions.
* **Inspector Name** (`inspector_name`, `text`, required): The qualified individual who performed the inspection.
* **Inspector Signature** (`inspector_signature`, `text`, required): Type your full name to attest that the information is accurate to the best of your knowledge.
* **Supervisor Signature** (`supervisor_signature`, `text`, optional): Second signature when your quality procedure requires independent review.

## Before Publishing
This form is an internal inspection record and does not by itself certify code or regulatory compliance. Before publishing, align the process, method, and result options with the welding code or specification that governs the job, and make clear who is qualified to inspect and sign. Require that acceptance criteria, repair procedures, and re-inspection steps are taken from the approved project documents, and ensure reports are reviewed by the responsible engineer or quality authority before they are treated as formal acceptance. Retain reports and any referenced photos per your document retention policy.
