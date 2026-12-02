# Offer Submission Form for Buyer Agents - Help Guide

## Purpose

Buyer agents use this form to submit an offer on a real estate listing and give the listing side the information it needs to review the offer. It captures who the buyer is and how to reach them, the offer amount and currency, and who submitted the offer, so the team can track the submission from pending through approved or rejected. It also collects optional team or brokerage contact details for follow-up.

## How To Complete This Form

1. Enter the buyer's name and phone number, plus their address if you know it. These required contact details let the listing side reach the buyer about the offer.
2. Enter the buyer agent's email address so receipt of the offer can be confirmed.
3. Enter the offer price and, if needed, the currency code.
4. Select who submitted the offer (Team Lead, Admin, or Buyer Agent) and the current submission status.
5. Enter the submission date and, if known, the time.
6. Optionally fill in the team or brokerage details and any notes, then review and submit.

## Field-by-Field Explanation

### 1. Buyer Details
*   **Buyer Name** (`buyer_name`, text, required): The full name of the buyer the offer is being submitted for.
*   **Buyer Address** (`buyer_address`, text, optional): The buyer's current residential address, if known.
*   **Buyer Phone** (`buyer_phone`, text, required): The phone number where the buyer can be reached.
*   **Buyer Agent Email** (`agent_email`, email, required): The email of the buyer agent submitting the offer, used to confirm receipt.
*   **Buyer Agent Notes** (`agent_notes`, note, optional): Notes about the offer, such as contingencies or closing flexibility.

### 2. Offer Details
*   **Offer Price** (`offer_price`, number, required): The total dollar amount the buyer is offering for the property.
*   **Offer Price Currency** (`offer_price_currency`, text, optional): The currency code for the offer price if it is not clear from context.
*   **Offer Submitted By** (`offer_submitted_by`, select_one, required): The role of the person who submitted the offer: Team Lead, Admin, or Buyer Agent.
*   **Submission Status** (`submission_status`, select_one, optional): The current status of the submission — Pending, Approved, or Rejected. The team updates this after reviewing the offer.
*   **Submission Date** (`submission_date`, date, required): The date the offer was submitted.
*   **Submission Time** (`submission_time`, time, optional): The time the offer was submitted, if known.

### 3. Team Details
*   **Team Name** (`team_name`, text, optional): The buyer agent's team or brokerage name.
*   **Team Email** (`team_email`, email, optional): The team or brokerage email for follow-up.
*   **Team Phone** (`team_phone`, text, optional): The team or brokerage phone number.
*   **Team Address** (`team_address`, text, optional): The team or brokerage office address.
*   **Team Website** (`team_website`, text, optional): The team or brokerage website URL.
*   **Team Notes** (`team_notes`, note, optional): Notes from the team to be reviewed with the submission.

## Before Publishing

This form captures offer information for review, but submitting it does not create a legally binding purchase agreement — the parties still need to execute a formal written offer or contract, and the form should not be presented as legal advice or a binding document. Decide who is allowed to update the Submission Status field: if only your internal team should set Approved or Rejected, hide it from the buyer agents filling out the form and set it internally instead. Confirm which fields are truly required for your workflow — Buyer Name, Buyer Phone, Buyer Agent Email, Offer Price, Offer Submitted By, and Submission Date are required here, but decide whether Buyer Address should also be mandatory. If the form handles personal information such as buyer addresses and phone numbers, review how that data is stored and retained and make sure your privacy notice covers it.
