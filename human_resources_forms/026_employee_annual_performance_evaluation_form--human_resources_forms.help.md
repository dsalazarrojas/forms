# Employee Annual Performance Evaluation Form - Help Guide

## Purpose
This form is used by managers and supervisors to complete an employee's annual performance review. It is filled out by the reviewing manager and captures the employee's overall rating, goal achievement, ratings for key competencies, areas for improvement, and development goals for the coming year. The completed evaluation supports performance conversations, development planning, and, where applicable, HR record keeping.

## How To Complete This Form
To complete this form, follow the steps below:

1. Enter the employee's name, job title, and department.
2. Select the start and end dates of the review period.
3. Enter your name as the reviewer.
4. Select the overall performance rating and the rating for each competency listed.
5. Describe the goals the employee achieved and the specific areas for improvement.
6. Add notable achievements, development goals for next year, and any comments.
7. Review the evaluation and submit it, then share the outcome with the employee if your process requires it.

## Field-by-Field Explanation

* **Employee Name** (`employee_name`, `text`, required: true): Enter the name of the employee being evaluated.
* **Job Title** (`job_title`, `text`, required: true): Enter the employee's current job title or position.
* **Department** (`department`, `select_one`, required: false): Select the department the employee works in.
	+ Options: Sales, Marketing, Operations, Finance, Human Resources, Information Technology, Customer Service, Other
* **Review Period Start Date** (`review_period_start`, `date`, required: true): Select the first day of the period being reviewed.
* **Review Period End Date** (`review_period_end`, `date`, required: true): Select the last day of the period being reviewed.
* **Reviewer Name** (`reviewer_name`, `text`, required: true): Enter the name of the manager or reviewer completing the evaluation.
* **Overall Performance Rating** (`overall_rating`, `select_one`, required: true): Select the rating that best reflects the employee's overall performance for the period.
	+ Options: Far Exceeds Expectations, Exceeds Expectations, Meets Expectations, Needs Improvement, Unsatisfactory
* **Goals Achieved** (`goals_achieved`, `text`, required: true): Describe the goals the employee met and how they were accomplished.
* **Quality Of Work Rating** (`quality_of_work`, `select_one`, required: true): Rate the accuracy, thoroughness, and reliability of the employee's work.
	+ Options: Outstanding, Good, Satisfactory, Needs Improvement, Poor
* **Communication Rating** (`communication_rating`, `select_one`, required: true): Rate the employee's written and verbal communication skills.
	+ Options: Outstanding, Good, Satisfactory, Needs Improvement, Poor
* **Teamwork Rating** (`teamwork_rating`, `select_one`, required: false): Rate how effectively the employee collaborates with others.
	+ Options: Outstanding, Good, Satisfactory, Needs Improvement, Poor
* **Areas For Improvement** (`areas_for_improvement`, `text`, required: true): Describe specific areas where the employee should improve.
* **Notable Achievements** (`notable_achievements`, `text`, required: false): List any significant accomplishments during the review period.
* **Development Goals For Next Year** (`development_goals`, `text`, required: false): Outline goals and training the employee should focus on next year.
* **Manager Comments** (`manager_comments`, `text`, required: false): Add any additional comments from the reviewer.
* **Employee Comments** (`employee_comments`, `text`, required: false): Record the employee's response or comments on the evaluation, if collected.

## Before Publishing
Before publishing this form, keep in mind that performance evaluations can influence employment decisions, so ratings should be supported by specific examples and the same standards applied consistently across employees. Make the completed evaluations confidential and restrict access to managers and HR. If employees will review or sign the evaluation, decide how their comments and acknowledgment will be captured, and check your process against applicable employment law in your location. Do not use this form alone to justify termination or discipline; pair it with the procedures required by your organization's policies. Confirm the rating scales match the definitions used elsewhere in your company.

## Tips
Use the goals achieved and areas for improvement fields to give concrete examples rather than general statements, so the rating is easy to defend. Complete the review before meeting with the employee, and let the employee respond in the employee comments field before the review is finalized.
