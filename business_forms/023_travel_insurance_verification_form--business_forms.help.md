# Travel Insurance Verification Form - Help Guide

## Purpose
This form is used by staff to verify that a traveler holds active travel insurance that covers the dates and destination of an upcoming trip. It is typically completed by the traveler or an agent who submits policy details, and reviewed by operations or compliance staff who confirm the information. The form collects the policy number and traveler details, the type and level of coverage, the coverage dates, and the verification outcome.

## How To Complete This Form
Travelers should enter the policy number exactly as printed and fill in the name, coverage dates, policy type, and destination as they appear on the insurance documents. Staff reviewing the submission should double-check the dates against the travel itinerary and select the verification outcome that best matches what was found. Use the notes field to record which documents were checked or what follow-up is still needed.

## Field-by-Field Explanation

* **Policy Number** (`policy_number`, text, required): The unique policy identifier from the insurer. Copy it carefully — do not add extra spaces or characters.
* **Insured Traveler Name** (`insured_name`, text, required): Full name of the person insured, as spelled on the policy.
* **Insured Email** (`insured_email`, email, optional): Contact email on file for the policy. Helps staff follow up if clarification is needed.
* **Insured Phone** (`insured_phone`, text, optional): Phone number for follow-up. Include country code for international numbers.
* **Policy Type** (`policy_type`, select_one, required): Choose Single Trip, Annual Multi-Trip, Group/Family, Student/Work Abroad, or Other.
* **Coverage Start Date** (`coverage_start_date`, date, required): First day the policy provides coverage. Must match the insurer's document, not the travel date.
* **Coverage End Date** (`coverage_end_date`, date, required): Last day of coverage. Verify that it extends through the entire trip.
* **Destination** (`destination`, text, optional): Primary destination or list of countries the policy covers. Helps confirm geographic coverage.
* **Coverage Level** (`coverage_level`, select_one, optional): Tier or plan name such as Basic, Standard, or Comprehensive. Choose Not Sure if the document does not state a tier.
* **Verification Outcome** (`verification_status`, select_one, optional): For reviewers — whether the policy was verified, whether dates match the trip, or why it could not be verified.
* **Verification Notes** (`verification_notes`, text, optional): Space for reviewers to note documents checked, portal screens viewed, or next steps.

## Before Publishing

This form helps record a verification check — it does not itself provide insurance, confirm claim eligibility, or certify compliance with any travel, visa, or regulatory requirement. Before publishing, make clear who is responsible for the actual verification (e.g., checking the insurer's portal or document), how personal data will be stored and who may see it, and what happens if verification fails. Do not collect sensitive payment or full identity-document numbers; keep access limited to staff who need to see insurance records and set a retention period for the data. Avoid language that implies the verification guarantees coverage.

## Tips

* Attach or have the insurance certificate ready when you fill out the form so dates and names match exactly.
* If the coverage dates do not fully cover the trip, add a note and contact the traveler before marking the trip as cleared.
* Staff should verify against the insurer's official record where possible, not just the traveler's summary.
