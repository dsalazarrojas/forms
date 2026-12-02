# Court Hearing Appointment Request Form - Help Guide

## Purpose
This form collects the details a court clerk needs to schedule or reschedule a hearing. It is used by attorneys, self-represented litigants, or administrative staff to request a date and time, identify the case and hearing type, and provide contact information for confirmation. The form documents a scheduling request; it does not itself set a hearing on the court's calendar.

## How To Complete This Form
1. Enter the case number exactly as it appears on your court filing, then select the case type and hearing type.
2. Choose your preferred hearing date and, if you have a preference, a time. The court may assign a different slot based on availability.
3. Fill in courthouse location, courtroom, and assigned judge only if they have already been assigned to this case.
4. Describe the purpose of the hearing in one or two sentences so staff can allocate the right amount of time.
5. Select expected attendees and provide the contact name, email, and phone for scheduling correspondence.
6. Use Additional Notes for conflicts, accessibility requests, interpreter needs, or related case numbers, then review and submit.

## Field-by-Field Explanation

* **Case Number** (`case_number`, text, required): The court-assigned docket or case number. Copy it exactly to avoid misfiling.
* **Case Type** (`case_type`, select_one, required): The legal category of the underlying case. Choose Other and clarify in Purpose if none fits.
* **Hearing Type** (`hearing_type`, select_one, required): The procedural purpose of the hearing you are requesting.
* **Preferred Hearing Date** (`hearing_date`, date, required): Your first-choice date. The court will confirm or propose the next available date.
* **Preferred Hearing Time** (`hearing_time`, time, optional): Your preferred start time. Leave blank if you are flexible.
* **Courthouse Location** (`court_location`, text, optional): The facility where the hearing should occur, if known.
* **Courtroom** (`court_room`, text, optional): The assigned courtroom, if already designated.
* **Assigned Judge** (`judge_name`, text, optional): The judge assigned to the case, if known.
* **Purpose of Hearing** (`purpose_hearing`, text, required): A concise statement of what the hearing will address.
* **Expected Attendees** (`attending_parties`, select_multiple, optional): Everyone who intends to be present.
* **Contact Name** (`contact_name`, text, required): The person to contact about scheduling and any changes.
* **Contact Email** (`email`, email, required): Used for written confirmation and calendar notices.
* **Contact Phone** (`phone`, text, optional): A daytime number for urgent scheduling questions.
* **Additional Notes** (`additional_notes`, text, optional): Scheduling conflicts, accessibility or interpreter needs, or cross-referenced case numbers.

## Tips
* Double-check the case number and hearing type before submitting; errors are the most common reason requests are returned.
* If you need an interpreter, assistive listening, or wheelchair access, note it in Additional Notes so the court can arrange accommodations in advance.
* Do not include sensitive personal identifiers such as Social Security numbers in this form.

## Before publishing
Tailor this form to your court's actual workflow before using it. Submitting this form is a request, not a confirmed appointment — your scheduling language should say when and how the court will confirm, reschedule, or deny the request, and who to contact with questions. This template does not create a legal filing and does not make any hearing legally sufficient or compliant with local rules; have court counsel review filing requirements, notice periods, and service rules for your jurisdiction. Keep contact information and case details access-controlled and retain submitted requests according to your records-retention policy. If you add payment or e-filing integration, handle it through a separate secure system rather than collecting fees or signatures in this form.
