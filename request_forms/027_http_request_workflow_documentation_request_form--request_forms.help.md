# HTTP Request Workflow Documentation Request - Help Guide

## Purpose
This form lets engineers, product managers, and QA teams request documentation for an HTTP-based workflow or API endpoint. It captures who is asking, which service and endpoint needs documenting, what type of documentation is required, and how urgently it is needed so the docs team can prioritize and deliver accurate reference material.

## How To Complete This Form
Enter your contact details and the workflow or service name, specify the HTTP method and endpoint path, and check all documentation types you need. Provide a detailed description of the gap and your desired deadline, then submit. The documentation team will confirm scope and delivery format by email.

## Field-by-Field Explanation
* **Requester Name** — Your full name. Required.
* **Requester Email** — Where the completed docs will be sent. Required.
* **Team or Department** — Your project or group name.
* **Workflow or Service Name** — The API or workflow needing documentation. Required.
* **HTTP Method** — Primary method (GET, POST, etc.) or "Multiple methods." Required.
* **Endpoint URL or Path** — Full URL or path pattern if known.
* **Type of Documentation Needed** — Check all that apply: endpoint reference, auth flow, examples, error handling, diagrams, or integration guide. Required.
* **Existing Documentation Link** — URL of current docs if they exist.
* **Detailed Description** — What is missing or unclear and what the new docs should cover. Required.
* **Priority** — Urgency level from low to critical. Required.
* **Needed By Date** — Your deadline, if any.
* **Preferred Documentation Format** — Markdown, OpenAPI/Swagger, PDF, inline comments, or no preference.

## Before Publishing
Replace any placeholder endpoint examples with your real service catalog or API gateway paths, and link the form to your actual documentation request triage process. Route high and critical priority requests to an on-call docs reviewer and set a stated SLA (e.g., acknowledgement within one business day). Do not paste secrets, tokens, or production credentials into the description fields — reference a secrets manager or internal link instead. Keep the OpenAPI/Swagger option only if your team actually maintains those specs; otherwise remove it to avoid unmet expectations.

## Tips
* Be specific in the description — include example requests, expected responses, and the audience for the docs (internal vs. external consumers).
* If multiple endpoints share a workflow, submit one form per workflow and list all paths in the description.
