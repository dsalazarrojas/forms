# Mortgage Renewal Notification Form - Help Guide
## Purpose
This form lets a homeowner tell us about the mortgage that is coming up for renewal and how they would like to proceed. It is filled out by the person whose current mortgage term is ending, using their most recent loan statement as a reference. The form collects the homeowner's contact details, basic loan and property information, the renewal date, and their intentions so our team can prepare renewal options.

## How To Complete This Form

1. Have your most recent mortgage statement handy so you can check your loan amount, interest rate, and renewal date.
2. Enter the property address and the homeowner's contact information.
3. Choose your renewal intentions and preferred contact method, then submit.

## Field-by-Field Explanation

* **Homeowner Full Name**: Enter the full name of the person whose mortgage is up for renewal, as it appears on the loan documents.
	+ Type: `text` (text box)
	+ Required: Yes
* **Email Address**: Use an email you check regularly, because renewal options and rate information are sent there.
	+ Type: `email` (email input field)
	+ Required: Yes
* **Phone Number**: Include your country code, for example +1 555 123 4567, in case we need to reach you about your renewal.
	+ Type: `text` (text box)
	+ Required: No
* **Property Address**: Enter the street address of the property covered by the mortgage. This helps us match the request to the correct loan.
	+ Type: `text` (text box)
	+ Required: Yes
* **Property Type**: Select the type of property covered by the mortgage, such as single family home, condo, or townhouse.
	+ Type: `select_one` (drop-down menu)
	+ Required: No
* **Current Loan Amount**: Enter the outstanding balance shown on your most recent statement. Leave blank if you are not sure.
	+ Type: `number` (number input field)
	+ Required: No
* **Loan Type**: Select the type of mortgage you currently have. If you are unsure, choose Not Sure.
	+ Type: `select_one` (drop-down menu)
	+ Required: No
* **Current Interest Rate**: Enter your current annual interest rate as shown on your statement, for example 3.25.
	+ Type: `number` (number input field)
	+ Required: No
* **Loan Term**: Select how long you want the renewed mortgage term to be, such as 15, 20, 25, or 30 years.
	+ Type: `select_one` (drop-down menu)
	+ Required: No
* **Mortgage Renewal Date**: Enter the date your current mortgage term ends. This is the date around which you can renew.
	+ Type: `date` (date picker)
	+ Required: Yes
* **Renewal Intentions**: Tell us what you plan to do when your term ends, such as renewing with the same lender, shopping for another lender, paying off the mortgage, or deciding later.
	+ Type: `select_one` (drop-down menu)
	+ Required: Yes
* **Preferred Contact Method**: Select how you prefer to be contacted with renewal options. You may choose more than one.
	+ Type: `select_multiple` (check boxes)
	+ Required: No
* **Additional Comments**: Use this space for questions or anything else we should know, such as timing needs or changes in your situation.
	+ Type: `text` (text box)
	+ Required: No

## Before publishing

Before you put this form online:

- Do not imply that submitting this form locks in an interest rate, guarantees loan approval, or replaces an official renewal document. Rates and terms can only be confirmed by a lender after review.
- Loan amounts, addresses, and interest rates are sensitive financial information. Collect them over a secure (HTTPS) connection and restrict who can view submissions.
- Add a privacy notice explaining how submitted data is stored, who can access it, and how long it is retained.
- Do not ask homeowners for full account numbers or payment details on this form; that data should be collected through your secure servicing channel only.
- Confirm the renewal date options and terminology match your actual lending process before going live.
