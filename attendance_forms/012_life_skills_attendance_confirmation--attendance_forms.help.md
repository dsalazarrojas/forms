# Life Skills Workshop Attendance Confirmation

## Purpose
This form lets participants confirm they attended a life skills workshop and creates a verifiable attendance record for the organizer. It is used by learners, volunteers, or staff after each session to log who was present, when and where the session ran, and which topic was covered. The data supports certificates, funding reports, and follow-up outreach.

## How To Complete This Form
Enter the workshop title, date, and location, then select the topic that was taught in that session. Add your full name and whether you attended, plus optional contact details if you want a confirmation copy. Submit once per person per session; facilitators should not bulk-submit for others without consent.

## Field-by-Field Explanation
* **Workshop Title** (`session_details`, text, required): Official title from the schedule or sign-in sheet so records match across systems.
* **Participant Role** (`participant_info`, text, optional): Your role at this workshop — student, volunteer, staff, or community member.
* **Session Date** (`date_of_session`, date, required): Calendar date the session occurred. Use the actual attendance date, not the registration date.
* **Session Time** (`time_of_session`, time, optional): Scheduled start time; helps distinguish morning vs. afternoon cohorts.
* **Session Location** (`location_of_session`, text, optional): Room, campus, or site. Leave blank for virtual sessions.
* **Session Topic** (`session_topics`, select_one, required): Pick the single primary skill covered. If multiple were taught, choose the main one and note the rest in comments.
* **Participant Full Name** (`participant_name`, text, required): Your legal or preferred name as it should appear on attendance sheets.
* **Phone Number** (`participant_phone`, text, optional): Only needed if the organizer may need to verify attendance.
* **Email Address** (`participant_email`, email, optional): Receives a confirmation copy. Use a personal email you can access.
* **Did You Attend This Session?** (`confirm_attendance`, select_one, required): Answer honestly — Yes means you were present for the full session, No if you were absent or left early.
* **Additional Comments** (`additional_comments`, text, optional): Feedback, late-arrival explanation, or accessibility notes.

## Before Publishing
Check whether your program requires documented proof beyond self-attestation — some funders or schools require a facilitator signature or sign-in sheet to pair with this form. Remove or anonymize phone/email if you don't need identifiable contact data, and note your retention period in the form description. This form does not certify competency or completion of a curriculum on its own; avoid implying it does when issuing certificates.
