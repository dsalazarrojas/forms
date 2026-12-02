# Fire Incident Report Form - Help Guide
## Purpose
The Fire Incident Report Form documents a fire on organizational property or during an organizational activity. It is used by the staff member, manager, or safety officer who witnessed or learned of the incident, and it captures when and where the fire occurred, what happened, the suspected cause and type, the response and damage, and any injuries or evacuations. Prompt, factual reporting supports safety review and insurance or regulatory follow-up.

## How To Complete This Form
1. Enter the date you are filing the report, the incident date and time, and the specific location.
2. Provide your name and contact information so investigators can follow up.
3. Write a clear, chronological description of the incident and note any suspected cause, fire type, damage extent, and how the fire was extinguished.
4. Record which emergency services responded, the counts for injuries, fatalities, and evacuations, the current status, and any follow-up actions, then submit.

## Field-by-Field Explanation
* **Report Date** (`report_date`, date, required): When you are completing this report.
* **Incident Date** (`incident_date`, date, required): Date the fire occurred.
* **Incident Time** (`incident_time`, time, optional): Approximate time the fire was discovered.
* **Incident Location** (`incident_location`, text, required): Building, floor, room, or address.
* **Reported By** (`reported_by_name`, text, required): Your name and role.
* **Reporter Contact Email or Phone** (`reported_by_contact`, text, optional): Best contact for follow-up.
* **Incident Description** (`incident_description`, text, required): Factual narrative of discovery, spread, response, and resolution.
* **Suspected Cause** (`cause_of_fire`, text, optional): Brief cause if known; write Unknown if under investigation.
* **Fire Type** (`fire_type`, select_one, optional): Structure, Electrical, Kitchen/Cooking, Heating Equipment, Vehicle, Wildland, Trash, or Other.
* **Extent of Damage** (`extent_of_damage`, select_one, optional): From No Damage to Total Loss.
* **How the Fire Was Extinguished** (`extinguishing_method`, select_multiple, optional): Portable Extinguisher, Sprinkler, Fire Department, Self-Extinguished, or Other.
* **Emergency Services Called** (`emergency_response`, select_multiple, optional): Fire Department, EMS, Police, or None.
* **Number of Injuries** (`injuries_count`, number, optional): Enter 0 if none.
* **Number of Fatalities** (`fatalities_count`, number, optional): Enter 0 if none.
* **Number of Persons Evacuated** (`persons_evacuated`, number, optional): Occupants evacuated.
* **Current Status** (`incident_status`, select_one, optional): Under Investigation, Contained/Extinguished, Closed, or Referred to Authorities.
* **Follow-Up Actions Taken** (`follow_up_actions`, text, optional): Repairs, inspections, notifications, or prevention steps.

## Tips
* Stick to observable facts; do not speculate on liability or assign blame in the description.
* If counts are unknown at filing, enter the best known number and note that an updated report will follow.
* Attach photos or official reports separately through your organization's document system — do not paste sensitive identifiers into this form.

## Before publishing
Limit access to this form's submissions to safety, facilities, and authorized reviewers; fire incident data includes location, personnel counts, and potentially injuries and must be kept confidential. This form is an internal reporting tool, not an official fire-marshal determination, insurance filing, or OSHA record — label it accordingly and route copies to the correct official channels separately. Require timely review, coordinate with emergency services' official report, and set a retention schedule that meets your jurisdiction's incident-record requirements. Offer a clear update path if the suspected cause or casualty counts change after the initial filing.
