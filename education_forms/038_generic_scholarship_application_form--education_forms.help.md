# High School Scholarship Application - Help Guide

## Purpose

This application is how high school students apply for the scholarship programme's merit-based and need-based awards for the current academic year. Students in grades 9 through 12 complete it themselves, with contact details for a parent or guardian. It collects your school and enrollment information, the type of award you are seeking, a personal statement, and a signed confirmation that your answers are accurate.

## How To Complete This Form

1. Fill in your name, email, home address, and (optionally) date of birth and phone number.
2. Add your primary parent or guardian's name and phone, and say how they are related to you.
3. Choose the scholarship type you are applying for and enter your school and grade level.
4. Complete the optional fields that apply to you — GPA, amount requested, second parent or guardian.
5. Write your personal statement and finish with your typed signature certifying accuracy.

## Field-by-Field Explanation

* **Student Full Name** (`student_name`, text, required): Your name exactly as it appears on school records.
* **Student Email Address** (`contact_email`, email, required): All application updates and decisions go here.
* **Home Address** (`student_address`, text, required): Your permanent home address with city and postal code.
* **Date of Birth** (`date_of_birth`, date, optional): Used only where an award has an age limit.
* **Student Phone Number** (`student_phone`, text, optional): A number the committee can reach you on.
* **Gender** (`student_gender`, select_one, optional): For donor reporting only; choose "Prefer not to say" if you would rather not answer.
* **Parent or Guardian Full Name** (`guardian_name`, text, required): The primary adult we should contact about this application.
* **Parent or Guardian Phone** (`guardian_phone`, text, required): Their daytime number.
* **Scholarship Type** (`scholarship_type`, select_one, required): Merit awards recognise achievement; need-based awards consider family financial circumstances; some awards consider both.
* **Current School** (`school_attended`, text, required): The high school you attend now, including city.
* **Grade Level** (`grade_level`, select_one, required): 9th through 12th grade.
* **Enrollment Status** (`student_status`, select_multiple, optional): Select every status that applies — full-time, part-time, international.
* **Amount Requested** (`scholarship_amount`, number, optional): Only if the award terms let applicants specify an amount.
* **Current GPA** (`student_gpa`, number, optional): On a 4.0 scale; leave blank if your school does not use GPAs.
* **Second Parent or Guardian Name / Phone** (`parent_name`, `parent_phone`, text, optional): For families listing a second parent or guardian.
* **Parent or Guardian Email** (`parent_email`, email, optional): Email for the primary parent or guardian named above.
* **Relationship to Student** (`parent_relation`, select_one, required): Mother, father, stepparent, grandparent, legal guardian, or other.
* **How Did You Hear About This Scholarship?** (`referral_source`, text, optional): Helps the committee know which outreach works.
* **Personal Statement** (`personal_statement`, text, required): About 250 words on your goals, achievements, and why you need this scholarship.
* **Applicant Typed Signature** (`applicant_signature`, text, required): Typing your full name certifies the application is accurate.

## Before Publishing

* State the actual deadlines, award amounts, and eligibility rules on the page hosting this form — this form does not itself confirm that an applicant qualifies for any award.
* If need-based applications require proof of income or financial aid documents, list those requirements next to the form; nothing here verifies financial circumstances.
* Decide whether GPA claims will be checked against transcripts and say so — the form records self-reported numbers only.
* Review your privacy notice before launch: the form collects a minor's home address, date of birth, and parent contact details, so state who reviews applications and how long records are kept.
* Confirm the gender field is genuinely needed for donor reporting in your region before enabling it; it is optional and includes "Prefer not to say".
