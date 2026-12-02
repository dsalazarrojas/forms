# Freelance Hourly Rate Calculator — Help Guide

## Purpose

This worksheet gathers the numbers needed to calculate an hourly rate that actually supports you, instead of one picked by copying a competitor. It is used by freelancers, contractors, consultants, educators, and small business owners setting their first rate or raising an old one. You enter what you charge today, how you bill, how many hours you can realistically invoice each week, and the weekly income you need. The calculator then derives your sustainable hourly rate, rounded the way you prefer.

## How To Complete This Form

1. Enter your name or business name so the worksheet is identifiable.
2. Pick the category that best describes your work; add details if you chose "Other".
3. Describe your services in one line — context changes what a market will bear.
4. Enter your current hourly rate (0 if you haven't set one) and how you usually bill.
5. Give your realistic billable hours per week: hours invoiced, not hours worked.
6. Enter the weekly income you need to hit your goals before taxes.
7. Choose the currency and how the final calculated rate should be rounded.
8. Note any costs or circumstances — software, insurance, taxes — that should push the rate up.

## Field-by-Field Explanation

* **Your Name or Business Name** (`form_title`, text, required): Identifies whose calculation this is.
* **Which Best Describes You?** (`category`, select_one, required): Freelancer, contractor, consultant, educator, nonprofit, small business owner, or other.
* **What Services Do You Offer?** (`description`, text, optional): One line describing your work for context.
* **Current Hourly Rate** (`hourly_rate`, number, required): Your rate today, or 0 if none yet — the calculator measures the gap.
* **How Do You Usually Bill?** (`rate_interval`, select_one, optional): Hourly, daily, per project, monthly retainer, or not billing yet. Project-billers need this baseline most.
* **Realistic Billable Hours per Week** (`weekly_hours`, number, required): Invoiced hours only. Overestimating here is the #1 reason calculated rates come out too low.
* **Weekly Income Goal** (`weekly_rate`, number, required): What you need to take home each week, before tax set-asides.
* **Currency** (`weekly_rate_currency`, select_one, required): USD, EUR, or GBP — applies to every figure on the sheet.
* **Round the Final Rate** (`weekly_rate_rounding`, select_one, required): Up protects margin; nearest looks cleaner to clients.
* **Notes on Costs or Context** (`hourly_rate_notes`, text, optional): Business expenses, insurance, or tax situations worth factoring in.
* **Other Category Details** (`category_other`, text, optional): Required follow-up only if you selected "Other".

## Tips

* Be honest about billable hours — 25 invoiced hours is typical for a full-time freelancer, not 40.
* Revisit this worksheet after any big change: new dependents, a rent increase, or a shift to retainers all move the number.
* If the calculated rate feels scarily high, that's the point — it's showing what underpricing has been costing you.

## Before publishing

* The output of this calculator is a planning estimate based entirely on the numbers entered — present it as such, not as financial advice or a guaranteed market rate.
* Tax and expense realities differ by country and structure (sole trader vs. LLC vs. nonprofit); pair results with a recommendation to confirm specifics with a local accountant rather than baking tax math into the tool.
* This form collects no payment data; decide whether submissions are stored at all, and say so on the page if they are.
* If "Other" is chosen but left blank, treat the result as generic — consider making `category_other` conditionally required in your workflow before relying on segment-specific advice.
