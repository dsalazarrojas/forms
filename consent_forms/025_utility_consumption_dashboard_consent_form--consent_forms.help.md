# Utility Usage Dashboard Access Consent Form - Help Guide

## Purpose

This form lets a resident decide whether their household's utility usage may be displayed on the building's resident dashboard, and exactly how that data may be used. Property management uses the signed result to configure dashboard access, anonymized comparisons, and optional monthly summaries for each unit. It collects your access decision, data-use choices, contact details, and the date you consented.

## How To Complete This Form

1. Choose **Dashboard Access** - grant access to your usage dashboard, or select "No access."
2. If you granted access, select in **What May Be Shown and Analyzed** every use you agree to: electricity display, gas and water display, anonymized building-wide comparisons, and monthly email summaries.
3. Enter your **Email Address** - we use it for your login invite and any summaries you requested.
4. Add a **Phone Number** only if the property office may call you about your account.
5. Enter the **Consent Date** (and **Consent Time** if you want a precise record).
6. Read **What You Are Consenting To** so you know how to change or withdraw your choices later.
7. Optionally pick an **Energy Program Interest** if you'd like information about a utility program.

## Field-by-Field Explanation

* **Dashboard Access** (`resident_permission`, select_one, required): Whether your utility usage appears on the resident dashboard at all.
* **What May Be Shown and Analyzed** (`display_and_analyze_utility_usage_data`, select_multiple, conditional): Each use of your data you approve - electricity display, gas and water display, anonymized building-wide comparisons, monthly email summaries.
* **Email Address** (`email_address`, email, required): Used for your dashboard login invite and any summaries you requested.
* **Phone Number** (`phone_number`, text, optional): Only used if the property office needs to reach you about your account.
* **Consent Date** (`date`, date, required): The date you sign this consent.
* **Consent Time** (`time`, time, optional): The time you signed, for a precise record.
* **What You Are Consenting To** (`note`, note): Explains the scope of this consent and that you can withdraw it in writing at any time.
* **Energy Program Interest** (`energy_programs`, select_one, optional): A utility or energy program you would like information about (None, Comcast XOOM, ComEd).

## Before Publishing

* Dashboard figures are informational only and are estimates from meter readings - they may differ from your official utility bills, which always come from your provider.
* Your choices control what is shown: selecting only electricity display keeps gas and water off the dashboard, and anonymized comparisons never show your unit's identity to neighbors.
* You can withdraw or narrow this consent at any time by notifying the property office in writing; withdrawal stops future display but cannot remove summaries already emailed to you.
* Selecting an energy program interest only requests information - it does not enroll you in any program or authorize a switch of your utility provider.
