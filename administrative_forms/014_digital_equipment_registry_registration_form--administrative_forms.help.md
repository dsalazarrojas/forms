# Digital Equipment Registry Entry - Help Guide

## Purpose
This registry creates a single record for each piece of digital equipment so IT and administration can track where it is, who is responsible for it, and its current status. It is used when new devices are purchased, assigned, moved, or retired. The completed entry feeds the organization's asset inventory for audits and support planning.

## How To Complete This Form
Start with the department and the responsible person's name and email. Enter where the device is located, then describe the device itself — type, make, model, and serial number — and add a short description if helpful. Select its current status and confirm the registration date.

## Field-by-Field Explanation
* **Business or Department Name** (`business_name`, text, optional): Department or cost center that owns the device.
* **Responsible Contact Name** (`contact_name`, text, required): Person accountable for the device day-to-day.
* **Responsible Contact Email** (`contact_email`, email, required): Work email for maintenance or audit follow-up.
* **Equipment Location** (`location`, text, required): Building and room, e.g., "HQ — Floor 2, IT Closet."
* **Device Type** (`device_type`, select_one, required): Laptop, Desktop, Tablet, Smartphone, Printer/Scanner, Network Device, or Other.
* **Device Make** (`device_make`, text, required): Manufacturer name.
* **Device Model** (`device_model`, text, required): Exact model identifier.
* **Serial Number** (`device_serial`, text, required): Found on the device chassis or system settings; include asset tag if used.
* **Device Description** (`device_description`, text, optional): Purpose or notable features.
* **Current Status** (`device_status`, select_one, required): In Use, Available — In Storage, Under Maintenance, or Retired/Decommissioned.
* **Registration Date** (`registration_date`, date, required): Today's date or the date the status changed.

## Before Publishing
This registry is an administrative inventory and does not automatically enforce warranty, insurance, or disposal compliance. Customize the device types and status options to match your asset-management system, and restrict editing to authorized IT staff so serial numbers and locations remain reliable. Confirm with your data-protection lead how long device records are retained and where they are stored, especially if they include user-assigned devices.
