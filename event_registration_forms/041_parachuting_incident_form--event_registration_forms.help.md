# Skydiving Incident Report Form

## Purpose
This form is the drop zone's internal record for documenting skydiving incidents — hard landings, malfunctions, canopy collisions, and other events that injured people or damaged equipment, as well as serious near-misses. It is completed by the jumper involved where possible, or by an instructor or staff member on their behalf. A report captures the facts of what happened, the people and equipment involved, the immediate outcome, and the follow-up safety review. Safety officers use these records to spot recurring hazards and decide what changes the drop zone should make.

## How To Complete This Form
1. Start with the basics: a short "Incident Summary", exactly where it happened, the date, and the drop zone plus altitude band in "Drop Zone And Altitude".
2. Record how many jumpers were on the load in "Number Of People On The Jump" and describe the gear in use in "Equipment Used".
3. Write the "Detailed Description" as a factual walkthrough of the jump from exit to landing.
4. Choose the most serious result in "Outcome".
5. Complete the reporting block: your name ("Reported By"), the time you filed ("Time Reported"), and who received the initial report ("Reported To").
6. Fill in the section about the jumper involved: name, license class (leave blank for students), instructional ratings if any, whether their license and membership were current, and any witnesses or assisting jumpers.
7. Enter the post-incident gear inspection findings in "Equipment Inspection Findings" once a rigger or technician has checked the equipment.
8. Leave the investigation fields (status aside) blank when first filing: the assigned reviewer completes "Contributing Risk Factors", "Determined Cause", "Investigation Notes", and "Investigation Conclusion" as the review progresses.

## Field-by-Field Explanation
* **Incident Summary** (`incident_summary`, `text`, required): One or two lines capturing what happened.
* **Where It Happened** (`incident_location`, `text`, required): The specific location on or around the drop zone.
* **Incident Date** (`incident_date`, `date`, required): The date the incident occurred.
* **Drop Zone And Altitude** (`jump_location`, `text`, required): Drop zone name and the altitude band where the problem began.
* **Number Of People On The Jump** (`number_of_participants`, `number`, required): Total participants on the load.
* **Equipment Used** (`equipment_used`, `text`, required): Rig, canopies, and AAD involved.
* **Detailed Description** (`incident_description`, `text`, required): The factual sequence of events.
* **Outcome** (`incident_outcome`, `select_one`, required): The most serious result, from no injury through fatal.
* **Investigation Status** (`investigation_status`, `select_one`, required): Where the safety review stands; starts at Not Started.
* **Investigation Conclusion** (`investigation_conclusion`, `text`, optional): Final findings, added by the reviewer later.
* **Contributing Risk Factors** (`safety_risk_factors`, `text`, optional): Conditions that increased risk, identified during review.
* **Determined Cause** (`incident_cause`, `text`, optional): The cause established by the investigation, once known.
* **Reported By** (`incident_reported_by`, `text`, required): Who filed this report.
* **Time Reported** (`incident_reported_at`, `time`, required): When it was filed.
* **Reported To** (`incident_reported_to`, `text`, required): Who got the initial report.
* **Assigned Reviewer** (`investigation_responsible`, `select_one`, optional): The person leading the review, once assigned.
* **Investigation Notes** (`investigation_comments`, `text`, optional): Interview summaries and evidence collected during the review.
* **Skydiver Involved** (`skydiver_name`, `text`, required): The jumper the incident happened to.
* **License Class** (`skydiver_license`, `select_one`, optional): License class A through D; blank for students.
* **License Expiration Date** (`skydiver_license_expiration`, `text`, optional): Expiration on the license or membership card, if shown.
* **Witnesses Or Assisting Jumpers** (`jump_attendant`, `text`, optional): Anyone who saw the incident or helped afterwards.
* **Instructional Ratings Held** (`skydiver_rating`, `select_multiple`, optional): Coach or instructor ratings held by the jumper.
* **License And Membership Current** (`skydiver_license_valid`, `select_one`, optional): Yes, No, or Unknown for the day of the incident.
* **Equipment Inspection Findings** (`equipment_inspection`, `text`, required): What the post-incident gear inspection found.
* **Additional Comments** (`additional_comments`, `text`, optional): Photos taken, follow-ups promised, or anything else relevant.

## Tips
* Record observations, not theories, in the description — "turned onto final at low altitude" belongs in the report; whose fault it was does not until the review concludes.
* Quarantine all equipment involved until the inspection is complete, and note in this form that you did.
* File one report per incident, even if several people were involved; list others in the witnesses field.
* Reports are easier to write the same day, while details like altitudes and winds aloft are fresh.

## Before Publishing
This form is an internal safety-management tool: submitting it does not by itself satisfy any accident- or incident-reporting obligations owed to aviation authorities, insurers, or national skydiving federations, so say plainly on your site which separate notifications remain the operator's responsibility. Because reports can contain medical details and names of injured people, restrict who can view submissions and state your retention and privacy practice before going live. Decide explicitly whether near-misses without injury should be reported here too, and publish that expectation — under-reporting near-misses is the most common gap these forms exist to close. Finally, confirm the Assigned Reviewer options match your actual safety-officer roles before launch.
