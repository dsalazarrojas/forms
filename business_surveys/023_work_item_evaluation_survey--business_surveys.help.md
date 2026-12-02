# Work Item Evaluation Survey - Help Guide

## Purpose
This survey collects structured feedback on a completed project, work item, or task so the team can see what is working and what needs to change. Team members, reviewers, or stakeholders fill it out to rate a specific piece of work across effectiveness, quality, ease of use, value, and overall satisfaction. It collects who is evaluating (optionally, for anonymous responses), what item is being evaluated, a rating for each of the five dimensions with room for comments, whether they would recommend the work, and any overall feedback.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Evaluator Name** if you are comfortable being identified; leave it blank for an anonymous response.
2. Name the **Project or Work Item** you are evaluating and choose its **Item Type**.
3. Rate the item on each of the five dimensions — **Effectiveness**, **Quality**, **Ease of Use**, **Value**, and **Overall Satisfaction** — as High, Medium, or Low.
4. Add a comment for any dimension where you want to explain your rating.
5. Choose whether you **Would You Recommend This Work**, and add anything else in **Overall Comments**.

## Field-by-Field Explanation
* **Evaluator Name** (`evaluator_name`, `text`, required: false): Your name so the team can follow up. Leave blank for an anonymous response.
* **Project or Work Item** (`project_name`, `text`, required: true): The name of the item being evaluated, so the team can match feedback to the right work.
* **Item Type** (`item_type`, `select_one`, required: true): Whether you are evaluating a project, work item, task, sub-task, process, or something else.
* **Effectiveness** (`effectiveness`, `select_one`, required: true): How well the item achieved its intended goal.
* **Effectiveness Comments** (`effectiveness_comment`, `text`, required: false): What worked well or fell short on effectiveness.
* **Quality** (`quality`, `select_one`, required: true): Your rating of the quality of the delivered work.
* **Quality Comments** (`quality_comment`, `text`, required: false): Detail on what made the quality strong or weak.
* **Ease of Use** (`ease_of_use`, `select_one`, required: true): How easy the item was to use, understand, or work with.
* **Ease of Use Comments** (`ease_of_use_comment`, `text`, required: false): What could make it easier.
* **Value** (`value`, `select_one`, required: true): How valuable the item was to the team or business.
* **Value Comments** (`value_comment`, `text`, required: false): Why you saw value, or why it was limited.
* **Overall Satisfaction** (`satisfaction`, `select_one`, required: true): Your overall satisfaction with the item.
* **Satisfaction Comments** (`satisfaction_comment`, `text`, required: false): Anything else about your overall experience.
* **Would You Recommend This Work?** (`would_recommend`, `select_one`, required: false): Whether you would suggest this work item or approach again.
* **Overall Comments** (`overall_comment`, `note`, required: false): Any other feedback, suggestions, or context for the team.

## Before Publishing
- The **Evaluator Name** field is optional so responses can be anonymous. If you plan to keep responses anonymous, say so on the page and make sure the form settings do not force a login or record identities — otherwise people will be reluctant to give honest feedback.
- Keep the five dimension ratings required, but leave every comment field optional. Forcing a comment on each rating creates friction and lowers response rates.
- Decide in advance how the results will be used and by whom, and state it briefly (for example, "used by the project leads to plan improvements"). Feedback surveys that do not explain their purpose get fewer useful answers.
- This is an internal evaluation tool; do not use individual responses as a formal performance review or for employment decisions without telling respondents that is how the data will be used.
