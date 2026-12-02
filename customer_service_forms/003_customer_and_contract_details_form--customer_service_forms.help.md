# Customer and Contract Details Form — Help Guide

## Purpose

Create a reliable customer and contract handoff record so service teams know who owns the account, what was agreed, and what needs attention.

## What it collects

The template contains 13 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use during onboarding, renewal preparation, or an internal account transfer where commercial and support context must stay together.

## Field guide

- **Customer or company name** (`customer_name`): Use the legal or billing name used in the contract. Type: `text`; required.
- **Primary contact name** (`primary_contact`): Enter the person responsible for day-to-day coordination. Type: `text`; required.
- **Primary contact email** (`contact_email`): Use a business address when available. Type: `email`; required.
- **Primary contact phone** (`contact_phone`): Include country and area code. Type: `text`; optional.
- **Contract reference** (`contract_reference`): Enter the contract number, CRM deal ID, or shared document link. Type: `text`; required.
- **Service category** (`service_category`): Select the main service covered by this contract. Type: `select_one`; required. Choices: Professional services, Managed service, Software subscription, Support, Other.
- **Contract start date** (`contract_start`): Enter the effective start date. Type: `date`; required.
- **Contract end or renewal date** (`contract_end`): Enter the next date requiring action. Type: `date`; required.
- **Internal account owner** (`account_owner`): Enter the person accountable for this relationship. Type: `text`; required.
- **Support tier** (`support_tier`): Choose the response and service level in the agreement. Type: `select_one`; required. Choices: Standard, Priority, Premium, Not specified.
- **Renewal status** (`renewal_status`): Choose the current commercial status. Type: `select_one`; required. Choices: New contract, Active, Renewal due, Under negotiation, Ending.
- **Current request or handoff summary** (`primary_request`): State what the receiving team needs to do next and by when. Type: `text`; required.
- **Preferred contact channel** (`preferred_contact`): Choose the customer's documented preference. Type: `select_one`; optional. Choices: Email, Phone, Video meeting, Customer portal.

## Before publishing

- Align service tiers and renewal statuses with your CRM terminology.
- Avoid collecting full payment credentials or secrets in free-text fields.
- Confirm which team owns contract-document storage and access control.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
