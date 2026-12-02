# Data Bundle Feedback Survey - Help Guide

## Purpose
This survey collects customer feedback on data bundles so the product team can understand what works, what frustrates users, and what to change next. Customers who have used a data bundle complete it to rate their satisfaction, speed, coverage, and value for money, and to report the issues they have experienced. It gathers contact details for follow-up, ratings on several aspects of the bundle, issue types, and open-ended suggestions.

## How To Complete This Form
To complete this form, follow these steps:

1.  Enter your name and email address in the first two fields.
2.  Share your overall experience in "Overall Feedback" and rate your satisfaction from 1 to 5.
3.  Rate data speed, coverage, and value for money on the 1-to-10 scales if you have an opinion on each.
4.  Select whether you would recommend the bundle and explain your reason.
5.  In "Issues Experienced," select every issue you have run into, or leave it blank if you have not had any.
6.  Add suggested improvements and any additional comments, then optionally record the date, time, and time zone of your typical usage.

## Field-by-Field Explanation

* **Customer Name** (`customer_name`, text, required): Your name, so the team can follow up if your feedback needs clarification.
* **Email Address** (`email`, email, required): Your email for follow-up. You will only be contacted about your feedback.
* **Overall Feedback** (`feedback`, note, required): Your overall experience with data bundles, including what you like and what could be better.
* **Satisfaction Rating** (`satisfaction`, number, required): Overall satisfaction from 1 (very dissatisfied) to 5 (very satisfied).
* **Data Speed Rating** (`speed_rating`, number, optional): Perceived data speeds from 1 to 10.
* **Coverage Rating** (`coverage_rating`, number, optional): Perceived network coverage from 1 to 10.
* **Value for Money Rating** (`value_rating`, number, optional): Perceived value relative to price from 1 to 10.
* **Would You Recommend?** (`recommended`, select_one, required): Yes, No, or Not sure.
* **Reason for Recommendation** (`recommend_reason`, text, optional): Why you would or would not recommend the bundle.
* **Issues Experienced** (`issues`, select_multiple, optional): Every issue you have faced, such as slow speeds, patchy coverage, or billing errors. Blank if none.
* **Suggested Improvements** (`improvement`, text, optional): Changes that would improve your experience.
* **Additional Comments** (`additional_comments`, text, optional): Anything else you want the team to know.
* **Experience Date** (`date`, date, optional): When you most recently used the bundle or experienced the issue.
* **Experience Time** (`time`, time, optional): The time of day you typically use the bundle.
* **Time Zone** (`time_zone`, select_one, optional): Your time zone, so usage times are interpreted correctly.

## Before publishing
This survey collects personal data (name and email), so publish it with a short privacy notice stating how the information will be used and stored, and make clear that providing an email is for follow-up about the feedback only. Do not promise incentives or price changes in the survey unless those are actually approved, and do not imply that individual answers will change anyone's service. Before going live, confirm the issue types in "Issues Experienced" match the categories your customer support team actually tracks, and decide whether the time-zone list covers your customer base — if you operate in only one region, you can replace it with your local time zones.
