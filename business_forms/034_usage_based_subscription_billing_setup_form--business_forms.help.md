# Usage Based Subscription Billing Setup Form - Help Guide

## Purpose

This form is used by billing administrators to configure usage-based subscription billing for a customer account. It records the customer's plan, the metric that usage is measured by, the per-unit price, and the billing frequency, currency, and gateway. The information is used to set up metering and invoicing so the customer is billed correctly for what they use.

## How To Complete This Form

Enter the customer's name and account number, then select the plan and billing type. Choose the usage metric, enter the price per unit, and set the billing frequency, currency, and payment gateway. Confirm the billing start date and usage calculation method, set the account status, and submit the form to apply the billing configuration.

## Field-by-Field Explanation

* **Customer Name** (1):
  * Type: text
  * Required: true
  * Purpose: Enter the name of the customer account this billing setup is for.
* **Account Number** (2):
  * Type: text
  * Required: true
  * Purpose: Enter the customer's account number in your system.
* **Plan Name** (3):
  * Type: text
  * Required: true
  * Purpose: Enter the name of the subscription plan the customer is on.
* **Plan ID** (4):
  * Type: number
  * Required: false
  * Purpose: Enter the internal identifier of the plan, if your system uses one.
* **Billing Type** (5):
  * Type: select_one
  * Required: true
  * Purpose: Select how this account will be billed.
* **Usage Metric** (6):
  * Type: select_one
  * Required: true
  * Purpose: Select what the customer's usage is measured by.
* **Price Per Unit** (7):
  * Type: number
  * Required: true
  * Purpose: Enter the rate charged per unit of usage, before any volume discounts.
* **Billing Frequency** (8):
  * Type: select_one
  * Required: true
  * Purpose: Select how often the customer is billed.
* **Billing Currency** (9):
  * Type: select_one
  * Required: true
  * Purpose: Select the currency used for invoices.
* **Payment Gateway** (10):
  * Type: select_one
  * Required: true
  * Purpose: Select the gateway used to charge the customer.
* **Payment Due Date** (11):
  * Type: date
  * Required: false
  * Purpose: Enter the day of the billing period when payment is due, if applicable.
* **Billing Start Date** (12):
  * Type: date
  * Required: true
  * Purpose: Enter the date this billing setup takes effect.
* **Usage Calculation Method** (13):
  * Type: select_one
  * Required: true
  * Purpose: Select how the usage total is turned into an invoice amount.
* **Internal Reference** (14):
  * Type: text
  * Required: false
  * Purpose: Enter an optional internal reference or ticket number for this setup.
* **Billing Status** (15):
  * Type: select_one
  * Required: true
  * Purpose: Select the status of the customer's billing account.
* **Notes** (16):
  * Type: text
  * Required: false
  * Purpose: Add any notes for the billing team about this account.

## Tips

* Verify the per-unit price and usage metric against the customer's signed agreement before enabling metering.
* Double-check the billing frequency and start date — changing them later means a prorated invoice.
* Confirm the payment gateway matches the account's payment method on file.

## Before publishing

This is an internal setup form, so restrict access to authorized billing staff and do not expose it publicly. Confirm that prices, rates, and the usage calculation method match the customer's agreement before enabling billing, and make sure the form does not imply tax, fee, or surcharge details that are not included. Handle account and billing data in line with your data-security practices, and route the setup through a review step so no invoice is produced before the configuration is verified.
