# Vehicle Insurance Extension Request - Help Guide

## Purpose

This form lets a current policyholder request an extension of their vehicle insurance beyond the existing end date. It is used by drivers who need continued coverage for the same vehicle, whether for a short bridge period or a longer renewal. The form collects identity, policy, vehicle, and coverage details so an agent can review eligibility and issue the extension without re-collecting information by phone or email.

## How To Complete This Form

1. Enter your full legal name, policy number, email, and phone so the insurer can locate your account and confirm the extension.
2. Provide the VIN, make/model, and year so the vehicle on file can be verified against the policy.
3. Enter your current policy end date and the requested start and end dates for the extension, then choose the duration that matches.
4. Select the coverage type you want for the extension period and any add-ons such as roadside assistance or rental reimbursement.
5. Add a brief reason for the extension and your agent's name if you work with one, then note any supporting documents you will provide separately.

## Field-by-Field Explanation

* **Policyholder Full Name** (`policyholder_full_name`, text, required): Your legal name as shown on the insurance policy. This is how the carrier matches the request to the correct account.
* **Policy Number** (`policy_number`, text, required): The number from your declarations page or insurance card.
* **Contact Email** (`contact_email`, email, required): Used to send the extension quote and confirmation.
* **Contact Phone** (`contact_phone`, text, required): Daytime number for follow-up questions about the request.
* **Vehicle Identification Number (VIN)** (`vehicle_identification_number`, text, required): The 17-character identifier from your registration or dashboard plate.
* **Vehicle Make and Model** (`vehicle_make_model`, text, required): Helps confirm the insured vehicle without relying solely on the VIN.
* **Vehicle Year** (`vehicle_year`, number, required): Four-digit model year.
* **Current Policy End Date** (`current_policy_end_date`, date, required): When existing coverage expires. This determines whether the request is a seamless extension or a reinstatement.
* **Requested Extension Start Date** (`requested_extension_start_date`, date, required): Should generally be the day after the current end date.
* **Requested Extension End Date** (`requested_extension_end_date`, date, optional): Leave blank if you chose a fixed duration above and the end date is implied.
* **Extension Duration** (`extension_duration`, select_one, required): Choose a standard term or "Other" and explain in the notes if you need a non-standard period.
* **Coverage Type Requested** (`coverage_type_requested`, select_one, required): The core coverage you want continued or changed for the extension period.
* **Additional Coverage Options** (`additional_coverage_options`, select_multiple, optional): Optional add-ons for the extension term.
* **Reason for Extension** (`reason_for_extension`, text, optional): One or two sentences, for example "lease extended three months" or "waiting on new policy underwriting."
* **Insurance Agent Name** (`insurance_agent_name`, text, optional): If you have a named agent, include them so the request routes correctly.
* **Supporting Documents** (`supporting_document_note`, note, optional): This note field is just a checklist reminder. Attach actual documents through your insurer's secure portal or email, not through this form.

## Before publishing

This form collects a request for an insurance extension; submitting it does not create, extend, or guarantee coverage, and it does not quote a premium. All terms, eligibility, and pricing are set by the insurer and may require underwriting, proof of registration or inspection, and payment before coverage is bound. Do not use this form to collect payment information, driver's license numbers, or full VIN databases — route those through the insurer's secure systems and retain submissions only as long as needed for processing. Have your legal or compliance reviewer confirm that the wording ("request" vs. "renewal" vs. "extension") matches what your carrier actually offers in this jurisdiction, and replace placeholder coverage names with the exact products you sell.
