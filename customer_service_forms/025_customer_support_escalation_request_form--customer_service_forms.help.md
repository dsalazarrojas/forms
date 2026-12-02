# Customer Support Escalation Request - Help Guide

## Purpose

This form escalates a support issue that isn't being resolved through the normal queue — either your original ticket has stalled or the impact is serious enough to jump the line. It's used by customers (and business-account contacts) who need a named escalation owner and a documented trail. It collects who you are, how to reach you, what's broken, and how urgent it really is.

## How To Complete This Form

1. Add your existing ticket number if you have one — this keeps the escalation attached to your history.
2. Give us your name, email, and (optionally) phone and company/account name.
3. Write a one-line summary, then describe what's happening, since when, and what you've already tried.
4. Choose an urgency level honestly using the definitions in the hint.
5. Submit once; duplicating an escalation slows the queue down for everyone.

## Field-by-Field Explanation

* **Existing ticket or case number (if any)** (`customer_support_escalation_request`, text, optional): Links this escalation to your original request so no context is lost.
* **Your name** (`customer_name`, text, required): Who we address updates to.
* **Email address** (`customer_contact_email`, email, required): Where status updates and the resolution summary go.
* **Phone number (optional)** (`customer_contact_phone`, text, optional): Critical issues may be worked live by phone.
* **Company or account name** (`customer_support_email`, text, optional): Speeds up record lookup for business customers.
* **One-line summary of the issue** (`customer_issue`, text, required): The subject line our team sees first — make it specific.
* **What's happening, since when, and what have you already tried?** (`issue_description`, text, required): The detail: error messages, affected features, number of users impacted, and steps already taken. Screenshots can't be attached here; mention that you have them and the specialist will request them.
* **How urgent is this issue?** (`issue_priority`, select_one, required): Critical means stopped work or data loss; High means a major feature is unusable; Medium means a workaround exists; Low is minor. Honest ratings get faster responses than inflated ones.

## Before Publishing

- Align the priority definitions in the field hint with your internal SLA tiers before launch — if "Critical" doesn't actually page someone, don't imply that it does.
- An escalation is a routing promise, not a fix-time guarantee: make sure help.md and autoresponders don't commit to resolution deadlines your staffing can't meet.
- Publish expected acknowledgment times per priority level so customers can tell a stalled queue from a working one.
- Decide whether phone callbacks are genuinely offered for critical issues; remove that option from hints if not.
