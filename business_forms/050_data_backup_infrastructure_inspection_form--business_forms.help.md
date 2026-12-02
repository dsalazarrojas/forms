# Data Backup Infrastructure Inspection Form - Help Guide

## Purpose
This form is used by IT staff or an external auditor to inspect how an organization backs up its data. It records who runs the backups, how often they run, where copies are stored, what media and methods are used, and whether restores have actually been tested. The completed form gives management a snapshot of backup readiness and a punch list of gaps, such as missing secondary copies or untested restores. It is an inspection record, not a fix — remediation actions are tracked separately.

## How To Complete This Form

1. Name the team or vendor responsible for backups, then select every backup schedule currently in use.
2. Describe the primary copy: where it is stored, the method and media used, and the date of the last successful run.
3. Describe the secondary copy if one exists, including its location, method, and media.
4. Record restore-test frequency, add inspector notes about failures or risks, and give an overall readiness verdict.

## Field-by-Field Explanation

* **Team Responsible for Backups** (`it_department`, text, required): The team or vendor that operates your backups.
* **Backup Schedules in Use** (`backup_frequency`, select_multiple, required): All schedules currently running, from daily to yearly.
* **Retention Periods Applied** (`data_retention_policy`, select_multiple): How long backups are kept before deletion.
* **Primary Backup Location** (`backup_location`, select_one, required): Onsite, offsite, or both.
* **Primary Backup Method** (`backup_method`, select_one, required): Tape, disk, cloud, or other technology for the main copy.
* **Primary Backup Media** (`backup_media`, select_one): The medium holding the primary copy (hard disk, tape, SSD, cloud storage).
* **Date of Last Successful Backup** (`backup_schedule`, date): When the last error-free backup completed.
* **Usual Backup Start Time** (`backup_window`, time): The time of day backup jobs normally start.
* **Inspector Notes** (`backup_prophets`, note): Failed jobs, missing documentation, or risks observed during inspection.
* **Critical Systems Backup Cadence** (`backup_frequency_2`, select_one): How often the most critical system is backed up.
* **Secondary Copy Location** (`backup_location_2`, select_one): Where the second copy lives, or "No secondary copy".
* **Secondary Copy Method** (`backup_method_2`, select_one): Technology used for the second copy, if any.
* **Secondary Copy Media** (`backup_media_2`, select_one): Medium used for the second copy, if any.
* **Restore Test Cadence** (`backup_frequency_3`, select_multiple): How often restores are tested; include "Never tested" honestly.
* **Overall Backup Readiness** (`backup_frequency_4`, select_one): The inspector's verdict — fully operational, partially operational, failures noted, or unable to assess.

## Before publishing
- This checklist does not by itself demonstrate compliance with ISO 27001, SOC 2, HIPAA, or any other standard; do not publish it as proof of compliance. Map it to your auditor's control list before relying on results.
- Decide who may submit inspections — results reveal infrastructure details (locations, media, schedules) that are sensitive, so restrict access and retention of submitted forms.
- If your organization has defined RPO/RTO targets, add them to the form so readiness can be judged against them rather than left to interpretation.

## Tips
* Pull the "last successful backup" date from your backup software's job history, not memory.
* A backup that has never been restored is a hope, not a plan — schedule a test before your next inspection.
* Note any system with no backup at all in Inspector Notes; those are the findings that matter most.
