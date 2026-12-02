# School Registration Form - Help Guide

## Purpose

This form lets a student register for courses for an upcoming term at a school or learning center. Students use it to provide their personal details, student ID, grade level, and the courses they want to take, plus an emergency contact so the school can reach them. The registrar uses the submitted information to enroll the student, confirm schedules, and keep records up to date.

## How To Complete This Form

1. Enter your first and last name, email, phone number, date of birth, and student ID.
2. Choose your grade level and the term or semester you are registering for.
3. Select every course you want to take this term.
4. Add a class schedule preference and an emergency contact, if you have one.
5. Enter today's date as the registration date, add any notes, then submit.

## Field-by-Field Explanation

* **First Name** (`student_first_name`, text, required): Your first name as it appears on official school records.
* **Last Name** (`student_last_name`, text, required): Your last name as it appears on official school records.
* **Email Address** (`student_email`, email, required): Your registration confirmation is sent to this address.
* **Phone Number** (`student_phone`, text, required): A phone number the registrar can use to reach you.
* **Date of Birth** (`date_of_birth`, date): Used to confirm your enrollment records.
* **Student ID Number** (`student_id`, text, required): Your school-assigned student ID, if you have one.
* **Grade Level** (`grade_level`, select_one): The grade you are currently in. Choose "Other" if none of the listed grades apply.
* **Courses You Are Registering For** (`course_selection`, select_multiple, required): Select all courses you would like to take this term.
* **Preferred Class Schedule** (`class_schedule_preference`, select_one): When you prefer to attend your classes. Schedule availability may vary by course.
* **Term / Semester** (`semester`, select_one, required): The term you are registering for.
* **Emergency Contact Name** (`emergency_contact_name`, text): A person the school can contact if you cannot be reached.
* **Emergency Contact Phone** (`emergency_contact_phone`, text): Phone number for your emergency contact.
* **Registration Date** (`registration_date`, date, required): The date you are submitting this registration.
* **Additional Information** (`registration_notes`, text): Anything else the registrar should know about your registration.

## Tips

* Double-check your name, student ID, and email before submitting, since these are used to match your records.
* Review the course list to make sure you select every course you need; missing courses will delay your schedule.
* Provide an emergency contact so the school has a way to reach a family member if needed.

## Before Publishing

* Update the course list and term options before each registration period so students cannot select courses that are no longer offered.
* Confirm whether the courses listed are actually open for registration, and add any prerequisites or capacity notes to the form description.
* This form collects student and emergency-contact information. Handle submissions in line with your school's student data policy, and limit access to the submitted records to staff who need them.
* Decide whether fields such as Date of Birth and Emergency Contact are required for your workflow. If this form is used only for course selection, you may want to make them optional or remove them.
* If the form is used by minors, check whether parental or guardian consent is required under your school's policy before a student submits.
