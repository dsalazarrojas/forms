# Operational Tool Feedback Form - Help Guide

## Purpose
This form lets staff share structured feedback about the internal tools they use to do their jobs. It is used by anyone who relies on an operational system — from front-line users to managers — who want to report a bug, request a feature, or comment on usability. The form collects which tool is being discussed, the type of feedback, satisfaction and ease-of-use ratings, a detailed description, the urgency, and an optional contact for follow-up.

## How To Complete This Form
Start by naming the tool and choosing the feedback type that best matches your message, then rate your overall satisfaction and ease of use honestly. Use the detailed feedback field to describe what happened, including concrete examples or steps to reproduce a problem, and add a suggestion only if you have one. Set the urgency to reflect the impact on your work and leave the email blank if you prefer to remain anonymous.

## Field-by-Field Explanation

* **Tool Name** (`tool_name`, text, required): Name of the system or tool, as it appears in your app launcher or documentation. Be specific so the review team can route it correctly.
* **Feedback Type** (`feedback_type`, select_one, required): Category — Bug/Error Report, Feature Request, Usability Feedback, Performance Issue, or General Comment.
* **Overall Satisfaction** (`overall_rating`, select_one, required): Overall feeling about the tool, from Very Satisfied to Very Dissatisfied.
* **Ease of Use** (`ease_of_use`, select_one, optional): How easy the tool is day to day, from Very Easy to Very Difficult. Leave blank if this does not apply to your feedback.
* **Detailed Feedback** (`description`, text, required): Core of your submission. For bugs, include what you were trying to do, what you expected, what happened, and the time it occurred. For praise or general comments, give a specific example.
* **Suggested Improvement** (`suggested_improvement`, text, optional): Concrete idea for how to improve the tool. Keep it focused on one suggestion per submission so it can be tracked.
* **Urgency** (`urgency`, select_one, optional): Impact on your work — Low (nice to have), Medium (affects my work), High (workaround needed), or Critical (cannot work). Be realistic; critical is for true blockers.
* **Contact Email** (`contact_email`, email, optional): Email for follow-up or clarification. Leave blank if you want to stay anonymous; the team will still review the feedback.

## Before Publishing

Feedback collected here informs prioritization — it is not itself a guarantee that a change will be made or that a bug will be fixed on a specific timeline. Before publishing, ensure the tool-name field is free text or populated with the tools you actually support, that urgency levels are defined consistently so reporters do not overstate, and that anonymous submissions are allowed if your culture values that. Store feedback with access limited to the product or operations team, explain how and when reporters will hear back, and do not ask for passwords, sensitive system credentials, or personal data beyond an optional contact email.

## Tips

* Submit one topic per form so each issue or idea can be tracked and closed separately.
* For bugs, include a screenshot reference or error message text in the detailed feedback — it shortens investigation time.
* Use the urgency field to reflect impact, not frustration; a well-calibrated urgency helps the team prioritize fairly.
