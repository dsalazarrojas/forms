# Mental Wellness Program Registration Form — Help Guide

## Purpose

This form registers a participant for a mental wellness program, such as a group workshop, one-on-one support, or an online program. The participant provides their name and contact details, which program they are joining, how they heard about it, optional goals, and an optional emergency contact. Two required consent questions confirm the participant is okay with being contacted and understands the program terms.

## How To Complete This Form

1. Enter your full name and the email where you want to receive program information and session reminders.
2. Enter the program name and, if known, select its type.
3. Optionally, tell us how you heard about the program and what you hope to get out of it — this helps coordinators prepare for your first session.
4. Optionally, provide an emergency contact if you would like one on file.
5. The **Do You Currently Have Support From A Professional?** question is optional; select **Prefer Not To Say** if you would rather not answer.
6. Answer both consent questions honestly — a **No** answer may mean the program team will reach out to clarify before you are enrolled.
7. Review and submit.

## Field-by-Field Explanation

* **Participant Name** (`participant_name`, text, required): Your name as it appears on your program record.
* **Email Address** (`email_address`, email, required): Where program information and reminders will be sent.
* **Phone Number** (`phone_number`, text, optional): A number where you may be reached by phone.
* **Program Name** (`program_name`, text, required): The specific wellness program you are joining.
* **Program Type** (`program_type`, select_one, optional): The format of the program, such as a group workshop or one-on-one support.
* **How Did You Learn About This Program?** (`referred_by`, select_one, optional): How you heard about it, used to understand referrals.
* **What Do You Hope To Get From This Program?** (`program_goals`, text, optional): Your personal goals, shared only if you want to.
* **Emergency Contact Name** (`emergency_contact`, text, optional): Someone the program can contact in an emergency.
* **Emergency Contact Phone** (`emergency_contact_phone`, text, optional): A phone number for that contact.
* **Do You Currently Have Support From A Professional?** (`current_support`, select_one, optional): Whether you already see a therapist or counselor; **Prefer Not To Say** is a valid answer.
* **I Consent To Be Contacted About This Program** (`consent_to_contact`, select_one, required): Your permission for the program to contact you.
* **I Understand The Program Terms** (`agreement_acknowledged`, select_one, required): Confirms you have reviewed the program's participation terms and privacy notice.
* **Additional Notes** (`additional_notes`, text, optional): Anything else the coordinator should know.

## Before Publishing

* This form collects health-adjacent information. It is not a medical intake form and must not be described as one, and it cannot substitute for professional diagnosis or care. Keep that language out of the form and any related materials.
* Add a link to the real program terms and privacy notice, and confirm the two consent questions accurately reflect what those documents promise.
* Ensure responses are stored with appropriate confidentiality and access controls, and that your data-retention policy covers this type of personal information.
* Confirm who receives submissions and how quickly a participant is contacted, so the consent-to-contact promise is honored.
* If the program is offered through an employer, confirm whether participation details should be visible to the employer or kept separate from HR records, and reflect that choice in the privacy notice.
