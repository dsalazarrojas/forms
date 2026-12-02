# Project Key Sign Out Form - Help Guide

## Purpose
The Project Key Sign Out Form is a physical access log used by facilities and site management to track who has taken a project key, when it was taken, and when it comes back. Employees or contractors fill it out each time they sign a key out and again when they return it, recording the key ID, the project or job site, sign-out and expected-return times, and the key's condition on return. Facilities teams use the log to know exactly who holds each key at any moment and to chase overdue returns. It is an internal tracking record, not a security clearance or key-request approval process.

## How To Complete This Form
To sign a key out, follow these steps:
1. Enter your name, department, the **Key ID or Description**, and the **Project or Job Site Name**.
2. Select the **Area the Key Unlocks** if it is one of the listed locations.
3. Record the **Sign-Out Date** and **Sign-Out Time**.
4. Set the **Expected Return Date** (and time, if known).
5. Explain the **Reason for Use** and the **Responsible Party**, then submit.

When returning the key, fill in the **Return Date**, **Return Time**, **Returned To**, and **Key Condition on Return** and submit again, or have the front desk update your record.

## Field-by-Field Explanation
* **Employee Name** (`employee_name`, text, required): The person taking responsibility for the key.
* **Department** (`department`, text, optional): The team you belong to.
* **Key ID or Description** (`key_id`, text, required): The number or label that identifies the key.
* **Project or Job Site Name** (`project_name`, text, required): The project the key is needed for.
* **Area the Key Unlocks** (`key_area`, select_one, optional): Which site area the key accesses.
* **Sign-Out Date** (`sign_out_date`, date, required): When you take the key.
* **Sign-Out Time** (`sign_out_time`, time, required): What time you take the key.
* **Expected Return Date** (`expected_return_date`, date, required): When you plan to bring it back.
* **Expected Return Time** (`expected_return_time`, time, optional): Approximate return time.
* **Reason for Use** (`reason_for_use`, text, optional): What the key will be used for.
* **Responsible Party** (`responsible_party`, select_one, optional): Who is accountable while it is out.
* **Return Date** (`return_date`, date, optional): The date the key was actually returned.
* **Return Time** (`return_time`, time, optional): The time the key was actually returned.
* **Returned To** (`returned_to`, text, optional): Who or where you returned the key.
* **Key Condition on Return** (`key_condition`, select_one, optional): Good, fair, needs repair, or lost.
* **Comments / Notes** (`comments`, text, optional): Any notes for the facilities team.

## Tips
* Record the exact key ID from the label - guessing makes the log unusable for tracking.
* Fill in return details on the same day you return the key so the log stays accurate.
* If a key is lost or damaged, mark **Key Condition on Return** accordingly and notify facilities immediately.

## Before publishing
Physical keys are access credentials, so decide who may sign keys out and keep this form available only to those people - an open public link that logs key holders could expose access details. Identify keys by ID or label rather than asking people to type in the key code or the lock's details, and do not store key codes or security details in this form. Pair the log with a clear lost-key procedure (who to notify and whether a lock must be rekeyed) and state who monitors overdue returns. This form is an internal tracking record and should not be presented as a security clearance, background check, or key-approval workflow. Keep retention of the log consistent with your facility's access-records policy.
