# IELTS Practice Test Score And Band Prediction Form - Help Guide

## Purpose
Teachers and exam administrators at the language school use this form to record how a student performed on an internal IELTS practice test. It captures the overall practice band, the individual Listening, Reading, Writing, and Speaking scores, and each section completed in the session. Based on that evidence, the teacher records a predicted band for the student's official IELTS exam plus study recommendations. Results are tracked across attempts so students and teachers can see whether preparation is moving the predicted score toward the target.

## How To Complete This Form
Fill this in right after the practice session while scoring is fresh. The four required fields are the student's name, the test date, the overall practice band, and the sections completed; per-section scores and the prediction are strongly recommended whenever those sections were taken. Use half-band values (for example 6.5) exactly as your scoring rubric produced them.

## Field-by-Field Explanation

* **Student Full Name** *(required)*
	+ (`student_name`, text, required): Enter the student's first and last name exactly as they appear on your class roster.
* **Student ID**
	+ (`student_id`, number, optional): Enter the student's enrollment number if one has been assigned. Leave blank for walk-in students.
* **Practice Test Date** *(required)*
	+ (`test_date`, date, required): Enter the date this practice test was taken.
* **Overall Band Score On This Practice Test** *(required)*
	+ (`score`, number, required): Enter the overall band from 0 to 9, using half bands (for example 6.5) as scored on this attempt.
* **Sections Completed In This Session** *(required)*
	+ (`ielts_test_section`, select_multiple, required): Select every section the student completed during this session:
		- Listening
		- Reading
		- Writing
		- Speaking
* **Test Taker Background**
	+ (`test_taker`, text, optional): Note the student's current course level and any previous IELTS attempts, since this context helps calibrate the band prediction.
* **Listening Band Score**
	+ (`listening_band_score`, number, optional): Enter the Listening band from 0 to 9 in half bands. Leave blank if this section was not taken.
* **Reading Band Score**
	+ (`reading_band_score`, number, optional): Enter the Reading band from 0 to 9 in half bands. Leave blank if this section was not taken.
* **Writing Band Score**
	+ (`writing_band_score`, number, optional): Enter the Writing band from 0 to 9 in half bands. Leave blank if this section was not taken.
* **Speaking Band Score**
	+ (`speaking_band_score`, number, optional): Enter the Speaking band from 0 to 9 in half bands. Leave blank if this section was not taken.
* **Predicted Band On The Official Exam**
	+ (`predicted_official_band`, number, optional): Enter the overall band you expect the student to achieve on the real IELTS exam under normal conditions, from 0 to 9 in half bands.
* **Teacher Notes And Recommendations**
	+ (`examiner_notes`, text, optional): Record strengths, weaknesses, and study priorities, such as timing issues in Reading or hesitation in Speaking.

## Tips
- Score against the same rubric you used in previous sessions so results stay comparable over time.
- If only some sections were completed, leave the missing section scores blank rather than estimating them.
- When predicting the official band, be conservative: practice conditions at the school are usually friendlier than exam day.

## Before Publishing
This is an internal coaching tool — it is not an official IELTS test and produces estimates, not certified scores. IELTS is owned by the British Council, IDP, and Cambridge Assessment English, and this school is not affiliated with or endorsed by them; make that clear when sharing predictions with students so no one treats the predicted band as a guarantee for university admissions, visa applications, or immigration purposes. Student names, IDs, and scores are personal data under most privacy laws, so confirm where submissions are stored and who can access them before circulating the link. Finally, review the prediction field periodically against students' actual official results and adjust how teachers use it if predictions drift.
