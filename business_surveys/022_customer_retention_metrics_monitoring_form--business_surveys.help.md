# Customer Retention Metrics Monitoring Form - Help Guide

## Purpose
This form records the retention numbers for one reporting period: retention and churn rates, overall satisfaction, NPS, what acquisition and retention efforts cost, which customer segments were tracked, and why customers left. It is completed by marketing, customer success, or analytics staff on a monthly or quarterly cadence. The submissions build a time series leadership can use to see whether loyalty initiatives are working before budgets are renewed.

## How To Complete This Form
1. Start with the reporting period and the segments these figures cover, so the numbers are unambiguous.
2. Enter the core metrics: retention rate, churn rate, satisfaction level, and NPS if you surveyed this period.
3. Add cost figures in your standard reporting currency, plus the primary acquisition channel and referral source if relevant.
4. Use the trend notes to explain anything unusual, and include your contact details if reviewers may need to ask questions.

## Field-by-Field Explanation

* **Customer Retention Rate** (`customer_retention_rates`, number, required): Percentage of customers retained this period (0-100). Use whatever definition your team standardizes on and keep it consistent across periods.
* **Overall Customer Satisfaction** (`customer_satisfaction`, select_one, optional): The dominant satisfaction level among customers this period, from very satisfied to very dissatisfied.
* **Net Promoter Score** (`net_promoter_score`, number, optional): Your latest NPS derived from the standard 0-10 recommendation question; enter it only if you ran a survey this period.
* **Customer Acquisition Cost** (`customer_acquisition_costs`, number, optional): Total spend to acquire new customers this period, in your reporting currency.
* **Customer Retention Cost** (`customer_retention_costs`, number, optional): Total spend on retention work - loyalty programs, win-back campaigns, account management time.
* **Customer Satisfaction Spend** (`customer_satisfaction_costs`, number, optional): Spend on support and service improvements tied to satisfaction goals.
* **Notes on Retention Trends** (`retention_rates`, text, optional): What changed and why - product releases, price changes, competitor moves, or seasonality.
* **Customer Segments Tracked** (`customer_segment`, select_multiple, required): Every segment these metrics cover: new, repeat, VIP/high-value, at-risk, or lapsed customers.
* **Other Segment** (`customer_segment_other`, text, optional): Name the segment here if none of the listed ones match.
* **Reporting Period** (`customer_segment_other_description`, text, required): The exact time range covered, such as "Q3 2026" or "August 2026".
* **Submitter Email** (`email`, email, optional): Email of the person submitting these metrics, used for follow-up questions.
* **Submitter Phone** (`phone`, text, optional): Optional phone number for urgent clarification of unusual figures.
* **Primary Acquisition Channel** (`customer_acquisition_channel`, select_one, optional): The channel that brought in the most new customers this period.
* **Main Referral Source** (`customer_referral_source`, text, optional): If referrals led, name the partner, program, or campaign behind them.
* **Main Reason Customers Left** (`customer_referral_source_description`, text, optional): The most common churn reason reported this period - price, product gaps, service issues, or something else.
* **Customer Churn Rate** (`customer_retention_metrics_monitoring_form_16`, number, optional): Percentage of customers lost this period (0-100), using the same customer count basis as your retention rate.

## Before Publishing
- Agree on metric definitions before collecting: retention percentage is calculated differently (customer count vs revenue, cohort vs point-in-time) and mixing definitions makes the time series worthless.
- Keep currency and period conventions consistent across submissions; note any exception in the trend notes.
- These figures are self-reported operational estimates, not audited financials - do not present them as such.
- Do not include individual customers' names, account details, or contact information in any free-text field; report at segment level only.
