# IT System Backup Checklist Form - Help Guide

## Purpose
Use this checklist to record each backup job for an IT system and confirm it was stored, verified, and scheduled for retention. It is used by IT administrators and backup operators to ensure backups are performed on time, their outcome is documented, and the next run is not missed. The form captures the system covered, when the backup ran, where it is stored, what verifications were done, and who is accountable for the entry.

## How To Complete This Form
1. Enter the system name, backup date, next scheduled date, and the person responsible.
2. Select the backup type, status, scope, storage location, media, retention period, and the verification checks you actually performed.
3. Add the job ID or storage path, note any issues, and confirm the entry matches your backup software's records.

## Field-by-Field Explanation
* **System or Server Name** (`System or Server Name`, text, required): System, server, or dataset this backup covers.
* **Backup Date** (`Backup Date`, date, required): Date this backup was performed.
* **Backup Type** (`Backup Type`, select one, required): Full, Incremental, or Differential.
* **Backup Status** (`Backup Status`, select one, required): Outcome reported by the backup software — completed successfully, completed with warnings, or failed.
* **What Was Backed Up** (`What Was Backed Up`, select multiple, required): Data areas included in this backup.
* **Backup Storage Location** (`Backup Storage Location`, select one, required): Where the copy is kept — on-premises server, cloud, offsite vault, or hybrid.
* **Backup Media** (`Backup Media`, select one, required): Disk, tape, cloud object storage, or NAS.
* **Job ID or Storage Path** (`Job ID or Storage Path`, text, optional): Identifier for tracing the backup in your backup system.
* **Verification Checks Performed** (`Verification Checks Performed`, select multiple, required): Tick each verification completed — integrity check, test restore, log review, and retention labeling.
* **Next Scheduled Backup Date** (`Next Scheduled Backup Date`, date, required): When the next backup for this system is due.
* **Retention Period** (`Retention Period`, select one, required): Required retention window per your backup policy.
* **Person Responsible** (`Person Responsible`, text, required): Person who ran or verified the backup.
* **Contact Email** (`Contact Email`, email, optional): Email for follow-up about this entry.
* **Issues or Warnings Noted** (`Issues or Warnings Noted`, text, optional): Warnings, errors, or follow-up actions; write None if none.
* **Confirmation** (`Confirmation`, select one, required): Attestation that the entry matches system records.

## Before Publishing
This form is an internal operational record; it does not by itself prove recoverability or compliance with any data-protection or retention standard. Do not add claims that completing it guarantees HIPAA, GDPR, SOC 2, or ISO 27001 compliance — successful recovery must still be proven with test restores and monitored by your backup platform. Ensure backup copies and any credentials referenced are stored with appropriate encryption and access controls, restrict who can view completed checklists that identify system names and storage paths, and align the retention options with your written backup and retention policy before publishing. If a backup failed, ensure your escalation procedure is followed outside this form.
