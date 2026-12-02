# Fleet Maintenance Requisition - Help Guide

## Purpose

Use this form to request scheduled or unscheduled maintenance for any company vehicle. Fleet managers, drivers, and supervisors use it to log what work is needed, when it should happen, and who should perform it. Each submission creates a trackable work request that feeds scheduling and cost records.

## How To Complete This Form

1. Enter the vehicle number or fleet ID and select the maintenance type.
2. Describe the issue or service needed in the work description field.
3. Choose the preferred service date and, if relevant, a time window.
4. Select the service provider (in-house mechanic, dealer, or external vendor) or leave blank for the fleet manager to assign.
5. Add urgency, mileage, or reference numbers in the additional notes field before submitting.

## Field-by-Field Explanation

* **Vehicle Number / Fleet ID** (`vehicle_number`, text, required): License plate or internal fleet identifier (e.g. FL-0421).
* **Maintenance Type** (`maintenance_type`, select_one, required): Category of work — oil change, tire replacement, brakes replacement, engine replacement, or other.
* **Work Description** (`description`, note, required): Detailed description of symptoms, service history, or scope of work requested.
* **Preferred Service Date** (`schedule_date`, date, required): Date you are requesting the work to be performed.
* **Preferred Service Time** (`schedule_time`, time, optional): Preferred time window for drop-off or on-site service.
* **Service Provider** (`service_provider`, select_one, optional): Who should do the work — mechanic, dealer, or external vendor.
* **Additional Notes** (`notes`, note, optional): Urgency, current mileage, warranty notes, or attachments referenced.

## Before Publishing

Confirm that the maintenance-type options match the services your shop or vendors actually offer, and add or remove options accordingly. If vehicles carry safety-critical loads or operate under regulatory inspection regimes, add a checkbox for safety clearance and a field for current odometer reading. This form is an internal work request — it does not replace a formal safety inspection or manufacturer warranty claim.

## Tips

* Include current mileage and any dashboard warning lights in the description to speed up triage.
* Submit one requisition per vehicle per issue so each job can be tracked and closed independently.
