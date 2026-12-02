# Order Confirmation Email Issue Report - Help Guide

## Purpose
Support agents use this form to log and track problems customers report with order confirmation emails - messages that never arrived, arrived late, bounced, or contained wrong details. Each submission records the affected order, the customer's contact information, and what went wrong, so patterns like delivery-provider outages become visible across cases. The status and follow-up fields let the team hand a case between agents without losing its history.

## How To Complete This Form
1. Enter the order number exactly as it appears on the receipt or account page.
2. Summarize what the customer ordered if it helps identify the order.
3. Add the customer's email address - the one that should have received the confirmation.
4. Describe the issue precisely, including any bounce-back message you have.
5. Enter the customer's name and pick the current case status.
6. Fill in your own email as the handling agent and choose the planned follow-up actions.
7. Add follow-up notes if timing or commitments matter, then submit under your own name.

## Field-by-Field Explanation
* **Order Number** (`order_number`, text, required): The exact order reference from the receipt or account page.
* **What Did the Customer Order?** (`order_details`, text, optional): Items, quantities, and total, useful when the order number is ambiguous.
* **Customer's Email Address** (`email_address`, email, required): The address that should have received the confirmation email.
* **Issue Description** (`email_issue_description`, text, required): No arrival, late arrival, wrong details, bounce, or spam-folder delivery - with specifics.
* **Customer Name** (`customer_name`, text, required): Who this report is filed on behalf of.
* **Current Case Status** (`order_status`, select one, required): Open, Pending, Waiting on Customer, Escalated, or Closed.
* **Handling Agent's Email** (`support_email`, email, required): The support team member accountable for follow-up.
* **Planned Follow-Up Actions** (`follow_up_action`, multiple choice, required): Send a follow-up email, call the customer, assign to another agent, close the case.
* **Follow-Up Notes** (`follow_up_details`, text, optional): Timing, promises made, or triggers for the next step.
* **Before You Submit** (`note`, note): Reminder to check for duplicate cases and attach bounce/screenshot details to the description.
* **Reported By** (`submitted_by`, text, required): Name of the person logging the report.

## Before publishing
- Connect submissions to your ticketing system and search by order number before creating a new case, so repeat failures on one order are linked rather than duplicated.
- Never ask customers to enter card numbers or full payment details in this form; the order number alone identifies the purchase.
- Link to your "check your spam folder" and "resend confirmation" self-help articles at the point where customers reach this form, to cut avoidable tickets.
- Decide how long customer email addresses are kept in these reports and state the retention period in your privacy notice before launch.
