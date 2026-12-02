# Monthly Recurring Payment Authorization

## Purpose
This form collects signed authorization to charge a payment method on a recurring schedule for memberships, subscriptions, or other ongoing services. It is used by the person authorizing the charge and the billing team that processes it, capturing the amount, frequency, payment method, and billing contact information. Each submission documents consent for one recurring payment plan so future charges have a clear audit trail.

## How to Complete This Form
Select the authorization action and the service or services being covered, then enter the amount, first payment date, and frequency. Add your billing contact and address, the date and printed name of the authorized signer, and your electronic signature. Confirm the payment terms and submit — keep a copy for your records and notify the biller in writing to change or cancel.

## Field-by-Field Explanation

* **Authorization Action** (`monthly_payment_authorization`, select one, required): New Authorization, Update Existing Authorization, or Cancel Existing Authorization.
* **Account Holder or Member Name** (`member`, text, required): Full name as it appears on the account to be charged.
* **Service(s) Covered by This Authorization** (`service`, select multiple, required): Membership Dues, Subscription Plan, Utility or Service Fee, Loan or Installment Payment, or Other.
* **Payment Frequency** (`frequency`, select one, required): Monthly, Weekly, or Biweekly — choose how often charges will occur.
* **Authorized Monthly Amount** (`amount`, number, required): Exact charge per period, e.g., 49.99.
* **First Payment Date** (`date`, date, required): Date of the first charge under this plan.
* **Authorization End Date or Until Canceled** (`end_date`, date, optional): Last scheduled charge or until-canceled if ongoing.
* **Payment Method** (`payment_method`, select one, required): Credit Card, Debit Card, or ACH Bank Transfer.
* **Additional Notes or Restrictions** (`notes`, text, optional): Limits, invoice numbers, or conditions the biller should honor.
* **Billing Email Address** (`email`, email, required): Where receipts and decline notices are sent.
* **Billing Phone Number** (`phone`, text, required): Number for billing verification.
* **Street Address / City / State or Province / ZIP or Postal Code / Country** (`address`, `city`, `state`, `zip`, `country`, text, required): Full billing address on file for the payment method.
* **Authorization Date** (`authorization_date`, date, required): Date you sign today.
* **Authorized Signer's Full Name** (`authorized_by`, text, required): Person with authority to approve the charge.
* **Signer's Title or Relationship to Account** (`authorized_title`, text, optional): Self, Authorized Representative, etc.
* **Authorized Signer's Email / Phone** (`authorized_email`, email, optional; `authorized_phone`, text, optional): Contact for the signer if different from billing contact.
* **Electronic Signature — Type Your Full Legal Name** (`authorized_signature`, text, required): Your typed signature authorizing future charges.
* **Payment Terms Acknowledgment** (`payment_terms`, text, required): Type I agree to confirm you read the recurring billing terms.
* **Terms Acceptance Date** (`payment_terms_date`, date, required): Date you accepted the terms.
* **Internal Reference ID (Staff Use)** (`submission_id`, text, optional): Staff-assigned tracking number; leave blank if none.

## Before Publishing

Replace service examples with your actual products and link to your full recurring billing terms, cancellation policy, and fee schedule. Do not collect full card numbers or bank account numbers through this form — use your payment processor's secure method and reference only the method type here. Keep signatures and billing addresses access-controlled, define how long authorizations are retained, and have counsel confirm the authorization language meets card-network and ACH authorization requirements in your jurisdiction. This form records consent; it does not guarantee funds or replace your processor's verification.
