# Risk And Opportunity Assessment Form - Help Guide

## Purpose
This form documents a single risk or opportunity so your organization can decide how to respond. Risk owners, project managers, and team leads complete it to describe the event, rate its impact and likelihood, and capture an action plan with an owner and target date. The completed assessments feed your risk register and management reviews, helping leadership prioritize what to address first.

## How To Complete This Form
To complete this form, follow these steps:

1. Give the assessment a short descriptive title and select its category.
2. Describe the risk or opportunity and whether you are assessing a risk or an opportunity.
3. Rate the impact and likelihood using the scales provided.
4. Describe the actions to mitigate the risk or pursue the opportunity.
5. Name the owner responsible for the actions and set a target date.
6. Add any optional comments, then enter who completed the assessment and the date.

## Field-by-Field Explanation

* **Assessment Title** (assessment_title, `text`, required): A short name so the entry is easy to find later, such as "Q3 supply chain risk".
* **Category** (category, `select_one`, required): The business area the item belongs to, such as Finance, Operations, or Information Technology.
* **Description** (description, `text`, required): A clear explanation of the risk or opportunity and why it matters.
* **Is This a Risk or an Opportunity?** (risk_or_opportunity, `select_one`, required): Whether you are assessing a potential threat (risk) or a potential benefit (opportunity).
* **Impact** (impact, `select_one`, required): The potential effect if the event occurs. Use "Critical" for events that could seriously harm the organization.
* **Likelihood** (likelihood, `select_one`, required): How likely the event is to occur. Use "Certain" when it is expected to happen.
* **Mitigation or Action Plan** (mitigation_actions, `text`, required): The steps to reduce a risk or capture an opportunity. Be concrete about what will be done.
* **Owner** (owner, `text`, required): The person accountable for completing the actions.
* **Target Date** (target_date, `date`, optional): When the actions should be finished.
* **Risk Comments** (risk_comments, `note`, optional): Additional context on the risk assessment, such as dependencies or constraints.
* **Opportunity Comments** (opportunity_comments, `note`, optional): Additional context on the opportunity assessment, such as expected value or effort.
* **Assessed By** (assessed_by, `text`, required): The person who completed the assessment.
* **Assessment Date** (assessment_date, `date`, required): When the assessment was completed.

## Tips
* Rate impact and likelihood independently, then let your organization's scoring rules combine them into a priority.
* One item per submission keeps the risk register clean; if a second risk appears while describing one, start a new assessment.
* Make the action plan specific enough that the owner knows exactly what is expected.
* Review the assessment again after actions are complete to see whether the residual risk has changed.

## Before publishing
* This is a general risk-assessment template and is not a substitute for a regulated risk framework your industry may require (such as ISO 31000, financial, or safety regulations). Check your organization's risk policy before use.
* If the form collects safety or financial information, confirm that storage and access follow your organization's data handling rules.
* The impact and likelihood ratings are judgment calls; make sure your team agrees on a consistent scoring scale before rolling this out.
* Consider whether submissions should feed an existing risk register or dashboard, and plan how the assessed items will be reviewed and updated over time.
