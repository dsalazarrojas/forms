# Support Interaction Quality Feedback - Help Guide

## Purpose

This survey collects your feedback on a specific support interaction: how you reached us, what the issue was, whether it got resolved, and how the agent handled it. It is sent to customers after a support case is closed. The support quality team uses answers to recognize strong agents and fix recurring problems in the process.

## How To Complete This Form

1. Add your ticket or case number if you have it, and pick the channel you used.
2. Summarize the issue you brought to support in a sentence or two.
3. Tell us where things ended: fully resolved, partially, not resolved, or still waiting.
4. Rate the interaction from 1 to 5 and add any comments.
5. Leave your name and email only if you want a supervisor to follow up.

## Field-by-Field Explanation

* **About This Survey** (`introduction`, note, optional): Explains who reads your answers and what they are used for.
* **Ticket Or Case Number** (`ticket_reference`, text, optional): The reference from your confirmation email; it lets us match feedback to the exact conversation.
* **How You Contacted Us** (`contact_method`, select_one, required): Phone, email, live chat, contact form, or social media.
* **Agent You Worked With** (`agent_name`, text, optional): The agent's name, for recognition or context.
* **What Was The Issue** (`issue_summary`, text, required): A short summary of the problem you contacted us about.
* **Was It Resolved** (`resolution_status`, select_one, required): Fully resolved, partially resolved, not resolved, or still waiting for a reply.
* **How It Was Resolved** (`resolution_description`, text, optional): What the outcome actually was, if there was one.
* **Overall Satisfaction 1 To 5** (`rating`, number, required): Your rating of the whole interaction, 1 (very dissatisfied) to 5 (very satisfied).
* **Additional Comments** (`comment`, text, optional): Anything else worth telling the quality team.
* **Your Name** (`contact_name`, text, optional): Only needed if you would like a follow-up.
* **Email Address** (`contact_email`, email, optional): Where a supervisor would reach you.

## Tips

* Rate the interaction you actually had, not the product problem itself - the product has its own feedback channels.
* If the agent set the right expectation but the outcome was still bad, say so; that distinction changes what we fix.
* Low scores with an explanation are far more useful than low scores alone.

## Before publishing

* Send this survey within a day of closing the ticket - response rates and accuracy both drop sharply after that window, so wire it to the case-closure step rather than a monthly blast.
* Never gate refunds, compensation, or case reopening on submitting this survey; keep it strictly separate from the resolution process or scores become meaningless.
* Decide whether agents can see individual responses before publishing, and say so on the page - anonymity expectations differ between phone and chat customers.
* After editing fields, regenerate the Excel export from this yaml so the spreadsheet matches the live form.
