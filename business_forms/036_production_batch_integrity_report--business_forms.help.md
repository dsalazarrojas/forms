# Production Batch Integrity Report - Help Guide
## Purpose
This form documents the integrity of a specific production batch for internal quality control and handover. It is completed by the operator, quality technician, or shift lead responsible for the batch immediately after production or inspection. The form captures who is reporting, which batch and where it was produced, the quantity, the overall integrity result, any issues found, inspection detail, and corrective actions with ownership.

## How To Complete This Form
1. Enter your name, the batch number, production date, location, and line or machine if applicable.
2. Select the integrity status and any issues found, then describe inspection details, corrective actions, who performed the quality check, and any additional notes.

## Field-by-Field Explanation
* **Reporter Name** (`reporter_name`, text, required): The person submitting this report and accountable for its accuracy.
* **Batch Number** (`batch_number`, text, required): The batch or lot identifier exactly as it appears on the production record. Text is used because batch codes are often alphanumeric.
* **Production Date** (`production_date`, date, required): The date the batch was produced.
* **Production Location** (`production_location`, text, required): The plant, building, or production area.
* **Production Line or Machine** (`production_line`, text, optional): The specific line or equipment for traceability.
* **Batch Size** (`batch_size`, number, optional): The declared quantity for the batch.
* **Batch Integrity Status** (`integrity_status`, select_one, required): The overall disposition after inspection.
* **Issues Found** (`issues_found`, select_multiple, optional): All defect or deviation categories observed. Select "No issues found" only if no defects were identified.
* **Inspection Details** (`inspection_details`, text, optional): Sample size, test methods, instruments, and what was actually observed.
* **Corrective Actions Taken or Planned** (`corrective_actions`, text, optional): Containment, rework, holds, notifications, and the responsible owner with a due date if applicable.
* **Quality Check Performed By** (`quality_check_by`, text, optional): The person who performed the hands-on inspection if different from the reporter.
* **Additional Notes** (`additional_notes`, text, optional): Referenced documents, photos, or handover items for the next shift.

## Before publishing
This is an internal operational record — it does not certify regulatory compliance, product release, or fitness for sale. Decisions to release, hold, rework, or scrap a batch must follow your separate quality-review and approval workflow, not this form alone. Restrict access to batch and quality data to authorized production and quality staff, retain submissions per your document-retention policy, and tell staff where to escalate urgent quality or safety deviations outside this form. Do not use typed names in this form as legally binding electronic signatures unless your e-signature controls are configured separately.
