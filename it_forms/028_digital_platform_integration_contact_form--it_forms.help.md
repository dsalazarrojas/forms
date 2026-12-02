# Digital Platform Integration Contact Form - Help Guide

## Purpose
This form connects users with the integrations team when they need to set up, change, or troubleshoot a link between two digital platforms, such as a CRM, form builder, or website. Anyone who manages a platform connection uses it to describe the request so the team can act without a long email thread. The details you provide help the team reproduce and resolve the issue faster.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your name, email, and organization so the team knows who submitted the request.
2. Choose the type of request and name the two platforms involved.
3. Describe the issue or request, including what you expected versus what happened.
4. Set a priority and preferred contact method, then review before submitting.

## Field-by-Field Explanation
* **Your Name** (`id: 1`, `type: text`, required: yes): Your full name so we know who to respond to.
* **Email Address** (`id: 2`, `type: email`, required: yes): An address you check regularly for updates about your request.
* **Company or Organization** (`id: 3`, `type: text`, required: no): The organization the integration belongs to.
* **Integration Type** (`id: 4`, `type: select_one`, required: yes): Whether you need a new integration, troubleshooting, or a change.
* **Source Platform** (`id: 5`, `type: text`, required: yes): The platform the data comes from.
* **Target Platform** (`id: 6`, `type: text`, required: yes): The platform the data should be sent to.
* **Describe the Issue or Request** (`id: 7`, `type: text`, required: yes): What you are trying to accomplish or what is not working.
* **Expected vs. Actual Behavior** (`id: 8`, `type: text`, required: no): What you expected and what happened instead.
* **Error Messages or Logs** (`id: 9`, `type: text`, required: no): Any error text you saw. Do not paste passwords or API keys.
* **Priority** (`id: 10`, `type: select_one`, required: no): How urgent the request is for your team.
* **Preferred Contact Method** (`id: 11`, `type: select_one`, required: no): How you prefer to be reached.
* **Additional Notes** (`id: 12`, `type: text`, required: no): Anything else that could help resolve the request.

## Tips
* Name both platforms exactly as they appear in your account, including version if you know it.
* Screenshots or error text speed up diagnosis, but never include login credentials or API keys in this form.
* Clear descriptions of expected versus actual behavior help the team reproduce the problem.

## Before publishing
Add a short response-time expectation so submitters know when to expect a reply, and make clear that urgent technical emergencies should use your incident line rather than this form. State that users should never submit passwords, tokens, or API keys through the form, and confirm how submitted contact details and request descriptions will be stored. Route submissions to the team that actually manages platform integrations so nothing sits unassigned.
