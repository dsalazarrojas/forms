# Product Quote Request Form — Help Guide

## Purpose

Prospective buyers use this form to request a quote for a product or configured service, providing the item, quantity, requirements, delivery location, and timing that sales needs to price it. Sales staff use the responses to prepare an accurate quote and follow up by email with the requester.

## What it collects

The template contains 13 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use for inbound product or configured-service inquiries before sales confirms availability, pricing, tax, freight, and terms.

## Field guide

- **Requester name** (`requester_name`): Enter the person who can confirm quote requirements. Type: `text`; required.
- **Company** (`company`): Optional: enter the purchasing organization. Type: `text`; optional.
- **Business email** (`email`): The quote or follow-up questions will be sent here. Type: `email`; required.
- **Phone number** (`phone`): Optional: enter a direct number for time-sensitive questions. Type: `text`; optional.
- **Product or service** (`product_name`): Enter the product name or describe what you need. Type: `text`; required.
- **SKU or catalog reference** (`sku`): Enter the exact item code when known. Type: `text`; optional.
- **Quantity** (`quantity`): Enter the total units required. Type: `integer`; required.
- **Configuration and requirements** (`requirements`): List size, variant, compatibility, service, warranty, or compliance needs. Type: `text`; required.
- **Delivery location** (`delivery_location`): Enter city, region, postal code, and country for freight and tax context. Type: `text`; required.
- **Needed by** (`target_date`): Choose the target delivery or project date. Type: `date`; optional.
- **Budget range** (`budget_range`): Optional: enter a range and currency to help identify suitable options. Type: `text`; optional.
- **Tax-exempt purchase** (`tax_exempt`): Choose yes only if valid documentation can be provided separately. Type: `select_one`; required. Choices: No, Yes, Not sure.
- **Additional notes** (`quote_notes`): Include purchasing process, alternatives, attachments available, or a quote reference. Type: `text`; optional.

## Before publishing

- Replace free-text product entry with catalog choices when your inventory is stable.
- State quote validity, taxes, shipping, and availability rules.
- Map field names to Salesforce or your CRM before automating lead and opportunity creation.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
