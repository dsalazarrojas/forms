# Telecom Network Coverage Satisfaction Survey — Help Guide

## Purpose

This survey collects honest feedback from customers about network coverage, billing, and support, so we know where the service is falling short and where to invest next. It is completed by current customers after they have used the service for a while — there are no right answers, and every question is optional so you can skip anything you would rather not answer. If you leave your contact details, we may follow up on specific problems you describe.

## How To Complete This Form

1. Rate coverage for the places you actually spend time, then tick every service and location where you have noticed problems.
2. Tell us which call, data, and billing problems you have experienced in the last few months.
3. Answer the value, support, and overall-experience questions based on your recent experience.
4. Add a specific example in the comments box if you can, and leave your email or phone number only if you want a follow-up.

## Field-by-Field Explanation

* **Coverage Where You Need It** (`network_coverage`, `select_one`, **optional**): How well the network covers the places you actually go, from Excellent to Poor.
* **Services Most Affected** (`telecom_network_coverage`, `select_multiple`, **optional**): Which services have given you trouble recently — mobile calls, mobile data, texting, home internet, or roaming abroad.
* **Where Coverage Is Weakest For You** (`coverage_area`, `select_multiple`, **optional**): The locations where signal is weak or unreliable: home, work, on the road, rural areas, inside large buildings, or everywhere.
* **Call And Data Problems Experienced** (`communication_issues`, `select_multiple`, **optional**): Dropped calls, poor call quality, slow data, no indoor signal, or delayed texts over the last three months.
* **Billing Problems Experienced** (`billing_issues`, `select_multiple`, **optional**): Unexpected charges, incorrect amounts, payment failures, unclear invoice lines, or slow refunds over the last six months.
* **Price Versus Value** (`service_quality`, `select_one`, **optional**): Whether the service is worth what you pay each month.
* **Contacted Customer Support Recently** (`customer_service`, `select_one`, **optional**): Yes, No, or "Tried but could not reach anyone" — that last answer matters to us too.
* **Support Experience Rating** (`customer_support`, `select_one`, **optional**): If you did contact support, rate how it went from Very Good to Poor. Choose "Did not contact support" if that applies.
* **Overall Experience** (`overall_experience`, `select_one`, **optional**): Your bottom-line rating covering network, price, and service together.
* **Anything Else You Want Us To Know** (`feedback`, `text`, **optional**): A concrete example — where it happened, when, and what went wrong — helps our engineers far more than general comments.
* **Email Address** (`email`, `email`, **optional**): Only if you would like us to follow up on your answers. Leave blank to stay anonymous.
* **Phone Number** (`phone_number`, `text`, **optional**): Only used if you ask us to contact you about your feedback.

## Before publishing

* Decide whether the survey is anonymous in practice and say so accurately — as configured, nothing is required and contact details are optional, but confirm your form platform does not attach metadata (account numbers, IP logs) to responses before claiming anonymity anywhere.
* Set a follow-up workflow before launch: if you invite follow-ups by collecting email and phone, someone must actually triage and respond, or remove the invitation from the hints.
* Align the recall windows with your reporting cycle (three months for network issues, six months for billing) or adjust both the questions and this guide together.
* If results will be quoted in marketing or network-quality claims, add a methodology note — self-reported customer sentiment is not a measurement of network performance.
* Customize the location list (home, work, roads, rural, large buildings) to the regions and building types your customers actually encounter.
