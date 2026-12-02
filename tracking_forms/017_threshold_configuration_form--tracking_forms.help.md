# Threshold Configuration Form - Help Guide

## Purpose

This form creates a single alert rule that watches a metric and triggers a notification or automated action when a value crosses a defined limit. It is used by operations, engineering, or monitoring teams to set up practical thresholds (for example, error rates or delivery times) and by reviewers to keep alert rules documented in one place. Each submission defines one threshold, not a batch of unrelated limits.

## How To Complete This Form

1. Name the configuration and describe the metric in plain language so teammates understand what is being watched without opening a dashboard.
2. Enter the numeric threshold value, select its unit, choose the trigger condition (greater than, less than, etc.), and set how often the system should evaluate the rule.
3. Choose notification methods and list recipients, select any automated action on breach, set an effective date if needed, add context in Additional Notes, and mark the status as Active or Draft.

## Field-by-Field Explanation

* **Configuration Name** (`configuration_name`, text, required): Unique, short label for this rule (e.g., "High CPU Alert" or "Late Delivery Check").
* **Metric or Condition to Monitor** (`metric_name`, text, required): The specific metric or condition (e.g., "API error count per minute" or "average delivery time").
* **Threshold Value** (`threshold_value`, number, required): Numeric limit that triggers the rule. Enter numbers only.
* **Threshold Unit** (`threshold_unit`, select_one, required): Percent, Count, Milliseconds, Seconds, Minutes, Dollars, or Other — matches the value above.
* **Trigger Condition** (`comparison_operator`, select_one, required): When the breach fires — greater than, greater or equal, less than, less or equal, or equal to the threshold.
* **Evaluation Frequency** (`evaluation_frequency`, select_one, required): How often to check — every minute, 5 minutes, 15 minutes, hourly, or daily.
* **Notification Method** (`notification_method`, select_multiple, required): How to alert — email, SMS, Slack/Teams message, in-app notification, or webhook. Select all that apply.
* **Notification Recipients** (`notification_recipients`, text, required): Comma-separated emails, phone numbers, or channel names to receive the alert.
* **Automated Action on Breach** (`automated_action`, select_one, optional): What to do automatically — notify only, create ticket, scale resources, throttle/pause, or send escalation.
* **Effective Date** (`effective_date`, date, optional): When this rule should start applying. Leave blank for immediate effect.
* **Additional Notes** (`additional_notes`, text, optional): Context, dashboard links, or rationale for the chosen threshold.
* **Configuration Status** (`configuration_status`, select_one, required): Active to enforce now, Inactive — Draft while editing, or Paused for Review.

## Before Publishing

Map the notification methods and automated actions to channels you actually have configured — remove any method your alerting system cannot deliver, and test one threshold end-to-end before rolling out more. Keep thresholds realistic to avoid alert fatigue; document who owns each rule and how often it is reviewed. Do not use this form to store credentials, API keys, or sensitive routing details — reference them by name and keep secrets in your vault. If this form feeds an automated system, validate inputs server-side and require approval before activating rules that can scale resources or pause processes.
