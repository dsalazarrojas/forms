# Real Estate Client Onboarding Form — Help Guide

## Purpose

This form registers a new real estate client with an agency. The client provides their contact details, what they want to do (buy, sell, or rent), the property types and areas they are interested in, their budget, and their timeline. An agent uses the responses to assign the right listing specialist and prepare the initial search or listing paperwork before the first consultation.

## How To Complete This Form

1. Enter your full name and the email address you check most often — these are required so the agency can open your file.
2. Choose your preferred contact method (email, phone, or mail) so your agent reaches you the way you like.
3. Select your main goal from **What Are You Looking To Do?** so the right agent is assigned.
4. If you know what you are looking for, select the property types, price range, and neighborhoods that interest you.
5. Pick an intended timeline so the agent can set expectations and pace the search.
6. Review your answers, then submit. Your agent will reach out using your preferred contact method.

## Field-by-Field Explanation

* **Client Full Name** (`full_name`, text, required): Your full legal name, used to open your client file.
* **Email Address** (`email_address`, email, required): The inbox where your paperwork and updates will be sent.
* **Phone Number** (`phone_number`, text, optional): A number where your agent can call you, including area code.
* **Preferred Contact Method** (`contact_method`, select_one, required): How you want your agent to reach you — email, phone, or mail.
* **What Are You Looking To Do?** (`client_goal`, select_one, required): Your main goal, used to route you to the correct type of support.
* **Property Types Of Interest** (`property_type`, select_multiple, optional): Every type of property you are considering, from single-family homes to land.
* **Target Price Range** (`price_range`, text, optional): The approximate budget you are working with, e.g. 300k - 450k.
* **Preferred Areas Or Neighborhoods** (`preferred_areas`, text, optional): The neighborhoods or cities where you want to search.
* **Intended Timeline** (`timeline`, select_one, optional): How soon you hope to buy, sell, or rent so the agent can plan.
* **Additional Notes** (`additional_notes`, text, optional): Anything else your agent should know about your situation.

## Before Publishing

* Review the **Property Types Of Interest** options against the listings your agency actually carries — add or remove types so the list matches your local market.
* Decide whether contact details should be validated (email format is enforced by the field type) and whether a phone number should be required for showing appointment follow-up.
* Confirm the **What Are You Looking To Do?** routing is correct for your agency, so buyers, sellers, and renters each reach the right team.
* Check your privacy and data-retention policy for storing prospective client contact information, and make sure the form's collection notice matches it.
* Test a sample submission end to end to confirm the onboarding email lands in the right agent's inbox.
