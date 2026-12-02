# Equipment Maintenance Monitoring Log — Help Guide

## Purpose
The Equipment Maintenance Monitoring Log provides a consistent record of maintenance activity for machines, vehicles, and other assets so operations and facilities teams can track service history and plan ahead. It is used by technicians, supervisors, and asset managers who schedule or perform maintenance. The form captures what the equipment is, where it is, its current status, service dates and type, who did the work, cost, and observations.

## How to Complete This Form
1. Enter the equipment name or ID and its location.
2. Select the current maintenance status and enter the last service date and the next scheduled date.
3. Choose the maintenance type, name the technician or vendor, enter the cost if known, and add any observations or follow-up notes.

## Field-by-Field Explanation
- **Equipment Name or ID** (`equipment_name`, text, required): Which asset this entry covers (e.g., "HVAC Unit B-204" or "Forklift #7").
- **Equipment Location** (`equipment_location`, text, required): Where the equipment is located.
- **Maintenance Status** (`maintenance_status`, select_one, required): Operational — no issues, Needs Inspection, Under Maintenance, or Out of Service.
- **Last Maintenance Date** (`last_maintenance_date`, date, required): Date of the most recent service performed.
- **Next Scheduled Maintenance** (`next_maintenance_date`, date, optional): Planned next service date.
- **Type of Maintenance** (`maintenance_type`, select_one, optional): Preventive, Corrective, Inspection Only, or Calibration.
- **Performed or Assigned To** (`performed_by`, text, optional): Person, team, or vendor who did or will do the work.
- **Maintenance Cost** (`maintenance_cost`, number, optional): Amount spent; enter as a plain number without currency symbols.
- **Observations and Notes** (`notes`, text, optional): Issues found, parts replaced, or follow-up actions needed.

## Tips
- Log every service soon after it happens — delayed entries make it hard to spot overdue maintenance.
- Use consistent equipment names and IDs so entries for the same asset can be grouped and searched.
- If you mark something "Out of Service," add a note explaining why and when it can return to use.

## Before publishing
Replace example equipment names and location prompts with your organization's actual asset list or naming convention, and adjust the maintenance types and status options to match your workflow — delete any that do not apply. Decide who may view and edit maintenance costs and restrict that access; financial and operational data should not be broadly visible. Keep records for as long as your safety and asset-management policies require, and do not present this log as proof of regulatory compliance or certification — it is an operational tool that supports, but does not replace, formal inspection and compliance processes.
