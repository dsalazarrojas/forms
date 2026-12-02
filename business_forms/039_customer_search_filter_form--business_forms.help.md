# Customer Search and Filter Form

## Purpose

This form is used by sales, support, and operations staff to quickly locate customer records in an internal database. It collects search keywords alongside optional filters — such as name, email, account status, and creation date — so staff can narrow a large customer list to the exact accounts they need.

## How to Complete

1. Enter your primary keywords in **Search Query** or fill in any of the more specific fields such as **Customer Name** or **Customer ID**.
2. Use **Account Status**, **Customer Type**, and **Region** to narrow results to a particular segment.
3. Optionally set **Created From Date** and **Created To Date** to limit results to a date range.
4. Choose a **Sort Results By** option and **Results Per Page**, then run the search. Leave fields blank to return a broader result set.

## Field Guide

- **Search Query** — Main keyword search across name, ID, and company fields. Required — enter at least one search term.
- **Customer Name** — Partial or full name match; use when you know the customer's name but not their ID.
- **Customer ID** — Exact account number for a direct lookup.
- **Customer Email** — Email address search; must be a valid email format.
- **Customer Phone** — Phone number search; include area code for best results.
- **Account Status** — Filter by lifecycle stage. Choose "All Statuses" to include every account.
- **Customer Type** — Segment by Individual, Business, or Wholesale; "All Types" shows everything.
- **Region** — Filter by assigned sales territory.
- **Created From Date / Created To Date** — Date range for when the record was created; use both together for a bounded range.
- **Sort Results By** — Controls ordering of results; defaults to Relevance if left blank.
- **Results Per Page** — Controls pagination size.

## Before Publishing

Tailor the **Region**, **Customer Type**, and **Account Status** options to match the actual values in your CRM — remove any option that does not exist in your data to avoid empty result sets. This is an internal staff tool only; do not expose it on a public page without authentication, as it can reveal customer existence and contact patterns. No sensitive fields (passwords, payment details) should be added to a search form — keep those in a separate, access-controlled record view. Test the date-range logic with your backend so "From" after "To" shows a clear error instead of no results.

## Tips

- Start broad (just **Search Query**) and add filters only if too many results return.
- If you know the exact **Customer ID** or **Customer Email**, you can leave other fields blank for the fastest lookup.
