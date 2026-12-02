# Website Accessibility Feedback Form — Help Guide

## Purpose

Collect reports from visitors who encounter accessibility problems on a website, so the web team has the page URL, the nature of the issue, and the technology used when investigating a fix. It is filled out by any visitor who runs into a barrier such as screen reader, keyboard, contrast, or captioning problems, and it supports follow-up when the visitor opts in to being contacted.

## What it collects

The template contains 9 focused fields. Required questions capture the page, the type of issue, and a description of what happened; optional questions cover the visitor's name, email, device and assistive technology, improvement suggestions, and additional comments. Labels, hints, and choice lists are written for the visitor rather than as internal placeholders.

## When to use it

Use on the site's contact and support pages as the entry point for accessibility problem reports. It records individual barriers so the team can triage them; it does not measure overall site compliance with accessibility standards such as WCAG and does not guarantee that every reported issue will be fixed by a set date.

## Field guide

- **Your name** (`name`): Enter your name if you would like to be identified with your feedback. Type: `text`; optional.
- **Email address** (`email`): Enter your email if you would like a response about your feedback. Type: `email`; optional.
- **Page URL** (`website_or_page`): Enter the address of the page you had trouble with. Type: `text`; required.
- **Type of accessibility issue** (`issue_type`): Choose the option that best describes the problem you experienced. Type: `select_one`; required. Choices: Screen reader issues, Keyboard navigation, Color or contrast, Text size or readability, Forms or buttons, Captions or transcripts, Other.
- **What happened** (`issue_description`): Describe the problem and what you expected to happen instead. Type: `text`; required.
- **Device and assistive technology** (`device_used`): Enter the device, browser, and assistive technology you used, if you know them. Type: `text`; optional.
- **Suggested improvement** (`improvement_suggestion`): Describe how we could make this part of the site work better for you. Type: `text`; optional.
- **May we contact you** (`contact_permission`): Choose Yes if the web team may follow up with you about this issue. Type: `select_one`; required. Choices: Yes, No.
- **Additional comments** (`additional_comments`): Add any other feedback about the accessibility of the site. Type: `text`; optional.

## Before publishing

- Test the feedback form itself with a screen reader and keyboard-only navigation so the reporting path is not the next accessibility barrier.
- Decide who triages submissions and how fast, and respect the contact-permission choice when reaching out to respondents.
- Do not describe the form as a compliance certification; use it as the intake channel and be honest in responses about when fixes are planned.

Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.
