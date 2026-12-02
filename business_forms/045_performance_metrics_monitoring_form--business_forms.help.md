# Business Performance Metrics Tracker - Help Guide

## Purpose
This form lets managers and team leads log a single performance metric so trends can be tracked over time. It is used by operations, finance, and marketing staff who need to report progress against a target. The form captures the metric name, current and target values, reporting cadence, and the owner responsible for follow-up.

## How To Complete This Form
1. Enter a clear metric name, its current value, and the target you are working toward.
2. Choose the metric category, reporting frequency, and unit of measure from the lists.
3. Add the metric owner's email, any notes explaining the result, and related performance indicators, then submit.

## Field-by-Field Explanation
* **Metric Name** (`metric_name`, text, required): Short descriptive name, for example Monthly Recurring Revenue.
* **Current Metric Value** (`metric_value`, number, required): Latest measured number.
* **Metric Category** (`metric_type`, select_one, required): Revenue, Operations, Customer Satisfaction, Marketing, or Quality Assurance.
* **Target Value** (`metric_target`, number, required): Goal for this reporting period.
* **Reporting Frequency** (`metric_frequency`, select_one, required): Daily, Weekly, Monthly, or Quarterly.
* **Unit of Measure** (`metric_unit`, select_one, required): Currency (USD), Percentage, Count, Hours, or Other.
* **Notes and Context** (`metric_note`, text, optional): Explanation for variance or data notes.
* **Metric Owner Email** (`metric_email`, email, required): Person accountable for the metric.
* **Related Performance Indicators** (`performance_indicators`, select_multiple, optional): Broader KPIs such as Financial Performance or Customer Experience.

## Before Publishing
Replace the generic metric categories and indicators with the KPIs your organization actually tracks, and tie this form to a dashboard or review meeting so entries are acted on. Confirm who can see aggregated results and whether percentage or currency values need rounding or access controls. This form records self-reported numbers — it does not validate accuracy against source systems, so add a verification step if data integrity is critical.
