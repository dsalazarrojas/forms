# Treasury Statement Delivery Request - Help Guide

## Purpose
This form lets clients or internal staff request delivery of treasury account statements. It is used by finance teams, treasury operations, and account holders who need a statement sent by secure email, portal, or mail on a one-time or recurring basis. The form collects who is requesting, which account and period is needed, and how and how often the statement should be delivered.

## How To Complete This Form
Enter your contact information and the company or department associated with the account, then identify the account and select the account type and statement period you need. Choose a delivery method and frequency — if you select mail, fill in the full mailing address; if you select secure email, confirm the address where it should be sent. Set a needed-by date only if there is a deadline, and use Additional Notes for custom date ranges or authorization details.

## Field-by-Field Explanation

* **Requester Name** (`requester_name`, text, required): Full name of the person authorized to receive the statement.
* **Requester Email** (`requester_email`, email, required): Email for delivery or for updates about the request. Confirm spelling before submitting.
* **Requester Phone** (`requester_phone`, text, optional): Phone for follow-up if the treasury team needs clarification. Include country code if needed.
* **Company or Department** (`company_department`, text, required): Legal entity or internal department that owns the account.
* **Account Number** (`account_number`, text, required): Account identifier. Enter only what your policy allows — many teams request just the last 6 digits to limit exposure.
* **Account Type** (`account_type`, select_one, required): Operating, Investment, Loan/Credit Facility, Trust/Escrow, or Other. This helps the team pull the correct statement format.
* **Statement Period** (`statement_period`, select_one, required): Period to cover — most recent month, quarter, year-to-date, or a custom range you describe in notes.
* **Delivery Method** (`delivery_method`, select_one, required): How you will receive the statement — encrypted secure email, download from the treasury portal, or physical mail.
* **Delivery Frequency** (`delivery_frequency`, select_one, required): Whether this is a one-time delivery or should recur monthly, quarterly, or weekly.
* **Delivery Address or Secure Email** (`delivery_address`, text, optional): Mailing address if you chose Physical Mail, or confirmation of the secure email address.
* **Needed By Date** (`needed_by_date`, date, optional): Deadline for this delivery. Leave blank if the regular cycle is sufficient.
* **Additional Notes** (`additional_notes`, text, optional): Custom date ranges, authorization references, or special handling instructions.

## Before Publishing

Treasury statements contain sensitive financial information. Before publishing, ensure the delivery methods you offer (encrypted email, portal) match your actual secure-delivery capabilities and that you do not collect full account numbers if your policy requires truncation. Limit access to submitted requests to authorized treasury staff, state how long requests and statements will be retained, and require verification of the requester's authority to receive the statement. This form is a delivery request — it does not authorize transactions or certify balances — so avoid language that implies it does, and coordinate with compliance on any identity-verification step.

## Tips

* If you need a custom date range, select Custom Date Range and write the exact start and end dates in Additional Notes (e.g., "Jan 15 to Mar 15, 2026").
* Double-check the delivery address or email before submitting — misdirected statements are a common source of data exposure.
* For recurring deliveries, confirm the frequency in your treasury portal after submitting so you can manage or cancel it later.
