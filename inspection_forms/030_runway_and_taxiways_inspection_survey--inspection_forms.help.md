# Runway And Taxiways Inspection Survey - Help Guide

## Purpose
This form is used by airport operations and maintenance staff to record runway and taxiway inspections. It captures which surfaces were inspected, their overall condition, and any issues found with their location, type, severity, and required action. The results support the airport's maintenance and safety records for aircraft operations.

## How To Complete This Form

1. Enter the airport name or code and the inspector's name.
2. Select the date (and time, if recorded) the inspection was performed.
3. Select all runways and taxiways that were inspected.
4. Choose the overall condition of the runways and taxiways.
5. If an issue was found, select its location and type, rate its severity, and describe it in detail.
6. Add the photo file name or path if one was taken, and note the action required and the issue's current status.
7. Add any comments and submit.

## Field-by-Field Explanation

* **Runway And Taxiways Inspection Survey** (`inspection_intro`, note, optional): Instructions shown at the top of the form.
* **Airport Name** (`airport_name`, text, required): The name or code of the airport inspected.
* **Inspector Name** (`inspector_name`, text, required): The person who performed the inspection.
* **Inspection Date** (`inspection_date`, date, required): The date the inspection was performed.
* **Inspection Time** (`inspection_time`, time, optional): The time of the inspection.
* **Runways Inspected** (`runways_inspected`, select_multiple, required): All runways checked during the inspection.
* **Taxiways Inspected** (`taxiways_inspected`, select_multiple, required): All taxiways checked during the inspection.
* **Runway Condition** (`runway_condition`, select_one, required): Overall runway surface condition — Good, Minor Defects, Major Defects, or Not Inspected.
* **Taxiway Condition** (`taxiway_condition`, select_one, required): Overall taxiway surface condition — Good, Minor Defects, Major Defects, or Not Inspected.
* **Issue Location** (`issue_location`, select_one, optional): Where the issue was found — Runway, Taxiway, or Not Applicable if no issues were found.
* **Issue Type** (`issue_type`, select_one, optional): The kind of issue — Crack, Debris, FOD, Lighting, Signage, Pavement, or Other.
* **Issue Severity** (`issue_severity`, select_one, optional): Severity from Low to Critical.
* **Issue Description** (`issue_description`, text, optional): A detailed description of the issue and its exact location.
* **Issue Photo** (`issue_photo`, text, optional): The file name or path of a photo documenting the issue.
* **Action Required** (`action_required`, text, optional): The action needed to address the issue and the timeline.
* **Issue Status** (`issue_status`, select_one, optional): Current status — Open, In Progress, or Resolved.
* **Comments** (`comments`, text, optional): Additional notes about the inspection or issues.

## Before Publishing
This form records inspection data and does not replace official aviation safety reporting. Issues that could affect aircraft safety must still be reported through your airport's and aviation authority's required channels, regardless of what this form captures. Confirm that the runway and taxiway identifiers match the ones actually used at your airport before publishing, and adapt the lists if your airport has more than three of either. This form should not be presented as a substitute for regulatory inspection requirements or compliance certification. Store inspection records securely and keep them for the retention period required by your operating authority.
