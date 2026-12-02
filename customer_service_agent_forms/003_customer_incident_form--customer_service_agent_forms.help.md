# Customer Incident Report — Help Guide

## Purpose

This form is how service agents log a customer incident so it can be triaged, owned, and closed properly instead of living in an inbox. It is completed by the agent who handled the contact, and records what happened, how badly the customer was affected, what was already done, and where the incident stands now. Supervisors use these records to spot repeat problems and to confirm nothing is left unresolved.

## How To Complete This Form

1. Classify the incident by type and judge its severity by customer impact.
2. Enter the customer's name, email, and when the incident actually happened.
3. Describe the facts of what happened — including any error messages word for word — and what the customer could not do because of it.
4. Record what you already did during the contact, set the current status honestly, and sign it with your name.

## Field-by-Field Explanation

* **Incident Type** (`incident_type`, `select_one`, **required**): Outage or delay, billing error, product defect, delivery problem, staff conduct concern, data or privacy concern, or other.
* **Severity** (`severity`, `select_one`, **required**): Critical (service unusable), Major (core feature affected), Minor (workaround exists), or Low (cosmetic). Judge by impact, not by the customer's tone.
* **Customer Name** (`customer_name`, `text`, **required**): The affected customer's full name.
* **Customer Email** (`customer_email`, `email`, **required**): Where status updates and the resolution confirmation will be sent.
* **Customer Phone** (`customer_phone`, `text`, **optional**): Include only if the customer asked for a call back.
* **Date Of Incident** (`incident_date`, `date`, **required**): When it happened — which may differ from when it was reported.
* **Time Of Incident** (`incident_time`, `time`, **optional**): Approximate times are fine; leave blank if unknown.
* **Reported Via** (`reported_via`, `select_one`, **required**): Phone, email, live chat, in person, or social media.
* **What Happened** (`incident_description`, `text`, **required**): The factual sequence of events, with error messages copied exactly as they appeared.
* **Impact On The Customer** (`customer_impact`, `text`, **optional**): What they could not do, lost, or missed — this drives severity reviews and compensation decisions.
* **Actions Taken During Contact** (`immediate_action`, `text`, **optional**): Checks you ran, workarounds you offered, and anything you promised the customer.
* **Current Status** (`issue_resolution`, `select_one`, **required**): Resolved during contact, escalated to tier 2, escalated to engineering/operations, awaiting customer response, or unresolved with no owner.
* **Follow-Up Needed** (`follow_up_needed`, `select_one`, **optional**): If yes, put the owner and due date in the actions field so handover is unambiguous.
* **Logged By** (`customer_service_agent`, `text`, **required**): Your name, so follow-up questions go to the person who spoke with the customer.

## Before publishing

* Align the severity labels with your actual SLA tiers before launch — escalation rules that key off these values must match what the words mean to agents.
* Route "Data Or Privacy Concern" and "Staff Conduct Concern" incidents to your privacy/HR owners automatically; those types should never sit in the general queue.
* This record holds customer personal data: restrict who can export it, and set a retention period consistent with your privacy policy.
* Define what counts as "Resolved" for reporting purposes (customer confirmed? agent judged?) so status statistics mean the same thing across teams.
* If compensation or goodwill credits are offered for incidents, note here which approver signs off — the form itself does not authorize anything.
