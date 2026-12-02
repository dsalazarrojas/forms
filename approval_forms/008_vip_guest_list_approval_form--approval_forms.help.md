# VIP Guest List Approval Form

## Purpose
This form is used by event staff, sponsors, or organizers to request that a guest be added to the VIP list for a specific event. It collects the requester's contact information, the guest's identifying details, the event name and date, and the business reason for VIP status. The designated approver then records the decision, comments, and reviewer name to complete the workflow.

## How to Complete This Form
1. Enter your name and email as the requester.
2. Provide the VIP guest's full name, affiliation, and contact details if available.
3. Enter the event name, event date, and a brief justification for VIP inclusion.
4. Note any special requests or accommodations, then submit for review.
5. Approvers: complete the Approval Decision, Reviewer Comments, and Reviewed By fields when processing the request.

## Field-by-Field Explanation
* **Requester Full Name** (`requester_name`, text, required): Person submitting the request and receiving the decision.
* **Requester Email Address** (`requester_email`, email, required): Where the approval outcome will be sent.
* **VIP Guest Full Name** (`guest_name`, text, required): Guest name as it should appear on the VIP list and credentials.
* **Guest Affiliation or Organization** (`guest_affiliation`, text, optional): Company, title, or group.
* **Guest Email Address** (`guest_email`, email, optional): Contact for verification if needed.
* **Guest Phone Number** (`guest_phone`, text, optional): Alternate contact.
* **Event Name** (`event_name`, text, required): The event for which VIP access is requested.
* **Event Date** (`event_date`, date, required): Date of the event.
* **Justification for VIP Inclusion** (`justification`, text, required): Reason this guest merits VIP status (e.g., speaker, sponsor, honoree).
* **Special Requests or Accommodations** (`special_requests`, text, optional): Seating, access, dietary, or security needs.
* **Approval Decision** (`approval_decision`, select one, optional): Reviewer selects Approved, Denied, or Pending Review.
* **Reviewer Comments** (`reviewer_comments`, text, optional): Conditions or rationale for the decision.
* **Reviewed By** (`reviewed_by`, text, optional): Name of the approver.

## Before Publishing
Set the approver and notification workflow before going live: decide who has authority to approve, where submissions are routed, and how requesters and guests are notified, and restrict approval fields to authorized reviewers only. Publish the criteria for VIP inclusion and any capacity limits so decisions are consistent, and state that approval through this form does not guarantee venue access until the guest is confirmed on the official list and receives credentials. Keep guest contact data private, share it only with staff who need it for hosting or security, and retain approved lists only as long as needed for the event.
