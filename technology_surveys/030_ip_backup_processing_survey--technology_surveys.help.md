# IP Backup Processing Survey - Help Guide

## Purpose
This survey collects information about how your organization runs and protects its data backups, for internal improvement of backup and disaster recovery practices. IT administrators, system owners, and anyone responsible for data integrity fill it out on behalf of their team or department. The responses capture backup frequency, method, storage location, retention, security, testing, and disaster recovery planning so the team can see where processes are strong and where they need work.

## How To Complete This Form
1. Answer from your actual current setup, not your target or planned setup.
2. Complete every required question, marked with an asterisk (*).
3. On multi-select questions, choose every option that applies — for example, if some backups are automated and others are manual, select both.
4. If you are unsure about a detail, choose "Not Sure" rather than guessing.
5. Optional open-ended fields are there to capture context; use them if they add useful detail.

## Field-by-Field Explanation

* **What department or team do you belong to?** (`1`, text, optional): Names the team so survey results can be grouped. Leave blank if you prefer not to say.
* **How often do you or your team run backups?** (`2`, single-select, required): Choose the cadence that matches your current routine.
* **How are your backups run?** (`3`, multi-select, required): Select all that apply — automated, manual, or a hybrid of both.
* **Where are your backups stored?** (`4`, multi-select, required): Select every location where copies are kept, such as cloud storage, an on-premises server, or a local drive.
* **How long do you retain backed-up data?** (`5`, single-select, required): The longest period backup copies are kept before deletion or overwrite.
* **Do you have documented backup policies?** (`6`, single-select, required): Whether a formal policy exists that defines what is backed up, how often, and who is responsible.
* **How well are your backup procedures documented?** (`7`, single-select, required): Whether someone unfamiliar with the setup could follow the runbooks and restore steps.
* **How often do you test restoring from backups?** (`8`, single-select, required): A real restore test, not merely confirming a backup completed.
* **Do you keep audit logs of backup activity?** (`9`, single-select, required): Logs that record when backups ran and whether they succeeded or failed.
* **How would you rate the security of your backups?** (`10`, single-select, required): Consider encryption, access control, and protection from tampering.
* **What are your backups primarily for?** (`11`, multi-select, required): Select every reason backups are taken, such as data protection, disaster recovery, or regulatory compliance.
* **Does your organization have a disaster recovery plan?** (`12`, single-select, required): A documented plan for restoring systems after a major failure or outage.
* **Is the disaster recovery plan written down?** (`13`, single-select, optional): Answer only if you indicated you have a plan.
* **Has the disaster recovery plan been tested in the past 12 months?** (`14`, single-select, optional): Answer only if you have a plan.
* **What part of your backup process most needs improvement?** (`15`, text, optional): Examples include testing, documentation, storage capacity, or automation.

## Before publishing
Before you publish this survey, decide whether responses are anonymous or attributed to teams and say so in your invitation so people answer honestly. Survey results describe what participants report about their environment; they are not an audit, a compliance certification, or a guarantee that backups are recoverable, so do not present them as such in reports or marketing. Questions that mention regulatory compliance should not imply the organization meets any specific standard. If the survey will be shown to people outside the backup team, review the questions and the help text to make sure no internal system details or procedures are disclosed that you do not want shared.
