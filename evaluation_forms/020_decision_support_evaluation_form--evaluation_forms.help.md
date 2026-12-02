# Decision Support Process Evaluation Form - Help Guide

## Purpose
This form is completed by employees after a significant business decision has been made, such as a vendor selection, budget approval, or organizational change. It captures how well the surrounding decision-support work performed: which analysts, tools, briefings, or committees were involved, how much support each person received, and what impact it had on the final outcome. Responses also record the practical details reviewers need for follow-up, including stakeholders involved, the steps taken, and recommendations for the next decision cycle. Team leads and the operations team use the results to strengthen the organization's decision-support playbook before the next major decision.

## How To Complete This Form
Fill in each field based on your own experience with the decision. Three fields are required — the level of support you received, your overall assessment, and your 1–10 rating — while everything else is optional. If a question doesn't apply to your situation, skip it rather than guessing.

## Field-by-Field Explanation

* **Which Decision Support Process Was Used**
	+ (`decision_support_process_used`, text, optional): Name the framework, tool, or group that supported the decision, such as a data analytics review, steering committee briefing, or outside consultant recommendation.
* **How the Support Process Was Run**
	+ (`decision_process_description`, text, optional): Describe how the support actually unfolded, including key meetings, analyses, reports, or handoffs between teams.
* **Level of Support You Received** *(required)*
	+ (`decision_support_level`, select_one, required): Select how much decision support you personally received, where:
		- High: You got substantial hands-on help or analysis.
		- Medium: You got some useful support but with gaps.
		- Low: You were left to work things out mostly on your own.
* **Impact of the Support on Your Work**
	+ (`decision_support_impact`, select_multiple, optional): Select every level of impact the support had on your part of the decision. Choose more than one if different pieces of support affected you differently.
		- High: Clearly changed what you did or recommended.
		- Medium: Helped somewhat but was not decisive.
		- Low: Barely made a difference to your work.
* **Steps Taken to Reach the Decision**
	+ (`decision_making_process`, text, optional): Outline the main steps from first request to final call, so reviewers can see where support helped or slowed things down.
* **Stakeholders Involved**
	+ (`stakeholders_involved`, text, optional): List the people, roles, departments, or external parties who took part in or were affected by the decision.
* **Decision Outcome Summary**
	+ (`decision_outcome`, text, optional): Summarize what was finally decided and whether it is being implemented as planned.
* **About This Evaluation**
	+ (`evaluation_form`, note, optional): A reminder shown on the form itself: your answers go to the operations team, who use them to improve how decision support is delivered before the next major decision cycle.
* **Overall Assessment of the Support** *(required)*
	+ (`evaluation_outcome`, select_one, required): Rate the decision support you received overall, where:
		- Very Good: The support was timely, relevant, and directly useful.
		- Good: The support helped, with minor gaps.
		- Fair: The support partially met your needs.
		- Poor: The support did not help you reach the decision.
* **Recommendations for Improvement**
	+ (`recommendations_for_improvement`, text, optional): Suggest one or two concrete changes that would have made the support more useful, faster, or clearer.
* **Additional Comments on the Decision**
	+ (`additional_comments`, text, optional): Add anything else about the decision itself or its circumstances that reviewers should know.
* **Feedback on This Evaluation Form**
	+ (`evaluation_form_comments`, text, optional): Tell us if any question was confusing or missing, so we can improve the form itself.
* **Time Spent Completing This Evaluation (Minutes)**
	+ (`evaluation_process_time`, number, optional): Enter roughly how many minutes it took you to fill out this form.
* **Overall Rating (1-10)** *(required)*
	+ (`evaluation_process_rating`, number, required): Give the decision support process a score from 1 (not useful at all) to 10 (extremely useful).
* **Form Version**
	+ (`evaluation_form_version`, text, optional): Enter the version shown on the form cover page, for example 2026-v1, so results stay comparable across cycles.

## Tips
- Answer soon after the decision is finalized, while details are still fresh.
- Be specific in the narrative fields — "the analyst briefing arrived two days late" is far more actionable than "support was slow."
- Use the feedback field at the end to flag confusing questions; that input shapes the next version of this form.

## Before Publishing
This form evaluates internal business processes only. Do not present it as an audit, compliance review, or performance appraisal — it is a voluntary improvement tool, and saying otherwise in your announcement could create expectations HR or legal have not signed off on. Before sharing the link, confirm which mailbox or team receives submissions and agree on how results will be summarized back to participants. If the decision being evaluated involves sensitive matters such as personnel, legal, or M&A topics, route responses through an anonymous channel or add a confidentiality notice. Finally, update the Form Version label whenever you revise the questions so responses remain comparable across decision cycles.
