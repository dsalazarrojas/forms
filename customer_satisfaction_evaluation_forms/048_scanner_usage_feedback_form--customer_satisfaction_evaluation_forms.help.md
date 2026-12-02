# Scanner Usage Feedback Survey - Help Guide

## Purpose

This survey collects feedback from people who use our scanners day to day: flatbed, handheld, and standalone kiosk units. It is filled out by staff or customers after real use, and the answers feed directly into maintenance priorities and the next procurement round. One submission covers one scanner type; submit again for a different type.

## How To Complete This Form

1. Tell us who you are and how to reach you.
2. Pick which scanner type your feedback covers and where you use it.
3. Rate the scanner overall from 1 to 5.
4. Describe what works, what does not, and the one change you would make.

## Field-by-Field Explanation

* **Your Name** (`user_name`, text, required): Who the feedback is from, so follow-ups reach the right person.
* **Email Address** (`contact`, email, required): Where we send clarifying questions about your report.
* **Phone Number** (`phone`, text, optional): For users who would rather discuss by phone.
* **Scanner Type Used** (`scanner_type`, select_one, required): Flatbed, handheld, or standalone kiosk. One type per submission keeps results clean.
* **Where The Scanner Is Used** (`device_location`, select_one, optional): Office, home, warehouse floor, retail counter, or elsewhere. Dust, volume, and lighting differ by environment.
* **How Often You Use It** (`usage_frequency`, select_one, optional): Daily through rarely. Heavy users notice different failure modes than occasional ones.
* **Overall Satisfaction 1 To 5** (`rating`, number, required): 1 means very dissatisfied, 5 means very satisfied.
* **What Worked And What Did Not** (`feedback`, text, required): The substance of your feedback: setup experience, scan quality, speed, software quirks, recurring errors.
* **One Improvement You Would Suggest** (`improvement_suggestion`, text, optional): The single change that would most improve your workflow.

## Tips

* Include error messages or model numbers in your description when you can - specifics get fixed faster than general complaints.
* Judge scan quality on a typical document, not the best-case test page.
* If the problem is intermittent, say how often it happens (for example "about one scan in ten").

## Before publishing

* List the actual scanner models covered somewhere on the page; if several models share a type, add a model question rather than leaving respondents guessing.
* Only require the email field if someone is assigned to respond to submissions - an unanswered required-contact form erodes trust fast.
* If results feed a purchase decision, say so on the page ("feedback informs next year's equipment refresh"); it raises both response rate and answer quality.
* After editing fields, regenerate the Excel export from this yaml so the spreadsheet matches the live form.
