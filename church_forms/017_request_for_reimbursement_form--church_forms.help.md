# Church Expense Reimbursement Request - Help Guide

## Purpose
This form is how volunteers and staff of the congregation get paid back for approved out-of-pocket purchases made on the church's behalf. It captures who spent the money, what was bought and for which ministry, the exact amount, and where the receipts are - everything the treasurer needs to verify and process payment. Submit it as soon as possible after the purchase, following your church's deadline policy.

## How To Complete This Form
1. Give the request a short title that identifies it at a glance.
2. Enter your name and contact details - use the name your check or transfer should be made out to.
3. Record the date of the expense exactly as shown on the receipt.
4. Describe what was purchased and which ministry, event, or budget line it supported.
5. Pick the expense category that best matches the purchase.
6. Enter the exact reimbursement amount from your receipts.
7. Note the receipt reference - what is attached and where originals are held.
8. Choose a preferred payment method if your church offers one.
9. Leave the Treasurer Decision field blank; the finance team completes it after review.

## Field-by-Field Explanation

* **Request Title** (`request_info`, text, required) - A short label for this request, such as "Youth group pizza night supplies".
* **Requested By** (`user_info`, text, required) - Your full name for the payment record.
* **Email Address** (`user_email`, email, required) - Where the treasurer sends questions or approval updates.
* **Phone Number** (`user_phone`, text, optional) - Daytime phone if the office prefers to call.
* **Date of Expense** (`expense_date`, date, required) - The payment date from the receipt, not the date you submit.
* **Expense Description** (`expense_description`, text, required) - What was bought and why, tied to the ministry or event it served.
* **Expense Category** (`expense_category`, select_one, required) - Ministry supplies, food, equipment, travel, utilities, or other - matching your church's bookkeeping.
* **Reimbursement Amount** (`expense_amount`, number, required) - The exact total from receipts, in local currency.
* **Receipt Reference** (`expense_receipt`, text, required) - What receipts exist and where they are (attached, stapled to office copy, or held by the ministry lead).
* **Preferred Payment Method** (`payment_method`, select_one, optional) - Check, bank transfer, or cash, depending on what your church offers.
* **Treasurer Decision (Office Use Only)** (`manager_approval`, select_one, optional) - The treasurer records Approved, Approved with changes, or Declined after verification.

## Tips
* Get prior approval for purchases over your church's stated limit before spending - reimbursement is not guaranteed without it.
* Keep itemized receipts; card statements alone are often not enough for the audit trail.
* One request per event or budget line keeps the books clean and approvals faster.

## Before publishing
* Align the Expense Category list with your chart of accounts before rollout so entries post cleanly to bookkeeping.
* State your submission window (for example, within 30 days of purchase) and any approval thresholds requiring elder or board sign-off above a set amount.
* Reimbursements can have tax implications depending on your jurisdiction and how your church structures accountable plans - have your treasurer or accountant confirm the process rather than treating this form as tax documentation.
* Decide how long completed requests and receipts are retained, in line with your denomination's financial record-keeping practices.
