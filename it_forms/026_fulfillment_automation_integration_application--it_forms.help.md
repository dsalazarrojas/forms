# Fulfillment Automation Integration Application - Help Guide

## Purpose
This form is used to apply for a new fulfillment automation integration: connecting an ecommerce brand or store to a fulfillment vendor, warehouse system, or logistics platform. It collects who is requesting the integration, the brand and company involved, the vendor to connect to, the type of integration needed, how the systems should behave once connected, and the authentication method. The integration team uses this information to scope the work, confirm feasibility, and plan the connection.

## How To Complete This Form
1. Enter your name and work email so the integration team can reach you about this request.
2. Give your company name and the ecommerce brand or store that will use the integration.
3. Name the vendor, warehouse system, or logistics platform you want to connect to.
4. Select the integration type (order sync, inventory sync, shipping and tracking, returns management, multi-system data sync, or other).
5. Describe in plain words what the integration should do and what data must stay in sync.
6. Provide the vendor's API documentation or endpoint URL if you have it.
7. Select the authentication method the vendor uses (API key, OAuth, basic auth, not sure yet, or other).
8. Add any additional details and the dates: the request date and, if you have a target, the preferred go-live date.

## Field-by-Field Explanation

* **Your Name**: text, required. The person requesting the integration.
* **Your Work Email**: email, required. Where updates about the request are sent.
* **Company Name**: text, required. The company that owns the brand or stores being connected.
* **Ecommerce Brand**: text, required. The brand or online store that will use the integration.
* **Vendor or Platform to Connect**: text, required. The fulfillment provider, warehouse system, or logistics platform.
* **Integration Type**: select_one, required. The kind of connection requested.
* **What Should This Integration Do?**: textarea, required. The workflow and data-sync requirements.
* **API Documentation or Endpoint URL**: text, optional. A link to the vendor's API docs or endpoint.
* **Authentication Method**: select_one, required. How the integration will authenticate with the vendor system.
* **Account Username (Optional)**: text, optional. The vendor account username if you have it. Never enter passwords in this form.
* **Additional Details**: textarea, optional. Volume estimates, deadlines, or anything else the team should know.
* **Request Date**: date, required. Today's date.
* **Preferred Go-Live Date**: date, optional. A target date for going live, if you have one.

## Before Publishing
- Never collect passwords, API keys, or other secrets through this form. The username field says not to enter passwords, and any live version should route credentials through a secure channel (such as a password vault or an authorized technician) rather than in free-text answers.
- This form is a request and does not guarantee that an integration will be built. Do not present it as a commitment that any vendor connection will be completed by a specific date.
- Confirm the authentication methods offered here match what the vendors you work with actually support, and review each request for compatibility before promising a go-live date.
- Requests may contain business details about the brand's systems and volumes; limit who can view submissions and treat the information as commercially sensitive if needed.
