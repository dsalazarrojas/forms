# Student Early Departure Authorization

## Purpose
This form authorizes a student's early departure from school when a parent or guardian cannot be present for in-person pickup. It is used by parents or legal guardians to request that the school release the student at a specific time for an appointment or family reason, and by school staff to verify identity and document approval. The record links the student, the authorizing adult, and the staff who approved the release.

## How To Complete This Form
Enter your full name, relationship to the student, and the student's legal name and date of birth, then state the reason and the planned departure time and date. Provide a contact phone where the office can verify the request, type your name as the parent or guardian signature, and add the school name. School staff will complete the teacher and administrative sections to confirm and approve the dismissal.

## Field-by-Field Explanation
* **Parent or Guardian Full Name** (`withdrawal_authorization_form`, text, required): Legal name of the adult authorizing the departure.
* **Relationship to Student** (`parent_relationship`, select_one, required): Your relationship for verification against enrollment records.
* **Student Legal Name** (`name`, text, required): As listed in the student information system.
* **Parent or Guardian Signature** (`signature`, text, required): Type your full name; this acts as your signature authorizing release.
* **Authorization Date** (`date`, date, required): Date you make the request.
* **Departure Time** (`time`, time, required): When the student should be released.
* **Reason for Early Departure** (`reason`, text, required): Short reason such as medical appointment or family matter.
* **Student Acknowledgment** (`student_signature`, text, optional): For older students to acknowledge, if your school requires it.
* **Student Name Printed** (`student_name`, text, optional): Confirms the student referenced for filing.
* **Student Date of Birth** (`student_date`, date, optional): Helps avoid confusion between students with similar names.
* **Classroom Teacher Signature** (`teacher_signature`, text, optional): Classroom teacher confirms awareness.
* **Classroom Teacher Printed Name** (`teacher_name`, text, optional): Printed name to match the signature.
* **School ID Number** (`school_id`, text, optional): Use if your district tracks by site code.
* **School Name** (`school_name`, text, required): Full school name.
* **Student Email, Phone, Address** (`student_email`, `student_phone`, `student_address`, optional): Contact and address on file, used only if verification is needed.
* **Parent Contact Email and Phone** (`parent_email`, `parent_phone`, required phone): School will call the phone on file to verify before release; email is a backup.
* **Office Staff Name, Title, Email** (`student_teacher_name`, `student_teacher_title`, `student_teacher_email`, optional): Staff member who processed the request for audit trail.
* **Administrative Approval Signature and Approved By Name** (`teacher_signature_2`, `teacher_teacher`, optional): Administrator who approved the early dismissal.
* **School Office Email** (`school_email`, email, optional): General contact for follow-up.

## Before Publishing
Confirm your district's release policy — many require phone verification against the authorized pickup list and a photo ID at pickup, not just a signed form. Limit collection of sensitive data such as full home address or birthdate if your system can verify identity another way, and set a short retention period for these authorization records with access limited to the office. This form does not override custody orders or medical consent; ensure staff are trained to check custody documents before relying on this authorization, and do not treat a typed name as valid where a wet signature or in-person verification is required.
