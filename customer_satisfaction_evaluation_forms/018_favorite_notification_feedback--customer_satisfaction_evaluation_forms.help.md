# App Notification Feedback Survey - Help Guide

## Purpose

This survey collects feedback on the notifications our app sends you - delivery updates, reminders, promotions, security alerts, and newsletters. It is filled out by app users whenever a notification is particularly useful or particularly annoying. Your rating and comments tell the product team which notifications to keep, retime, or retire.

## How To Complete This Form

1. Choose which type of notification your feedback is about.
2. Rate how helpful that notification is from 1 to 5.
3. Add specifics in the comment fields - a recent example is worth more than a general impression.
4. Leave your email only if you want a reply; otherwise submit anonymously.

## Field-by-Field Explanation

* **Which Notification Are You Rating** (`notification_type`, select_one, required): The notification category your feedback covers, such as order updates or promotions.
* **How You Receive It** (`delivery_channel`, select_one, optional): Push, email, SMS, or in-app - timing problems are often channel-specific.
* **What You Like Most** (`favorite`, select_one, optional): The best thing about this notification: timing, clarity, speed of action, or control over it.
* **Overall Satisfaction Rating** (`rating`, number, required): 1 means very unhelpful, 5 means very helpful.
* **What Worked Or Did Not Work** (`feedback`, text, optional): A concrete recent example, for example "the delivery alert arrived after the package did."
* **One Change You Would Make** (`suggestion`, text, optional): The single improvement that would matter most to you.
* **Date Of The Notification** (`date`, date, optional): Roughly when you received it, so we can match your feedback to what was sent that day.
* **Email Address** (`email`, email, optional): Only if you want a reply. Skip it to stay anonymous.
* **May We Follow Up** (`follow_up`, select_one, optional): Whether the product team may contact you about your answers.
* **How Your Answers Are Used** (`note`, note, optional): Explains that results are reviewed in aggregate and individual answers are read only when follow-up is requested.

## Tips

* Rate each notification type in a separate submission rather than mixing several into one answer.
* Specific examples ("arrived 3 hours late") are far more actionable than "it's slow".
* If a notification feels like spam, say so plainly - volume complaints drive real changes.

## Before publishing

* Make sure the notification types listed actually match what your product currently sends - stale option lists generate junk data, so review them every release cycle.
* Decide and state whether submissions without an email are truly anonymous before claiming anonymity anywhere on the page.
* If you promise follow-ups, publish who replies and within what timeframe (for example "a team member responds within 3 business days"), then staff accordingly.
* After editing fields, regenerate the Excel export from this yaml so the spreadsheet matches the live form.
