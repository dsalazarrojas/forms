# IT Operation Checklist - Help Guide

## Purpose

The IT Operation Checklist helps technicians record the operational status of a system or server during a routine check or a troubleshooting visit. It collects the machine's identity, its power, network and update state, current resource usage, and any follow-up work still needed. IT support teams use the completed form to track machine health over time, hand off issues to the next shift, and keep a written record of every check.

## How To Complete This Form

1. Enter your name and the date of the check at the top of the form.
2. Identify the machine by its hostname or IP address in the System or Server Name field.
3. Work through the status questions and select the option that matches what you observe on the machine.
4. For numeric fields, enter whole numbers - for example, 65 for a CPU usage of 65%.
5. Use Additional Notes to record anything unusual, including error messages or work still to be done.

## Field-by-Field Explanation

* **Your Name**: The name of the technician performing the check.
	+ Type: Text
	+ Required: True
* **Date of Check**: The date the check is being performed.
	+ Type: Date
	+ Required: True
* **System or Server Name**: The hostname or IP address of the machine being checked.
	+ Type: Text
	+ Required: True
* **System Status**: Select Operational if the system is running normally, Degraded if performance or features are impaired, or Down if it is unavailable.
	+ Type: Select One
	+ Required: True
* **Power State**: Confirms whether the machine is currently powered on. Select Unknown if you cannot confirm.
	+ Type: Select One
	+ Required: True
* **CPU Usage (%)**: The current CPU usage as a percentage between 0 and 100.
	+ Type: Number
	+ Required: True
* **RAM Usage (%)**: The current memory usage as a percentage between 0 and 100.
	+ Type: Number
	+ Required: True
* **Free Disk Space (GB)**: The amount of free space remaining on the system drive, in gigabytes.
	+ Type: Number
	+ Required: True
* **System Time**: The current system time, used to verify the clock is synchronized.
	+ Type: Time
	+ Required: False
* **Operating System**: The operating system installed on the machine.
	+ Type: Select One
	+ Required: True
* **Network Connectivity**: Select Connected if the machine can reach the network, Degraded if traffic is slow or partial, or Disconnected if it cannot connect.
	+ Type: Select One
	+ Required: True
* **Firewall Status**: Confirms whether the firewall is active on the machine.
	+ Type: Select One
	+ Required: True
* **Pending Updates**: Select all types of pending system updates. Choose None only if the system is fully up to date.
	+ Type: Select Multiple
	+ Required: True
* **Backup Status**: Select Up to Date if the latest backup completed successfully, Overdue if it is late, or No Backup Configured if none exists.
	+ Type: Select One
	+ Required: True
* **Rebooted in the Last 7 Days**: Select Yes if the machine has been rebooted within the last seven days, otherwise select No.
	+ Type: Select One
	+ Required: False
* **Additional Notes**: Space to record observations, error messages, or recommended follow-up actions for the next technician.
	+ Type: Text
	+ Required: False

## Before Publishing

- Do not enter passwords, API keys, or personal data in the Additional Notes field - completed checklists are often stored or shared with the wider support team.
- This form is an operational record, not a compliance or security audit. It does not certify that a system is healthy or compliant, and it should be used alongside monitoring tools and established change procedures.
- Keep the completed form attached to its support ticket or change record so that follow-up items flagged here can be traced and resolved.
- If this checklist is used in a regulated or audited environment, have the wording reviewed before publishing.
