# Real Estate Transaction Summary Form - Help Guide

## Purpose
This form lets brokers and agents create a concise summary of a single real estate transaction for internal tracking and handoff. It is used by the responsible agent or transaction coordinator to capture property, price, status, and contact details after a contract is signed or closed. The form collects the facts needed to file, report, and reconcile the deal without retyping the full purchase agreement.

## How To Complete This Form
1. Enter the transaction number and the full property address, then select the property type and transaction type.
2. Record the current deal status, contract price and currency, and the closing or expected closing date.
3. Add buyer or tenant contact details if authorized, then enter the responsible agent, agent email, and brokerage, and note key terms in the summary.

## Field-by-Field Explanation
* **Transaction Number** (`transaction_number`, text, required): Your internal file or MLS identifier for this deal.
* **Property Address** (`property_address`, text, required): Complete address of the subject property.
* **Property Type** (`property_type`, select_one, required): Category that best matches the property being transacted.
* **Transaction Type** (`sale_type`, select_one, required): Side and nature of the deal (buyer, seller, tenant, landlord).
* **Transaction Status** (`sale_status`, select_one, required): Where the deal stands today. Update this as the deal progresses.
* **Sale or Lease Price** (`sale_price`, number, required): Numeric contract price. Verify against the signed agreement before submitting.
* **Currency** (`sale_price_currency`, select_one, required): Currency denomination for the price.
* **Transaction Date** (`transaction_date`, date, required): Closing date for completed deals, expected closing date for pending deals.
* **Buyer or Tenant Name** (`buyer_name`, text, optional): Legal name of the counterparty. Use N/A for a listing-side-only record.
* **Buyer or Tenant Contact** (`buyer_contact`, text, optional): Phone or email. Only include contact you are authorized to share internally.
* **Agent Name** (`agent_name`, text, required): Agent of record for this side.
* **Agent Email** (`agent_email`, email, required): Business email for follow-up and commission processing.
* **Brokerage or Agency Name** (`agency_name`, text, required): Brokerage holding the transaction file.
* **Summary Notes** (`summary_notes`, text, optional): Brief factual notes on contingencies, concessions, or financing. Do not paste the full contract language.

## Before Publishing
This summary is an internal tracking worksheet, not a binding contract, disclosure, or settlement statement — require staff to verify every figure against the fully executed purchase agreement and closing disclosure before relying on it. Do not present this form as creating legal sufficiency or regulatory compliance; pair it with your brokerage's actual review and compliance checklist. Limit access to buyer contact and financial details to staff with a business need, retain completed summaries according to your brokerage's record-retention policy and state law, and avoid collecting more personal data than needed (do not ask for Social Security numbers, full bank details, or unrelated personal identifiers). If you add commission or escrow fields in the future, keep that data restricted and handle earnest-money information through your escrow process, not as free-text in this form.
