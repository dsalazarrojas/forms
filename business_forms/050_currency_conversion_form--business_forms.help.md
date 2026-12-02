# Currency Conversion Request - Help Guide
## Purpose
This form requests a currency conversion through your finance or treasury team, for purposes such as vendor payments, travel funds, or account reconciliation. It is used by employees who need an amount converted from one currency to another at a specific rate or by a deadline. The form collects the currency pair, amount, applicable rate, and business reason so finance can verify, calculate, and fulfill the request accurately.

## How To Complete This Form
1. Select the Base Currency and Target Currency, then enter the Amount to Convert and the Exchange Rate if you have an agreed rate.
2. Describe the Purpose of Conversion and fill in the Converted Amount if already calculated.
3. Enter the Needed By Date and set the Request Status to Pending before submitting to finance.

## Field-by-Field Explanation
* **Base Currency** (`base_currency`, select_one, required): Currency you are converting from — US Dollar (USD), Euro (EUR), British Pound (GBP), Japanese Yen (JPY), Chinese Yuan (CNY), Indian Rupee (INR), or Korean Won (KRW).
* **Target Currency** (`target_currency`, select_one, required): Currency you want to receive.
* **Amount to Convert** (`amount`, number, required): Amount in the base currency, e.g., 2500.00.
* **Exchange Rate** (`exchange_rate`, number, optional): Rate to apply. Leave blank to use the market rate at processing time.
* **Purpose of Conversion** (`conversion_purpose`, text, optional): Business reason for the conversion (invoice payment, reimbursement, etc.).
* **Converted Amount** (`converted_amount`, number, optional): Expected result in the target currency, if known. Finance will confirm the final figure.
* **Needed By Date** (`needed_by_date`, date, optional): Deadline for the conversion or confirmation.
* **Request Status** (`request_status`, select_one, optional): Pending, Approved, Completed, or Canceled. Requesters should leave as Pending.

## Before Publishing
Connect this form to your finance workflow and specify which exchange-rate source is authoritative (e.g., central bank rate, bank quote, or accounting system) — do not imply that the form performs live market conversions or locks in a rate on submission. Clarify turnaround time, approval requirements for large amounts, and where converted funds will be delivered. Rates fluctuate, so include a disclaimer that the final converted amount is determined at processing time and is not a financial guarantee. Do not use this form to solicit regulated foreign-exchange advice.
