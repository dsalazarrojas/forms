# Customer Support Contact Form — Help Guide

## Purpose

This is the general contact form for reaching our support team, used by customers and visitors with a question, an order issue, or feedback. It collects your name, email, what the message is about, and the message itself, then routes it to the team that handles that topic. Most messages get a reply within two business days; urgent order problems are faster if you include your reference number.

## How To Complete This Form

1. Enter your name and the email you actually check.
2. Pick the topic closest to your reason for writing.
3. Write your message, including any order numbers, dates, or error text that would help us reproduce or find the problem.
4. Tell us how you prefer to be contacted, check the privacy note, and send.

## Field-by-Field Explanation

* **Your Name** (`contact_name`, `text`, **required**): The name we should use when replying.
* **Email Address** (`contact_email`, `email`, **required**): Where our reply goes. Double-check the spelling — a wrong address is the most common reason replies go missing.
* **Phone Number** (`contact_phone`, `text`, **optional**): Only needed if you would rather get a call back.
* **What Is Your Message About** (`topic`, `select_one`, **required**): General question, order or booking, billing and payments, feedback or complaint, or partnership/press. The right topic routes you to the right team.
* **Your Message** (`contact_message`, `text`, **required**): What you need, with reference numbers, dates, or exact error text included where relevant.
* **Preferred Reply Method** (`preferred_reply`, `select_one`, **optional**): Email, phone call, or no preference.
* **How We Handle Your Message** (`privacy_note`, static note): Explains who sees your message, how long it is kept (12 months), and that it is not shared outside the company.

## Before publishing

* Add spam protection (rate limiting, honeypot field, or a captcha service) before this goes live on a public page — plain contact forms are harvested within days.
* Confirm the two-business-day reply expectation in this guide matches your real staffing, or change the wording to something you can keep.
* Wire each topic option to an actual inbox or queue; a "Billing And Payments" message landing in the general mailbox defeats the routing question.
* Verify the privacy note's claims (12-month retention, no external sharing) against your actual practices before publishing.
* This template's original version contained iframe embed-configuration fields in the public schema; confirm none of that leftover configuration survives in the deployed page.
