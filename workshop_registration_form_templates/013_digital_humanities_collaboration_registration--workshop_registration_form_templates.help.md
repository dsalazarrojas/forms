# Digital Humanities Collaboration Registration - Help Guide

## Purpose
This form registers participants for a digital humanities collaboration workshop. Researchers, students, librarians, and practitioners use it to sign up, share who they are and what they research, and say how they want to take part in the collaboration. It collects the participant's name, email, phone, institution, role, research focus and interests, the workshop date, time, and location, their preferred ways to collaborate, what they could contribute, and any dietary or access needs.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your **Full Name**, **Email**, and optional **Phone Number**, plus your **Institution or Organization** and **Your Role**.
2. Optionally pick your **Research Focus** and describe your **Research Interests** so the organizers can match you with the right group.
3. Confirm the **Workshop Date**, **Workshop Time**, and **Workshop Location** you are registering for.
4. In **How Would You Like to Collaborate?**, select every way you want to take part, and optionally choose what you **Could Contribute**.
5. Add any **Dietary or Access Needs** and **Additional Notes**, then submit.

## Field-by-Field Explanation
* **Full Name** (`full_name`, `text`, required: true): Your name, as listed for the workshop.
* **Email** (`email`, `email`, required: true): The address for the confirmation and follow-up materials.
* **Phone Number** (`phone`, `text`, required: false): A number the organizers can use on the day.
* **Institution or Organization** (`affiliation`, `text`, required: true): Your university, lab, library, or organization.
* **Your Role** (`role`, `select_one`, required: true): Whether you are a faculty member, student, librarian, or other type of participant.
* **Research Focus** (`research_focus`, `select_one`, required: false): The broad area of your work, such as Humanities or Interdisciplinary.
* **Research Interests** (`research_interests`, `note`, required: true): What you research and why this collaboration matters to you.
* **Workshop Date** (`workshop_date`, `date`, required: true): The date of the workshop.
* **Workshop Time** (`workshop_time`, `time`, required: true): The start time of the workshop.
* **Workshop Location** (`workshop_location`, `text`, required: true): Where the workshop will take place.
* **How Would You Like to Collaborate?** (`collaboration_preferences`, `select_multiple`, required: true): Ways you want to take part, such as joining a working group or contributing to a joint publication.
* **What Could You Contribute?** (`participation_contribution`, `select_multiple`, required: false): Skills or resources you could bring, such as datasets, code, or writing.
* **Dietary or Access Needs** (`dietary_or_access_needs`, `text`, required: false): Dietary requirements or access needs for the organizers.
* **Additional Notes** (`additional_notes`, `note`, required: false): Anything else the organizers should know.

## Before Publishing
- Decide whether registration is capped and how you will handle overflow. If the workshop has a capacity, state it on the page and consider a waitlist, since the form itself does not limit entries.
- Confirm what happens to the personal data collected (names, emails, institutions) — for example, whether a participant list will be shared with other attendees. Be transparent about it on the page so participants know who will see their details.
- The **Dietary or Access Needs** field collects personal health-adjacent information; keep it optional and treat submissions as confidential rather than sharing them broadly.
- Make **Full Name**, **Email**, **Institution or Organization**, **Your Role**, **Research Interests**, the workshop date, time, and location, and **How Would You Like to Collaborate?** required fields in your publishing settings; everything else stays optional so a registration is never blocked by a missing optional detail.
