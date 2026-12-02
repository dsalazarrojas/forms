# Film Class Attendance Form - Help Guide
## Purpose
This form records which students attended each film class session and how their attendance should be marked. Instructors use it to track attendance for each session date, noting whether a student was present, late, excused, or absent, and to collect brief feedback and notes. The form collects the student's name and email, session date, attendance status, the film shown, session feedback, and any comments.

## How To Complete This Form

1. Enter the student's full name in the "Student Name" field.
2. (Optional) Enter the student's email address in the "Student Email" field.
3. Enter the session date in the "Session Date" field.
4. Select the attendance status in the "Attendance Status" field (Present, Late, Excused, or Absent).
5. (Optional) Enter the title of the film shown in the "Film Title" field.
6. (Optional) Select a session feedback rating.
7. (Optional) Add notes or comments in the "Notes or Comments" field, then submit.

## Field-by-Field Explanation

* **Student Name** (`student_name`, text, required): The full name of the student.
* **Student Email** (`student_email`, email, optional): The student's email address, if available.
* **Session Date** (`session_date`, date, required): The date of the class session.
* **Attendance Status** (`attendance_status`, select_one, required): How attendance should be marked for this session.
* **Film Title** (`film_title`, text, optional): The film shown during this session.
* **Session Feedback** (`session_feedback`, select_one, optional): A rating of the student's engagement or the session.
* **Notes or Comments** (`notes`, note, optional): Any notes about the student, session, or film.

## Before Publishing
Decide who can submit the form: if instructors only, restrict access; if students self-report, consider how to verify the session date and prevent duplicate submissions. Define what counts as present, late, excused, or absent in line with your course policy before publishing, so attendance records are consistent. Treat this form as attendance tracking only and do not use it to calculate final grades automatically. If you store student names and emails, keep responses accessible only to the instructor and school staff.
