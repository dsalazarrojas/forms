# Weekly Retail Performance Report — Help Guide

## Purpose

Capture a consistent weekly snapshot of retail store performance for store managers and district supervisors. The form collects sales and target figures, transaction counts, returns, labor hours, and estimated foot traffic, plus qualitative notes on top sellers, stockouts, and operational issues. Managers complete it at the end of each reporting week so store reviews and cross-location trend comparisons all start from the same data.

## What it collects

The template contains 14 focused fields. Required questions cover the facts needed to act on a submission; optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders.

## When to use it

Use at the end of each reporting week for store review meetings and trend analysis across comparable locations.

## Field guide

- **Store name or ID** (`store_id`): Use the standard identifier from your reporting system. Type: `text`; required.
- **Week ending** (`week_ending`): Choose the final day included in this report. Type: `date`; required.
- **Prepared by** (`manager_name`): Enter the manager responsible for this report. Type: `text`; required.
- **Net sales** (`net_sales`): Enter sales after discounts and returns, using your standard currency. Type: `decimal`; required.
- **Transactions** (`transaction_count`): Enter the number of completed customer transactions. Type: `integer`; required.
- **Sales target** (`sales_target`): Enter the approved target for the same reporting period. Type: `decimal`; required.
- **Returns total** (`returns_total`): Enter the value of returns processed during the week. Type: `decimal`; required.
- **Labor hours** (`labor_hours`): Enter total worked hours for store staff. Type: `decimal`; required.
- **Estimated foot traffic** (`foot_traffic`): Enter the counter total or best documented estimate. Type: `integer`; optional.
- **Top-selling product or category** (`top_product`): Include a product name, SKU, or category and why it performed well. Type: `text`; optional.
- **Important stockouts** (`stockouts`): List unavailable items that affected sales, or enter none. Type: `text`; optional.
- **Operational issues** (`operational_issues`): Describe staffing, equipment, merchandising, or customer-service issues. Type: `text`; optional.
- **Actions for next week** (`actions_next_week`): List specific actions, owners, and expected outcomes. Type: `text`; required.
- **Review status** (`review_status`): Indicate whether the figures have been checked. Type: `select_one`; required. Choices: Draft, Manager reviewed, Final.

## Before publishing

- Define whether monetary fields are gross, net, tax-inclusive, or tax-exclusive.
- Use the same week-ending convention and currency across locations.
- Connect submission IDs to your reporting system before aggregating results.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
