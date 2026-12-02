# HVAC Visit Report - Help Guide

## Purpose
This form documents an HVAC service visit to a home or business, capturing who performed the work, what system was serviced, and what repairs or maintenance were completed. It is used by technicians to leave a clear record for the customer. The report also flags follow-up work and provides a basis for warranty or billing review.

## How To Complete This Form
Enter the technician name, visit date, customer name, and service address. Select the service type and equipment serviced, then describe the work performed and any parts used. Choose the repair status at departure and note recommendations or next steps. Have the customer review the report and add both acknowledgment and technician signatures.

## Field-by-Field Explanation
- **Technician Name** (`technician_name`, text, required): Technician who was on site.
- **Visit Date** (`visit_date`, date, required): Date work was completed.
- **Customer Name** (`customer_name`, text, required): Customer or facility contact for the visit.
- **Service Address** (`service_address`, text, required): Address where the system is located.
- **Service Type** (`service_type`, select_one, required): Reason for the visit.
- **Equipment Type Serviced** (`equipment_type`, select_one, required): System or component worked on.
- **Work Performed** (`work_performed`, text, required): Specific tasks completed — diagnostics, cleaning, adjustments, or repairs.
- **Parts Used or Replaced** (`parts_used`, text, optional): List of parts or "None." Include model numbers if available.
- **Repair Status** (`repair_status`, select_one, required): Outcome at the end of the visit; select "Return Visit Required" if parts or labor are pending.
- **Recommendations and Next Steps** (`recommendations`, text, optional): Maintenance advice, replacement options, or scheduled follow-up date.
- **Customer Acknowledgment (Type Full Name)** (`customer_signature`, text, optional): Customer confirms they reviewed the report. This is not a payment agreement.
- **Technician Signature (Type Full Name)** (`technician_signature`, text, required): Technician attests the information is accurate.

## Before publishing
This report is a service record, not a safety certification, code-compliance inspection, or warranty. State how the report is stored, who can view it, and how long it is retained, and keep customer addresses and contact details with restricted access. Require licensed technicians for regulated work and note that electrical, gas, or refrigerant work must comply with local codes — do not imply compliance from the form alone. A typed name is an acknowledgment, not a legally binding electronic signature unless your system meets the applicable e-signature requirements.
