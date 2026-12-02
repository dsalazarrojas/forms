# Insurance Quote Request Form - Help Guide

## Purpose

This form lets people request a price quote for an insurance policy. It is used by prospective customers, and the agent or broker uses the details to prepare a quote. The form collects the applicant's contact information, the type of coverage they want, any coverage limits or deductibles they have in mind, and their preferred payment method.

## How To Complete This Form

To complete the form, follow these steps:

1.  In the "Applicant Information" section, enter your full name, email, and optional phone number and address.
2.  In the "Coverage Details" section, select the coverage type you are interested in.
3.  Optionally, choose the coverage area, a proposed start date, a preferred policy term, a desired coverage limit, and a desired deductible.
4.  Select your preferred payment method, add any additional details that could affect the quote, and submit.

## Field-by-Field Explanation

*   **Applicant Information** (`applicant_header`, `note`): Section heading. No action needed.
*   **Full Name** (`full_name`, `text`, required): The name of the person requesting the quote.
*   **Email Address** (`email`, `email`, required): Where the quote will be sent.
*   **Phone Number** (`phone`, `text`, optional): A number to reach you if clarification is needed.
*   **Property or Mailing Address** (`address`, `text`, optional): The address the quote is based on, where relevant.
*   **Coverage Details** (`coverage_header`, `note`): Section heading. No action needed.
*   **Coverage Type** (`coverage_type`, `select_one`, required): The kind of coverage you want, such as auto, home, health, life, business, or travel.
*   **Coverage Area** (`coverage_area`, `select_multiple`, optional): Where the coverage should apply.
*   **Proposed Start Date** (`policy_start_date`, `date`, optional): When you would like coverage to begin.
*   **Preferred Policy Term (Years)** (`policy_term_years`, `number`, optional): How long you want the coverage to last.
*   **Desired Coverage Limit** (`policy_limit`, `number`, optional): The maximum coverage amount you are considering.
*   **Desired Deductible** (`policy_deductible`, `number`, optional): The deductible you are comfortable with.
*   **Preferred Payment Method** (`payment_method`, `select_one`, optional): How you would prefer to pay.
*   **Additional Details** (`additional_details`, `note`, optional): Information that could affect the quote, such as property details or driving history.

## Tips

*   Provide accurate information. Mistakes can change the quote and may affect a later application.
*   If you are unsure of a coverage amount, leave the limit and deductible fields blank and ask for options in the quote.
*   Submit separate requests if you need quotes for more than one type of coverage.

## Before Publishing

*   This form collects a request for a quote only; it does not create, bind, or guarantee any insurance coverage.
*   A quote is an estimate. Actual prices and terms depend on underwriting and a completed application, so avoid wording that implies a specific price or coverage is guaranteed.
*   The form gathers personal and financial information. Keep it private, share it only with licensed staff who need it, and follow the data-protection rules that apply to insurance lead collection in your jurisdiction.
*   Check that your organization's practices for collecting and handling quote requests meet the requirements where you operate before making this form live.
