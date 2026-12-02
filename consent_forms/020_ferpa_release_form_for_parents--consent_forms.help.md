# Parent FERPA Records Release — Help Guide

## Purpose
This form lets a parent or guardian authorize a school to share a student's education records with a specific person or organization. Families most often use it when a student transfers schools, applies for scholarships or programs, or works with an outside tutor who needs progress data. It names exactly which record categories may be shared, who receives them, and how long the permission lasts. Without a signed consent like this, schools generally cannot disclose these records under FERPA.

## How To Complete This Form
1. Enter your full name and your legal relationship to the student.
2. Identify the student by full name, date of birth, and ID if you have it.
3. Name the school holding the records and exactly who should receive them.
4. Select the record categories and the purpose of the release.
5. Choose how long the consent lasts, add any notes, then sign and date.

## Field-by-Field Explanation
* **Parent Or Guardian Full Name** (`parent_name`, text, required): The person granting consent.
* **Relationship To Student** (`relationship_to_student`, select_one, required): Confirms your authority to consent.
* **Student Full Name** (`student_name`, text, required): Whose records are covered.
* **Student Date Of Birth** (`student_dob`, date, required): Verifies the correct record.
* **Student ID Number** (`student_id`, text, optional): Speeds up record lookup if known.
* **School Or District Holding Records** (`school_name`, text, required): Where the records currently sit.
* **Recipient Name And Organization** (`recipient_name`, text, required): Who may receive the records.
* **Records To Release** (`records_to_release`, select_multiple, required): The exact categories covered.
* **Purpose Of Release** (`release_purpose`, select_one, required): Why the disclosure is needed.
* **Consent Duration** (`release_duration`, select_one, required): One-time, school-year, or until revoked.
* **Parent Phone** (`parent_phone`, text, required): For verification questions.
* **Parent Email** (`parent_email`, email, required): For confirmations and copies.
* **Notes To The School** (`special_instructions`, text, optional): Extra context for the registrar.
* **Consent Acknowledgment** (`consent_acknowledgment`, select_one, required): Your clear yes or no.
* **Electronic Signature** (`signer_name`, text, required): Typed legal name acting as signature.
* **Signature Date** (`signature_date`, date, required): When consent was given.

## Tips
Name the recipient as specifically as possible — "registrar, Lincoln High School" beats a bare school name. Choose one-time release when a single application or transfer is all you need.

## Before publishing
Your district may require its own FERPA consent form with statutory wording; check with the school before relying on this record alone. Some disclosures (directory information, court orders, health emergencies) are permitted without parental consent, so a refusal here does not block every kind of release. You can withdraw consent in writing at any time, but that does not recall records already sent.
