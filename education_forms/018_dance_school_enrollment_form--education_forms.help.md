# Dance School Enrollment Form - Help Guide

## Purpose
This form is used by parents or guardians to enroll a student in dance classes at the school. It collects the student's details, the parent or guardian's contact information, the class choice, and emergency contact and health information the school needs to run classes safely. It also records consent for emergency medical care and for photos or video of the student.

## How To Complete This Form

1. Enter the student's name, age, and date of birth if you have it.
2. Provide the parent or guardian's name, email, and phone number.
3. Select the class the student is enrolling in and the start date.
4. Enter the emergency contact's name, relationship to the student, and phone number.
5. List any medical conditions, allergies, or special needs — leave these blank if there are none.
6. Optionally provide the family doctor's name and phone.
7. Answer the medical care consent and photo release questions.
8. Add any comments and submit.

## Field-by-Field Explanation

* **Dance School Enrollment Form** (`enrollment_intro`, note, optional): Instructions shown at the top of the form.
* **Student Name** (`student_name`, text, required): The student's full name.
* **Student Age** (`student_age`, number, required): The student's age at enrollment.
* **Student Date Of Birth** (`student_birthdate`, date, optional): The student's date of birth, if you wish to provide it.
* **Parent Or Guardian Name** (`parent_name`, text, required): The adult responsible for this enrollment.
* **Parent Or Guardian Email** (`parent_email`, email, required): The email for class communications and billing.
* **Parent Or Guardian Phone** (`parent_phone`, text, required): A phone number where the parent or guardian can be reached.
* **Class Choice** (`class_choice`, select_one, required): The dance class — Ballet, Jazz, Contemporary, or Hip Hop.
* **Start Date** (`start_date`, date, required): The date the student starts attending classes.
* **Emergency Contact Name** (`emergency_contact_name`, text, required): Someone to reach if the parent or guardian cannot be contacted.
* **Emergency Contact Relationship** (`emergency_contact_relationship`, select_one, required): How the emergency contact is related to the student.
* **Emergency Contact Phone** (`emergency_contact_phone`, text, required): The emergency contact's phone number.
* **Medical Conditions** (`medical_conditions`, text, optional): Conditions the instructor should know about, such as asthma. Leave blank if none.
* **Allergies** (`allergies`, text, optional): Any allergies the student has. Leave blank if none.
* **Special Needs Or Accommodations** (`special_needs`, text, optional): Any accommodations that would help the student in class. Leave blank if none.
* **Family Doctor Name** (`family_doctor`, text, optional): The student's family doctor, if you want it on file.
* **Family Doctor Phone** (`family_doctor_phone`, text, optional): The family doctor's phone number.
* **Medical Care Consent** (`medical_consent`, select_one, required): Parent or guardian authorization to seek medical care for the student in an emergency.
* **Photo Release Consent** (`photo_consent`, select_one, required): Whether photos or video of the student may be used for promotions and recitals.
* **Additional Comments** (`additional_comments`, text, optional): Anything else the school should know.

## Before Publishing
This form collects health information about a minor, so follow your school's policy and any applicable data-protection rules for storing and accessing it — keep it visible only to staff who need it. Make sure the medical care and photo release questions are written to match your actual consent practices, and have them reviewed by whoever is responsible for liability and minors' data before going live. The class options, start date policy, and fee structure should be confirmed against the real class schedule. This form records enrollment and consent; it is not a waiver of liability or a medical record, so do not present it as one. Tell parents how their data will be used and how to update it.
