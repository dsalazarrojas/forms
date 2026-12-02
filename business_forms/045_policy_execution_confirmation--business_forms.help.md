# Policy Execution Confirmation Form - Help Guide

## Purpose
This form creates a verifiable record that a specific workplace policy was carried out and reviewed. It is used by the staff member who performed the action and the manager who verifies it. The form captures who acted, when it happened, and the acknowledgments from both sides, so the organization has a clear audit trail for later review.

## How To Complete This Form
1. Enter the policy name or reference number and the name of the person who executed it.
2. Record the date and time the action was carried out and indicate whether it was done by staff.
3. Have the staff member and manager each record their acknowledgment and any comments.
4. Add sign-off and form-completion dates, review for accuracy, and then submit.

## Field-by-Field Explanation
* **Policy Name or Number** (`policy_name`, text, required): Official identifier of the policy, for example Dress Code Policy 4.2 or Remote Work Policy 2024-07.
* **Executed By** (`executed_by`, text, required): Full name of the individual who carried out the policy action.
* **Date Executed** (`date_executed`, date, required): Calendar date the action occurred.
* **Time Executed** (`time_executed`, time, optional): Time the action occurred.
* **Executed by Staff Member?** (`executed_by_staff`, select_one, required): Whether the action was performed by internal staff.
* **Staff Acknowledgment** (`staff_acknowledgment`, select_one, optional): Staff member's confirmation status.
* **Manager Acknowledgment** (`manager_acknowledgment`, select_one, optional): Manager's review outcome.
* **Manager Review Date** (`manager_acknowledgment_date`, date, optional): Date the manager completed their review.
* **Sign-Off Date** (`executed_by_date`, date, optional): Date the executing person signed off on the confirmation.
* **Sign-Off Time** (`executed_by_time`, time, optional): Time the executing person signed off.
* **Staff Comments** (`staff_comment`, note, optional): Details of what was done, evidence referenced, or any exceptions.
* **Manager Comments** (`manager_comment`, note, optional): Manager's notes, conditions, or required follow-up.
* **Form Completion Date** (`execution_confirmation_form_completed_date`, date, required): Date this form was fully completed and submitted.
* **Form Completion Time** (`execution_confirmation_form_completed_time`, time, optional): Time this form was fully completed.

## Before Publishing
This form documents that a process was followed; it does not by itself prove legal compliance, regulatory approval, or that the policy is sufficient for your obligations. Customize the policy naming convention to match your internal register, decide who is authorized to execute and approve, and set how long confirmations are retained. Avoid adding language that guarantees compliance with employment, safety, or financial regulations unless counsel has reviewed it. Store completed forms with access controls appropriate for personnel and operational records.

## Tips
* Enter the policy reference exactly as it appears in your policy register to avoid mismatched records.
* Keep staff and manager comments factual and concise, noting what evidence was checked rather than general claims.
* Complete manager acknowledgment promptly so the audit trail does not show long gaps between execution and review.
