# Customer Service Request Form - Help Guide

## Purpose
This form lets a customer contact customer support about an issue. A customer fills it out with their contact details and describes their problem, choosing the issue type, subject, and any relevant order number. The support team uses the submitted information to understand the issue and respond by the customer's preferred contact method.

## How To Complete This Form
To fill out this form, follow these steps:

1. Enter your first name, last name, and email address, plus an optional phone number.
2. Optionally enter an order number if your request relates to a specific order.
3. Choose the "Issue Type" that best describes your problem.
4. Enter a short "Subject" and a detailed "Description Of The Issue".
5. Optionally choose a "Preferred Contact Method" and set a "Priority" for your request.
6. Submit the form to send it to the support team.

## Field-by-Field Explanation

* **First Name** (`first_name`, `text`, required): Your first name.
* **Last Name** (`last_name`, `text`, required): Your last name.
* **Email Address** (`email`, `email`, required): An email address where we can reply to you about this request.
* **Phone Number** (`phone`, `text`, optional): An optional phone number so we can reach you if needed.
* **Order Number** (`order_number`, `text`, optional): Enter your order number if this request is about a specific order.
* **Issue Type** (`issue_type`, `select_one`, required): Choose the category that best describes your issue.
* **Subject** (`subject`, `text`, required): A short summary of your issue.
* **Description Of The Issue** (`message`, `text`, required): Describe your issue in detail so we can help you as quickly as possible.
* **Preferred Contact Method** (`preferred_contact`, `select_one`, optional): Choose how you would prefer us to reach you.
* **Priority** (`priority`, `select_one`, optional): Let us know how urgent this request is.

## Before Publishing
Add a privacy note explaining how you use and store customers' contact and order information. Confirm that the "Issue Type" categories match the kinds of requests your support team actually handles, and route the submitted requests to the correct team so inquiry are answered. Consider adding a note about expected response times so customers know what to expect, and make sure your current fulfillment or returns policy matches any guidance you link to from the form.
