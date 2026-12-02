# CrowdStrike Fix Request Form - Help Guide

## Purpose

This form is used by employees to report problems with the CrowdStrike security software on their work devices, and by the IT help desk to track those reports to resolution. The employee fills it out with their contact details, the affected device, and a description of the issue, such as the agent failing, blocking a program, or causing performance problems. It gives the IT team the information they need to diagnose and fix the problem.

## How To Complete This Form

To complete this form, follow these steps:

1. Enter your name and work email address so the IT team can reply with updates.
2. Provide the hostname of the affected device.
3. Describe the issue in detail, including any error messages you saw.
4. Note when the problem started and anything that changed on the device around that time.
5. Attach a screenshot or log file showing the error if you have one.
6. Add any extra context, such as troubleshooting you have already tried, in the comments field.

## Field-by-Field Explanation

* **Requester Name** (`requester_name`, text, required): Your full name.
* **Requester Email Address** (`requester_email`, email, required): Work email address where status updates should be sent.
* **Device Name** (`device_name`, text, required): Hostname of the affected computer or device.
* **Issue Description** (`issue_details`, text, required): Describe what is going wrong with CrowdStrike, such as errors, blocked programs, or performance problems.
* **When Did It Start?** (`when_started`, text, optional): When the issue first appeared, and whether anything changed on the device around that time.
* **Screenshot or Log Attachment** (`issue_attachment`, text, optional): Attach a screenshot or log file that shows the error.
* **Fix Status** (`fix_status`, select_one, optional): Current status of the fix request, updated by the IT team as the issue is worked - Pending, In Progress, or Fixed.
* **Comments** (`comments`, note, optional): Any additional context, troubleshooting already tried, or notes for the IT team.

## Before Publishing

CrowdStrike is a commercial product, so do not imply that this form is affiliated with or endorsed by CrowdStrike itself - this is an internal IT support form. Only give this form to employees who can see the affected device, since the form collects device hostnames and troubleshooting details. Decide who updates the Fix Status field (the IT team, not the requester), and remind employees not to attach sensitive files, since the attachment field sends whatever they upload to the help desk.
