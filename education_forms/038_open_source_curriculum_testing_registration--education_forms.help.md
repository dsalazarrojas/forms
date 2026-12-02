# Open Source Curriculum Testing Registration - Help Guide

## Purpose

Educators use this registration to sign up their classroom or school to test a release of the open-source curriculum and tell the maintainers how it performs with real students. It is completed by the teacher, coordinator, or homeschool educator who will run the pilot. The form records where and when the pilot runs, which grades and subjects it covers, and how often you agree to send feedback.

## How To Complete This Form

1. Name your pilot, pick the curriculum version you will use, and add your portal user ID if you have an account.
2. Enter your contact email (and optionally a phone number).
3. Choose your start and end dates.
4. Describe the setting: school or organisation, your role, grade bands, subject area, and estimated student count.
5. Choose your feedback commitment and add any notes.

## Field-by-Field Explanation

* **Pilot Programme Name** (`pilot_name`, text, required): A short label for your pilot so reports are easy to track.
* **Curriculum Version** (`test_version`, text, required): Which release you will teach from — bug reports are only useful against a known version.
* **Portal User ID** (`user_id`, number, optional): Your numeric account ID in the curriculum portal, if you have one.
* **Contact Email** (`contact_email`, email, required): Where onboarding materials and feedback reminders are sent.
* **Contact Phone** (`contact_phone`, text, optional): For urgent materials issues only.
* **Pilot Start Date** (`start_date`, date, required): When you begin teaching with the curriculum.
* **Pilot End Date** (`end_date`, date, required): When you expect to finish the tested units.
* **School or Organisation Name** (`organization_name`, text, required): Where the pilot happens, including city.
* **Your Role** (`participant_role`, select_one, required): Teacher, coordinator, administrator, homeschool educator, tutor, or other.
* **Grade Bands in the Pilot** (`grade_bands`, select_multiple, required): Every band your pilot students fall into.
* **Subject Area** (`subject_area`, text, required): What you are teaching with the materials.
* **Estimated Number of Students** (`estimated_students`, number, optional): Rough headcount — helps maintainers size their support.
* **Feedback Commitment** (`feedback_commitment`, select_one, required): How often you will report back; "Not sure yet" is allowed but weekly feedback gives the best data.
* **Anything Else We Should Know** (`pilot_notes`, text, optional): Constraints, accessibility needs, or questions.

## Before Publishing

* Link the current curriculum release list next to this form — registrants need to know which version strings are valid, and the form cannot validate them itself.
* State what pilots receive in return (support channel, early access, acknowledgement) so the feedback commitment is a fair exchange rather than a one-way ask.
* Decide whether registrations are approved manually before materials are shared, and say when applicants will hear back.
* If student work or classroom photos might be collected during pilots, that needs its own consent process — this form covers the educator only, not students or families.
* Review your privacy notice: the form collects educator contact details and school names; state who sees registrations and retention period.
