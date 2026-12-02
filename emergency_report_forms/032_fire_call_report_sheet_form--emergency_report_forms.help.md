# Fire Call Report Sheet Form — Help Guide

## Purpose
This form records the essential details of a fire department response, including the incident location, type, dispatched units, responding personnel, and outcome. Firefighters complete it after each call for internal record-keeping and reporting. The sheet documents the response so the department can track activity, review incidents, and maintain accurate records.

## How To Complete This Form
- Enter the incident or call number, the date and time the alarm was received, and the incident type.
- Give the full address or cross streets of the incident location.
- List the units and apparatus that responded and the station they came from.
- Enter the officer in charge and the person completing this report.
- Record the incident status, any injuries or casualties, and the property impact.
- Note the suspected cause if it is known.
- Write a chronological narrative of the call from dispatch to conclusion.
- Sign and date the report to confirm it is accurate.

## Field-by-Field Explanation
- **Incident or Call Number** (`incident_number`, text, required): The dispatch or run number assigned to this call, if available.
- **Incident Date** (`incident_date`, date, required): The date of the incident.
- **Incident Time** (`incident_time`, time, required): The time the alarm was received.
- **Incident Type** (`incident_type`, select_one, required): The kind of incident the department responded to.
- **Incident Location** (`incident_location`, text, required): The full address or cross streets of the incident.
- **Units Dispatched** (`units_dispatched`, text, required): The units and apparatus that responded, for example "Engine 1, Ladder 2".
- **Responding Station** (`fire_station`, select_one, required): The station that the responding units came from.
- **Officer in Charge** (`officer_in_charge`, text, required): The officer supervising the response.
- **Reporting Officer** (`reporting_officer`, text, required): The person completing this report.
- **Reporting Officer Badge or ID Number** (`reporting_officer_number`, text, optional): The badge or identification number of the reporting officer.
- **Incident Status** (`incident_status`, select_one, required): The final status of the incident.
- **Injuries or Casualties** (`injuries`, select_one, required): Whether anyone was hurt during the incident.
- **Property Impact** (`property_impact`, select_one, optional): The degree of damage to property.
- **Suspected Cause** (`cause`, text, optional): A brief description of the suspected cause, if known.
- **Incident Narrative** (`narrative`, text, required): A chronological summary of the call, the response, and the outcome.
- **Reporting Officer Signature** (`signature`, text, required): Type your full name to confirm the report is accurate.
- **Date Completed** (`signature_date`, date, required): The date the report is completed.

## Tips
- Fill out the narrative soon after the call while the details are fresh.
- Be factual and specific in the narrative; it may be referenced during incident review.
- Double-check the incident number and location before submitting.

## Before publishing
- This sheet supports internal record-keeping; confirm whether your department's reporting requirements (such as NFIRS or your jurisdiction's equivalent) require additional data fields before publishing.
- Fire reports can be public or legal records in some jurisdictions — train staff on what to include and keep narratives factual and neutral.
- Confirm whether the report should be cross-referenced with dispatch or CAD records.
- These reports may contain information about individuals involved, so control access according to department policy.
