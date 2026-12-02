# Remote Boiler Monitoring Log Form - Help Guide

## Purpose
The Remote Boiler Monitoring Log Form records the results of remote monitoring checks on site boilers so maintenance staff can track status, readings, and follow-up actions over time. It is filled out by maintenance technicians or authorized operators after each remote check. The form collects the boiler's identity and status, relevant readings, maintenance scheduling details, and any action that needs to be taken.

## How To Complete This Form

1. Identify the site and the boiler using the Site Location and Boiler ID fields.
2. Record the boiler status and the date and time of this monitoring check.
3. Enter any pressure or temperature readings shown by the monitoring system.
4. Confirm the scheduled maintenance frequency and, if known, the last and next maintenance dates.
5. Note any follow-up action required and describe what you observed.
6. Review the entry and submit it to the maintenance log.

## Field-by-Field Explanation

* **Site Location** (`site_location`, `text`, required): Where the boiler is installed, such as "Plant 2 - Boiler Room".
* **Boiler ID or Asset Number** (`boiler_identifier`, `text`, required): The boiler's asset number, tag, or serial number.
* **Boiler Model** (`boiler_model`, `text`, optional): The manufacturer's model number, if known.
* **Boiler Status** (`monitoring_status`, `select_one`, required): The status observed during the check. Choose one:
	+ Active
	+ Standby
	+ In Maintenance
	+ Out of Service
* **Monitoring Date** (`monitoring_date`, `date`, required): The date of the monitoring check.
* **Monitoring Time** (`monitoring_time`, `time`, required): The time of the monitoring check.
* **Reported Pressure** (`reported_pressure`, `number`, optional): The pressure reading from the remote system, in the unit your system uses.
* **Reported Temperature** (`reported_temperature`, `number`, optional): The temperature reading from the remote system, in the unit your system uses.
* **Scheduled Maintenance Frequency** (`maintenance_frequency`, `select_one`, required): How often this boiler is due for scheduled maintenance. Choose one:
	+ Monthly
	+ Quarterly
	+ Semiannually
	+ Annually
	+ After Alarms or Events
* **Last Maintenance Date** (`last_maintenance_date`, `date`, optional): The date of the most recent completed maintenance.
* **Next Maintenance Due Date** (`next_maintenance_date`, `date`, optional): When the next maintenance is scheduled.
* **Maintenance Cost** (`maintenance_cost`, `number`, optional): The cost of the last maintenance activity, if known.
* **Technician Name** (`technician_name`, `text`, optional): Who is completing this log entry.
* **Follow-Up Action** (`action_required`, `select_one`, optional): What follow-up is required. Choose one:
	+ None
	+ Schedule Maintenance
	+ Request Inspection
	+ Take Boiler Offline
* **Observations and Notes** (`observations`, `text`, optional): Readings, alarms, anomalies, and any action already taken.

## Tips

* Always record the boiler ID and site together so entries can be traced to the correct unit.
* Enter readings in the same units your monitoring system reports; state the unit in the notes if it is not obvious.
* If a reading looks out of range, flag it by selecting "Request Inspection" or "Take Boiler Offline" rather than leaving it in notes only.

## Before publishing

- This log records information for maintenance tracking only; it does not substitute for certified boiler inspections or code-required safety checks. Do not present it as proof of regulatory compliance.
- Make the form available only to authorized maintenance staff, and follow your site's procedure for responding to alarms or out-of-range readings instead of relying on the form alone.
- Confirm the maintenance frequency options match your site's actual schedule before enabling the form.
- If entries are kept for compliance record-keeping, retain them for the period required by your local code or insurer.
