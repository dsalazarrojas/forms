# Data Backup and Recovery Strategy Checklist - Help Guide
## Purpose
This checklist helps IT staff and operations managers assess and document their organization's data backup and recovery setup — from storage capacity and server hardware to backup frequency, recovery objectives, and failover readiness. It collects current-state facts so that gaps are identified and turned into concrete improvement recommendations. Use it before an upgrade, after an incident, or as part of a regular review cycle.

## How To Complete This Form
1. Complete the organization information first so results can be attributed correctly.
2. Enter current-state numbers (storage, utilization, growth, servers, server age) as best you know them; estimates are acceptable where exact figures are unknown.
3. Answer each question based on what is actually in place today, not what is planned.
4. Add specific, actionable improvements to "Recommendations for Improvement" at the end.

## Field-by-Field Explanation

* **Organization Name**: Enter your organization's name as it should appear on the report.
* **Department or Division**: Enter the department or division this assessment covers.
* **Assessment Date**: Enter the date this assessment is completed.
* **Assessor Name**: Enter your name as the person completing the form.
* **Assessor Email**: Enter your email so results can be returned to you.
* **Current Storage Capacity (TB)**: Enter total storage available in terabytes.
* **Current Storage Utilization (%)**: Enter the percentage of storage currently in use.
* **Estimated Monthly Data Growth (%)**: Enter the estimated monthly growth rate as a percentage, if known.
* **Number of Servers**: Enter the total number of servers in scope.
* **Average Server Age (years)**: Enter the average age of those servers in years.
* **Hardware Refresh Needed Soon?**: Choose how urgently hardware needs replacing.
* **Current Backup System in Place?**: Choose what level of backup exists today.
* **Backup Frequency**: Choose how often backups run.
* **Backup Storage Location**: Choose all locations where backups are stored.
* **Backup Testing Schedule**: Choose how often backups are actually restored and tested.
* **Disaster Recovery Plan in Place?**: Choose whether a written recovery plan exists.
* **Recovery Time Objective (RTO) Defined?**: Choose the target time to restore service after an outage.
* **Recovery Point Objective (RPO) Defined?**: Choose the maximum amount of data loss you can accept.
* **Is Data Properly Classified by Criticality?**: Choose whether data is sorted by how important it is.
* **Critical Systems Identified?**: Choose whether the systems that must keep running are documented.
* **System Redundancy in Place?**: Choose the level of backup hardware or path redundancy in place.
* **Failover Testing Completed?**: Choose whether failover has been tested.
* **Recommendations for Improvement**: Describe the most important gaps and the actions to close them.

## Before Publishing
- This checklist captures a current-state snapshot. It does not guarantee that backups are restorable, so do not present a completed checklist as proof of disaster recovery readiness — only a tested restore can demonstrate that.
- The form records infrastructure details (storage, servers, backup locations) that are sensitive. Limit access to IT staff and management who need the information, and do not publish completed assessments broadly.
- Review the RTO, RPO, and redundancy options against your organization's actual targets before publishing, and add any internal targets the current choices do not cover.
- Assign an owner to each "No" or partial answer so identified gaps translate into tracked follow-up actions rather than disappearing into a completed form.
