# Customer Feedback and Inquiry Form - Help Guide

## Purpose
This form is the catch-all channel for customers to raise a question, describe an experience, or leave feedback after dealing with the business. It collects what the inquiry is about, what happened, what outcome you need, and an optional satisfaction rating. Submissions go to the customer service team, who reply using the contact details you choose to leave.

## How To Complete This Form
1. State in one line what your inquiry is about - this routes your submission to the right team.
2. Describe what happened and what you need from us; the more specific you are, the faster we can help.
3. Rate the experience and pick any statements that match it.
4. Leave an email or phone number only if you want a reply, and note the response-time expectation at the end of the form.

## Field-by-Field Explanation

* **What Is Your Inquiry About?** (`form_questions`, text, required): One line naming the topic - an order, a service visit, a billing question, or a suggestion.
* **Tell Us What Happened** (`customer_feedback`, text, optional): Your description of the experience in your own words, including dates and names of anyone you dealt with if relevant.
* **What Do You Need From Us?** (`customer_needs`, text, optional): The outcome that would resolve it for you - a reply, a fix, a refund review, or simply being heard.
* **What One Thing Would Improve Your Experience?** (`satisfaction`, text, optional): The single change that would matter most; these answers feed directly into service improvements.
* **Anything Else?** (`comments`, text, optional): Additional comments that do not fit the earlier fields.
* **Overall Satisfaction Rating** (`select_one`, select_one, optional): A five-point rating of the experience this inquiry relates to, from very satisfied to very dissatisfied.
* **Which Statements Describe Your Experience?** (`select_multiple`, select_multiple, optional): Every statement that applies - smooth and easy, staff was helpful, hard to get answers, felt slow or disorganized, would recommend.
* **Date of Interaction** (`date`, date, optional): When the experience happened, so we can locate the relevant records.
* **Approximate Time** (`time`, time, optional): Roughly when it occurred - useful for matching store visits or support calls.
* **Email Address** (`email`, email, optional): Needed only if you would like a written reply.
* **Phone Number** (`phone`, text, optional): Needed only if you prefer a call back.
* **How Your Feedback Is Used** (`note`, note): Explains where submissions go and how contact details are handled.
* **Response Time** (`note2`, note): Our target of replying within three business days when contact details are provided.

## Before Publishing
- Publish a real response commitment and staff the inbox behind this form - collecting inquiries with no owner is worse than not asking.
- Tell customers they can submit without leaving contact details; forcing an email address suppresses candid negative feedback.
- Remind respondents not to include payment card numbers, passwords, or identity documents in free-text fields; if they need to share those, direct them to a secure channel.
- If inquiry volume is high, say which topics this form covers and link dedicated channels (order tracking, technical support) so submissions land in the right place first time.
