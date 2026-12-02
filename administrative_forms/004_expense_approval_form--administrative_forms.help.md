# Expense Approval Request Form - Help Guide

## Purpose
This form lets employees request manager approval before or after incurring a business expense. It is used by the requester to document the date, amount, category, and business purpose, and by the approver and finance team to decide whether to authorize reimbursement or payment. The form collects the requester's identity, expense details, and a receipt reference for verification.

## How To Complete This Form
Enter your name, work email, and department, then fill in the expense date, category, amount, and how it was paid. Write a concise description that states what was purchased and why it was needed for business, add the receipt reference, and name the approver if your policy requires you to route it. Confirm the acknowledgment before submitting one form per expense or per receipt.

## Field-by-Field Explanation
* **Requester Name** (`requester_name`, text, required): Employee requesting approval.
* **Requester Email Address** (`requester_email`, email, required): Where approval or follow-up will be sent.
* **Department** (`department`, select_one, required): Cost center to be charged.
* **Expense Date** (`expense_date`, date, required): Date the expense was incurred.
* **Expense Category** (`expense_category`, select_one, required): Type such as travel, meals, or office supplies.
* **Expense Amount** (`expense_amount`, number, required): Total amount, numbers only.
* **How Was This Expense Paid?** (`payment_method`, select_one, optional): Method used, such as company card or personal card to be reimbursed.
* **Description and Business Purpose** (`expense_description`, text, required): What was purchased and the business reason.
* **Receipt Reference** (`receipt_reference`, text, required): Receipt or file identifier finance can match to the uploaded receipt.
* **Approver Name** (`approver_name`, text, optional): Manager or budget owner who should review, if not auto-routed.
* **Additional Comments** (`additional_comments`, text, optional): Project codes, policy context, or other notes for the reviewer.
* **Approval Acknowledgment** (`approval_acknowledgment`, select_one, required): Confirm accuracy and that submission is a request, not an approval.

## Tips
* Attach or reference the itemized receipt separately; do not paste card numbers or bank details into any field.
* Keep descriptions specific — "Team lunch for 4 during client onsite" helps an approver decide faster than "Meeting expense."

## Before Publishing
This form is a request for approval; it does not itself authorize payment, certify policy compliance, or guarantee reimbursement. Route submissions to the correct budget owner and make clear the expected turnaround time and what constitutes proof of receipt. Decide whether you require pre-approval before spending or allow post-incurrence requests, and align the form's required fields to that policy. Handle receipt files and any payment data through your secure expense or accounting system with restricted access and retention limits, and confirm local tax and reimbursement rules before treating approved expenses as deductible or reimbursable.
