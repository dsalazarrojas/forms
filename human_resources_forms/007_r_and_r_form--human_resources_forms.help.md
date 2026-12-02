# Employee Recognition and Award Form - Help Guide

## Purpose
This form records awards and recognition submitted for employees, commonly called an R&R (recognition and reward) form. Managers use it to nominate an employee, describe the achievement, and note any monetary value and fund source. The responses give Human Resources and approvers the information they need to review and process the recognition.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the employee's name, ID if you have it, and department.
2. Provide your own name and title as the submitting manager.
3. Choose the award type and describe the achievement in detail.
4. Add the award value, fund source, and any approval details, then review before submitting.

## Field-by-Field Explanation
* **Employee Name** (`id: 1`, `type: text`, required: yes): The name of the employee being recognized.
* **Employee ID** (`id: 2`, `type: text`, required: no): The employee's ID number, if your organization uses one.
* **Department** (`id: 3`, `type: text`, required: no): The department or team the employee works in.
* **Awarding Manager Name** (`id: 4`, `type: text`, required: yes): Your name as the manager submitting the recognition.
* **Awarding Manager Title** (`id: 5`, `type: text`, required: yes): Your job title.
* **Award or Recognition Type** (`id: 6`, `type: select_one`, required: yes): Whether this is a monetary award, non-monetary recognition, or both.
* **Achievement Description** (`id: 7`, `type: text`, required: yes): What the employee did and why it deserves recognition.
* **Date of Achievement** (`id: 8`, `type: date`, required: no): When the achievement took place.
* **Award Value** (`id: 9`, `type: decimal`, required: no): The monetary value of the award, if any.
* **Award Currency** (`id: 10`, `type: select_one`, required: no): The currency for the award value.
* **Award Fund Source** (`id: 11`, `type: select_one`, required: no): Which budget the award draws from.
* **Manager Comments** (`id: 12`, `type: text`, required: no): Additional context about the achievement or nomination.
* **Approval Date** (`id: 13`, `type: date`, required: no): When the recognition was approved, if already approved.
* **Approval Notes** (`id: 14`, `type: text`, required: no): Notes about the approval decision or next steps.

## Tips
* Be specific in the Achievement Description; concrete examples make approval easier.
* Leave the award value blank for non-monetary recognition so the record stays accurate.
* Confirm the correct employee name and ID so the recognition reaches the right person.

## Before publishing
Confirm your organization's award criteria, approval flow, and budget rules with Human Resources before publishing. Make clear that submitting the form is a nomination and does not guarantee that an award or payment will be granted. If award amounts are collected, note who can view them and how long the records will be kept, since compensation data is sensitive.
