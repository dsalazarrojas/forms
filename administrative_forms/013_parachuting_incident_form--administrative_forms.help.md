# Parachuting Incident Form - Help Guide

## Purpose
Dropzone safety officers, instructors, and staff use this form to document parachuting incidents, near misses, and equipment issues as soon as they happen. It records the date, location, incident details, the skydiver and equipment involved, any injuries, and the follow-up status. The collected information supports a thorough investigation and helps the dropzone learn from incidents to prevent future ones.

## How To Complete This Form
1. Record the date, time, jump site, and a detailed description of what happened.
2. Enter the skydiver's name, license level, and license or member number, and describe the equipment involved.
3. Indicate whether injuries occurred and describe them, including any hospitalization.
4. Note the probable cause, witnesses, and your role as the reporter.
5. Set the incident status, list any agencies notified, and describe follow-up actions, then submit.

## Field-by-Field Explanation
* **Incident Date** (`incident_date`, date, required): The date the incident occurred.
* **Incident Time** (`incident_time`, time, optional): The time of the incident, if known.
* **Jump Site or Dropzone** (`jump_site`, text, required): Where the incident happened.
* **Specific Location** (`incident_location`, text, optional): For example, the landing area or packing area.
* **Incident Type** (`incident_type`, select, required): The category of incident, from equipment malfunction to near miss.
* **Incident Description** (`incident_description`, text, required): A detailed account of what happened.
* **Skydiver Name** (`skydiver_name`, text, required): The skydiver involved.
* **Skydiver License** (`skydiver_license_type`, select, required): The skydiver's current license level.
* **License Number** (`skydiver_license_number`, text, optional): License or member number, if applicable.
* **Total Jump Count** (`skydiver_jump_count`, number, optional): Approximate number of jumps.
* **Equipment Involved** (`skydiver_equipment`, text, optional): Main and reserve canopies, container, serials, and pack dates.
* **Injuries Sustained** (`injuries_sustained`, select, required): Whether any injuries resulted.
* **Injury Description** (`injury_description`, text, optional): Details of injuries and any treatment given.
* **Hospitalization Required** (`hospitalization_required`, select, optional): Whether someone was taken to a hospital.
* **Probable Cause** (`incident_cause`, select, required): The most likely cause, if known.
* **Cause Details** (`incident_cause_detail`, text, optional): Contributing factors and explanation.
* **Witness Names** (`witness_names`, text, optional): People who saw the incident.
* **Reporter Name** (`incident_reporter`, text, required): Who completed the report.
* **Reporter Role** (`reporter_role`, select, required): The reporter's position at the dropzone.
* **Incident Status** (`incident_status`, select, required): Open, under investigation, under review, or closed.
* **Status Update Date** (`status_update_date`, date, optional): When the status was last updated.
* **Status Comments** (`status_comments`, text, optional): Notes on current status and follow-up.
* **Authorities or Agencies Notified** (`authorities_notified`, multi-select, optional): EMS, FAA, police, or dropzone management only.
* **Follow-Up Actions** (`follow_up_actions`, text, optional): Corrective or preventive actions planned.

## Tips
- Complete the report as soon as possible after the incident while the details are fresh.
- Be factual and specific; the description and cause details are the basis of any investigation.
- Confirm with the dropzone manager which agencies must be notified, since reporting duties can vary by location and incident severity.

## Before publishing
- This form documents incidents but does not replace any legal or regulatory reporting obligations; confirm with dropzone management whether authorities must be notified directly.
- Do not imply that completing this form provides legal protection or determines liability or insurance outcomes.
- Because it can contain sensitive personal and medical details, limit who can view responses and handle them in line with applicable privacy rules.
- Have the incident-type and cause options reviewed by the safety officer so they match the dropzone's actual reporting categories.
