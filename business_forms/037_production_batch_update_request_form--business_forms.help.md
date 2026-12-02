# Production Batch Update Request Form - Help Guide
## Purpose
This form lets production staff and managers formally request a status change to an existing production batch, such as moving a batch from In Progress to Complete, or marking it Cancelled. It captures the requester's contact details, the product and batch being changed, the current and requested status, a reason for the request, and any supporting documentation link. The production team uses the submissions to review changes before they are applied in the system, keeping the batch history auditable.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your name and email address so the production team can respond to your request.
2. Identify the product and the specific batch that needs the update.
3. Select the current production status of the batch, then the status you are requesting.
4. Provide a clear reason for the request, and add a documentation link or comments if needed.
5. Review your entries and submit the form.

## Field-by-Field Explanation

* **Your Name** (`requester_name`): The person submitting the request.
* **Your Email Address** (`requester_email`): Where the production team sends status updates about the request.
* **Product Name** (`product_name`): The product the batch belongs to.
* **Product ID** (`product_id`): Optional. The product identifier from your inventory system, useful for finding the right record.
* **Batch ID** (`batch_id`): The specific batch being updated. Double-check this against your batch records.
* **Current Production Status** (`current_status`): The status the batch has right now.
* **Requested Production Status** (`requested_status`): The status you want the batch moved to.
* **Requested Update Date** (`update_date`): Optional. When the change should take effect.
* **Reason for Request** (`request_reason`): A clear explanation of why the update is needed, such as a quality issue, a canceled order, or completed work.
* **Documentation Link** (`documentation_link`): Optional. A link to supporting documents like inspection or approval reports.
* **Additional Comments** (`additional_comments`): Optional. Anything else the production team should know.

## Before Publishing
Before you use this form in production, confirm who should be able to submit requests and whether the requester contact fields are needed for your process, since some teams route approvals by product line instead. Make sure the status options match the actual states your production system supports; adding or renaming an option here can create mismatches with the system of record. Decide whether the documentation link should be required for certain status changes, such as moving a batch to Cancelled, and state that rule in the form description. The form captures requests for change only, so do not present it as an approval mechanism unless your team has decided that submitting it grants approval.
