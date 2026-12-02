# Drama Class Appointment Booking Form - Help Guide
## Purpose
This form lets students schedule an appointment to visit a drama class or speak with a teacher. Students use it to pick the class and teacher they are interested in and reserve a date and time. The form collects the student's name and email, an optional phone number, the drama class, an optional workshop, a preferred teacher, and the requested appointment date and time.

## How To Complete This Form
Please fill out the form following these steps:

1. Enter the name of the student booking the appointment in the "Student Name" field.
2. Provide the email you check in the "Email Address" field.
3. (Optional) Add a phone number if you want to be reachable about the appointment.
4. Choose the drama class you would like to attend in the "Drama Class" field.
5. (Optional) Select a workshop to join in the "Workshop" field.
6. Choose a preferred teacher in the "Preferred Teacher" field.
7. Select the day you would like to come in the "Appointment Date" field.
8. Choose a time that works in the "Appointment Time" field.
9. (Optional) Add notes about your experience or questions in the "Additional Notes" field, then submit.

## Field-by-Field Explanation

* **Student Name** (`student_name`, text, required): The name of the student booking the appointment.
* **Email Address** (`email`, email, required): Where we send your confirmation.
* **Phone Number** (`phone`, text, optional): A number to reach you about the visit.
* **Drama Class** (`class`, select_one, required): The class you want to attend.
* **Workshop** (`workshop`, select_one, optional): An optional workshop to join.
* **Preferred Teacher** (`teacher`, select_one, required): Your preferred teacher, or No Preference.
* **Appointment Date** (`appointment_date`, date, required): The day you would like to come in.
* **Appointment Time** (`appointment_time`, time, required): The time window for your visit.
* **Additional Notes** (`additional_notes`, note, optional): Experience, questions, or scheduling needs.

## Before Publishing
Before you publish, replace the example class, workshop, and teacher options with the real offerings and instructors available at your studio. Make sure the appointment window you advertise matches your actual staff availability so students are not promised a time you cannot honor. If a student needs a parent or guardian to attend or approve for a visit, state that in your invitation; this form gathers booking details only and is not a waiver or registration for the class.
