# Retail Store Shopping Experience Survey - Help Guide

## Purpose
This survey captures how a shopping visit actually went: overall satisfaction, staff helpfulness and friendliness, product quality and selection, layout, return-policy clarity, and which services you used. It is aimed at customers who have just shopped at the store and takes about three minutes. Store managers use the results to spot staffing gaps, stock problems, and floor-layout issues location by location.

## How To Complete This Form
1. Rate your overall satisfaction first - it is the only required question.
2. Answer the staff, product, layout, and policy questions based on this specific visit.
3. Select the services you used and what communicated well; "none of these" options are there so you never have to guess.
4. Add the date and approximate time of your visit so feedback can be matched to that day's conditions.

## Field-by-Field Explanation

* **Visits This Month** (`store_visit`, number, optional): Roughly how many times you shopped here in the past month - helps separate regulars' impressions from one-time visits.
* **Overall Satisfaction** (`customer_satisfaction`, select_one, required): Your bottom-line rating of the whole visit on a five-point scale from very satisfied to very dissatisfied.
* **Staff Helpfulness** (`staff_helpfulness`, select_one, optional): How helpful staff were when you needed assistance. Choose "Did not interact with staff" if that applies.
* **Product Quality** (`product_quality`, select_one, optional): Your rating of the quality of items you purchased or examined, from excellent to poor.
* **Return Policy Clarity** (`return_policy`, select_one, optional): Whether the return policy was easy to find and understand. "Did not look for it" is a valid answer.
* **What Communicated Well** (`communication`, select_multiple, optional): Every kind of information that was clear and accurate - signage and pricing, staff explanations, website accuracy, order updates, or none.
* **Date of Visit** (`store_atm`, date, optional): The day you shopped, used to match your feedback to that day's staffing and stock situation.
* **Time of Visit** (`store_hours`, time, optional): Approximate arrival time, which helps identify busy-period problems.
* **Services Used** (`customer_service`, select_multiple, optional): Every service you used - checkout assistance, service desk, online order pickup, fitting rooms, restrooms, or none.
* **Store Layout Ease** (`store_layout`, select_one, optional): Whether the store was easy to navigate: yes, somewhat, or no.
* **Staff Friendliness** (`staff_friendly`, select_one, optional): How friendly and welcoming staff were, with a did-not-interact option.
* **Product Selection Fit** (`product_selection`, select_one, optional): Whether the store carried what you came for: yes, mostly, or no.

## Before Publishing
- Tell customers whether the survey is anonymous before they start; honest ratings depend on it, especially for staff-related questions.
- If you offer an incentive for completing the survey, keep it unconditional - never tie rewards to positive answers, and say so in the invitation.
- These answers measure customer perception, not objective service performance. Do not use them alone to discipline individual employees.
- Do not ask customers to upload receipts or enter payment details; this survey needs no personal or financial data beyond an optional visit date.
