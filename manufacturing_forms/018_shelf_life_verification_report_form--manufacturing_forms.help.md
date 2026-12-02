# Shelf Life Verification Report Form - Help Guide
## Purpose
This form records the outcome of a shelf life verification for a production batch. It is completed by a quality or production inspector and kept with the batch records. It captures the batch and product identity, production and expected expiration dates, the inspection date and result, observations, and any supporting evidence.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter the **Inspector Name** and, optionally, the **Inspector Role or Department**.
2. Enter the **Batch ID** and **Product Name** for the batch being verified.
3. Enter the **Production Date**, the **Stated Shelf Life Period**, and the **Expected Expiration Date** if known.
4. Enter the **Inspection Date** and select the **Inspection Result**.
5. Describe your **Observations**, and indicate whether **Evidence** is attached with details of where it is stored.
6. Optionally set the **Batch Status** and add any **Notes**, then submit the report.

## Field-by-Field Explanation
- **Inspector Name**: Enter the name of the person performing the verification.
  * Required: true
  * Type: text
  * Explanation: Attributes the report to the responsible inspector.
- **Inspector Role or Department**: Optional. Enter the department or role the inspector belongs to.
  * Required: false
  * Type: text
  * Explanation: Adds context about who performed the check.
- **Batch ID**: Enter the batch identifier for the products being verified.
  * Required: true
  * Type: text
  * Explanation: Links this report to the specific production batch.
- **Product Name**: Enter the name of the product or material covered by this report.
  * Required: true
  * Type: text
  * Explanation: Identifies what the report applies to.
- **Production Date**: Enter the date the batch was produced.
  * Required: true
  * Type: date
  * Explanation: The starting point for the shelf life period.
- **Stated Shelf Life Period**: Optional. Enter the shelf life stated on the product, e.g. 12 months.
  * Required: false
  * Type: text
  * Explanation: The shelf life claim against which the batch is verified.
- **Expected Expiration Date**: Optional. Enter the expected expiration date for the batch.
  * Required: false
  * Type: date
  * Explanation: The calculated expiration based on the production date and stated shelf life.
- **Inspection Date**: Enter the date the shelf life verification was performed.
  * Required: true
  * Type: date
  * Explanation: Records when the verification took place.
- **Inspection Result**: Select the outcome of the shelf life verification.
  * Required: true
  * Type: select_one
  * Options: Passed, Failed
  * Explanation: The overall outcome of the check.
- **Observations**: Optional. Describe what you inspected and any findings.
  * Required: false
  * Type: text
  * Explanation: Documents the reasoning behind the result.
- **Evidence Attached**: Select Yes if supporting documents are attached to this report.
  * Required: false
  * Type: select_one
  * Options: Yes, No
  * Explanation: Confirms whether evidence backs the report.
- **Evidence Details**: Optional. List the documents attached or where they are stored.
  * Required: false
  * Type: text
  * Explanation: Points to the records that support the verification.
- **Batch Status**: Optional. Select the record status to apply to this batch.
  * Required: false
  * Type: select_one
  * Options: Active, Inactive, Archived
  * Explanation: An administrative flag for how the batch record is handled.
- **Notes**: Optional. Add any other information relevant to this verification.
  * Required: false
  * Type: text
  * Explanation: Space for context not captured elsewhere.

## Before Publishing
- This form documents an internal verification; it does not by itself certify regulatory or food-safety compliance. Do not present a passed result as an official shelf life approval unless the organization's quality process and any applicable regulations actually support that.
- A failed result should trigger a defined action, such as holding the batch or opening a non-conformance record. State in your process who reviews failed reports and what happens next.
- Keep completed reports with the batch records so results can be traced if the product is reviewed later.
- The expected expiration date on this form should match the product labeling; if it does not, note the discrepancy in Observations.
- Limit who can submit and sign off on the report to trained quality or production staff.

## Tips
- Confirm the production date and stated shelf life against the batch records before entering them.
- Attach or reference the evidence behind a passed or failed result so the decision is documented.
- Add follow-up context in Notes when the result requires an action outside this form.
