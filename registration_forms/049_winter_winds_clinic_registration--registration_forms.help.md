# Winter Winds Clinic Registration Form — Help Guide

## Purpose

This form registers a musician for the Winter Winds Clinic, a one-day workshop for wind instrument players. The participant provides their name, primary instrument, optional teacher or ensemble, contact details, preferred workshop date, and experience level. They also give explicit consent to participate. The organizers use the responses to prepare session groups, confirm attendance, and send each participant their clinic details.

## How To Complete This Form

1. Enter the participant's full name and select the instrument they will bring to the clinic.
2. Enter an email address — your clinic confirmation will be sent there.
3. Select the workshop date you plan to attend. If either day works, choose **No Preference**.
4. Optionally, add your band director or ensemble name and your experience level so coaches can group players sensibly.
5. Read the consent question and select the statement that matches your decision — registration is not complete without an answer.
6. Add any accessibility needs or questions in **Additional Comments**, then submit.

## Field-by-Field Explanation

* **Participant Name** (`participant_name`, text, required): The name of the person attending the clinic.
* **Primary Instrument** (`instrument`, select_one, required): The wind instrument the participant will bring, used for session placement.
* **Teacher Or Ensemble** (`teacher_name`, text, optional): The band director or ensemble the participant plays with.
* **Email Address** (`email_address`, email, required): Where the confirmation and clinic details will be sent.
* **Phone Number** (`phone_number`, text, optional): A contact number for clinic reminders or updates.
* **Preferred Workshop Date** (`preferred_workshop`, select_one, optional): Which clinic day the participant plans to attend, or **No Preference**.
* **Experience Level** (`experience_level`, select_one, optional): The participant's skill level for grouping purposes.
* **Participation Consent** (`consent`, select_one, required): The participant's explicit decision to participate or not.
* **Additional Comments** (`additional_comments`, text, optional): Questions, accessibility needs, or other details for organizers.

## Before Publishing

* Update the **Preferred Workshop Date** options to the real clinic dates before sharing the form — the dates shown are placeholders.
* If the clinic is aimed at minors, add a field for a parent or guardian name and their consent, and make sure the participation consent reflects who is actually consenting.
* Confirm who receives registrations and set up the notification inbox so organizers see new sign-ups promptly.
* Review the instrument list against the clinic's actual offerings and remove any instruments the clinic cannot accommodate.
* Test a submission to confirm the consent field is required and the confirmation email reaches participants.
