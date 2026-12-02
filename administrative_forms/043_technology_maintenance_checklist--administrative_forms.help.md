# Technology Maintenance Checklist - Help Guide

## Purpose
This checklist helps IT staff and facilities teams record and track maintenance for technology assets such as servers, laptops, and network equipment. It is used when maintenance is performed or scheduled to create a consistent log of what was done, when, and what is due next. The form supports routine upkeep and audit trails, not just one-off incidents.

## How To Complete This Form
1. Enter the asset name or ID and select its technology category.
2. Choose the maintenance type, status, and how often the task recurs.
3. Enter the last maintenance date, the next due date, the cost if known, and the technician or vendor.
4. Add any notes about issues, parts, or follow-up and submit the entry.

## Field-by-Field Explanation
* **Asset Name** (`asset_name`, text, required): The specific equipment or system name/ID, for example "Laptop-042" or "Mail Server."
* **Technology Category** (`technology_category`, select_one, required): The asset family — server, laptop/desktop, network equipment, printer/peripheral, software/system, or other.
* **Maintenance Type** (`maintenance_type`, select_one, required): Whether this was preventive, corrective, on-demand support, or other.
* **Maintenance Status** (`maintenance_status`, select_one, required): Current state of the task — complete, in progress, scheduled, not started, or deferred.
* **Maintenance Frequency** (`maintenance_frequency`, select_one, required): How often this task should recur.
* **Last Maintenance Date** (`last_maintenance_date`, date, optional): When the work was last completed.
* **Next Maintenance Due Date** (`next_maintenance_date`, date, optional): When the next session is scheduled.
* **Last Maintenance Cost** (`last_maintenance_cost`, number, optional): Cost of the last session, numbers only.
* **Technician or Vendor** (`technician_name`, text, optional): Who performed the work.
* **Notes** (`notes`, text, optional): Issues found, parts replaced, or next steps.

## Before Publishing
This checklist is an internal maintenance log — it does not certify regulatory compliance or warranty status. Customize the category list to match the assets you actually maintain and remove options you do not use. Keep cost and vendor data in a restricted system if it is sensitive. Use the scheduled and deferred statuses to drive follow-up, and have supervisors review overdue items regularly rather than relying on this form as an automated reminder system.

## Tips
* File one entry per asset per maintenance event so the log stays searchable and filterable.
* Use the notes field to flag recurring issues that may warrant replacement rather than another repair.
