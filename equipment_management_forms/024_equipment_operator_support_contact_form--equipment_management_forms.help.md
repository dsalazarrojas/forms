# Equipment Operator Support Contact Form - Help Guide

## Purpose
Equipment operators use this form to report a machine problem and request help from the equipment management team. It captures who is reporting the issue, which machine is affected and where it sits, how bad the situation is, and how the operator wants to be contacted back. The goal is to get the right technician dispatched with the right context on the first attempt, instead of a chain of callback emails.

## How To Complete This Form
1. Enter your name, email, and optionally a phone number and preferred contact method.
2. Identify the equipment: asset tag if there is one, type, make/model, and its location.
3. Select the machine's current condition — from "running but showing a problem" to "unsafe to operate".
4. Rate the urgency honestly; "Critical" is reserved for safety risks or total work stoppages.
5. Describe the problem: symptoms, when they started, error codes, and what you were doing when it happened.
6. List photo or file references if you captured evidence of the fault.

## Field-by-Field Explanation
* **Your name** (`operator_name`, text, required): Who is reporting the problem, so follow-up questions go to the person who saw it.
* **Email address** (`contact_email`, email, required): Where status updates about your request are sent.
* **Phone number** (`contact_number`, text, optional): Lets the team call when a quick conversation beats email ping-pong.
* **Preferred contact method** (`preferred_contact_method`, select_one, optional): Tells the team whether to call, text, or email first.
* **Best time to reach you** (`best_time_to_reach`, text, optional): Your available window, especially useful across shifts.
* **Equipment ID or asset tag** (`equipment_id`, text, optional): The number stamped on the machine that ties this report to its service history.
* **Equipment type** (`equipment_type`, text, required): The kind of machine — forklift, excavator, conveyor, and so on.
* **Equipment make and model** (`equipment_name`, text, optional): Helps the dispatcher bring the right parts and manuals.
* **Where the equipment is located** (`equipment_location`, text, required): Site, building, or area so nobody wastes a trip searching for the unit.
* **Current equipment condition** (`equipment_condition`, select_one, required): Whether the machine runs with issues, partially works, is down entirely, or is unsafe.
* **How urgent is this?** (`urgency_level`, select_one, required): Sets response priority — reserve "Critical" for genuine safety risks.
* **Describe the problem** (`support_description`, text, required): The substance of the request: symptoms, onset, error codes, and circumstances.
* **Photo or file references** (`attachment_reference`, text, optional): Filenames of any photos or documents you're sending alongside this request.

## Tips
* Report from where you can see the machine's display — error codes in your description cut diagnosis time significantly.
* If the equipment is unsafe to operate, tag it out according to your site's lockout procedure before filling in anything else.
* One form per machine problem keeps triage clean; don't bundle unrelated faults.
* Check the box "unsafe to operate" rather than downplaying a hazard — no deadline is worth an incident.

## Before publishing
* Confirm the urgency tiers map to your organization's actual dispatch priorities before rolling this out.
* Decide whether photos should be mandatory for "Unsafe to operate" reports; currently they are optional references only.
* Route submissions to a monitored inbox or queue — a support form nobody checks erodes trust fast.
* If your equipment carries warranty terms requiring authorized-service reports, note that this internal form does not replace those vendor processes.
