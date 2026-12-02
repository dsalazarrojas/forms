# False Alarm Incident Report Form - Help Guide
## Purpose
This form documents false alarms where a system reported an incident that turned out not to be a real emergency. It is used by security, facilities, or operations staff to capture when and where the alarm occurred, what was reported versus what was actually found, and what follow-up is needed. The record helps track patterns and reduce unnecessary dispatches.

## How To Complete This Form
Enter the date, time, and location of the alarm, then describe what was reported and what was found on verification. Select the alarm type and the most likely cause category, add any specific cause details, and record who reported and responded. Choose the current status and note any preventive steps before submitting.

## Field-by-Field Explanation
* **Incident Date** (`incident_date`, `date`, required): When the alarm was triggered or reported.
* **Incident Time** (`incident_time`, `time`, required): The time the alarm went off or the call came in.
* **Incident Location** (`incident_location`, `text`, required): The building, floor, or address where the alarm occurred.
* **What Happened** (`incident_description`, `text`, required): A short factual account of what was reported and what the check revealed.
* **Alarm or System Type** (`alarm_type`, `select_one`, required): The system involved, such as intrusion, fire, panic, environmental, or other.
* **Likely Cause Category** (`cause_category`, `select_one`, optional): The best available explanation - user error, equipment malfunction, environmental factor, testing activity, or unknown.
* **Cause Details** (`cause_details`, `text`, optional): Specifics like sensor ID, door, or user action that triggered the alarm.
* **Reported By** (`incident_reporter`, `text`, required): The person who reported or first responded to the alarm.
* **Response and Action Taken** (`responder_action`, `text`, optional): How the alarm was verified, whether responders were dispatched, and how the system was reset.
* **Current Status** (`incident_status`, `select_one`, required): Whether the report is under review, resolved, needs follow-up, or has been referred for maintenance.
* **Preventive Measures** (`preventive_notes`, `text`, optional): Actions to reduce recurrence, such as additional training, signage, or equipment repair.

## Before Publishing
This form creates an internal incident record and does not replace dispatch logs or regulatory reporting. Before publishing, confirm who is authorized to file and review false-alarm reports and whether repeated alarms carry fees or reporting obligations in your jurisdiction. Keep descriptions factual and avoid assigning blame in the form itself; investigative findings belong in a separate review. Limit access to incident details to staff who need them and retain records per your security and privacy policy.
