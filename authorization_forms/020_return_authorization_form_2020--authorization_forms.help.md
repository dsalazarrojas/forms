# Equipment Return Authorization Form - Help Guide

## Purpose

This form lets employees request authorization to return company property — equipment, tools, or other materials — that they no longer need, or that is defective, damaged, or wrong. Employees use it to record what they are returning and why; managers use the same form to review the request and mark it Approved or Denied. It collects the item details, the return reason, the requested return date, and the manager's decision so returns stay tracked and auditable.

## How To Complete This Form

1. Fill in the required fields marked with an asterisk (*): Employee Name, Employee Email, Item to Return, Return Reason, Requested Return Date, and Authorization Status.
2. The fields in the second half of the form (Authorization Status, Approver Name, Approval Date, Approval Notes) are for the reviewing manager to complete. As an employee, leave them blank and submit when your details are ready.
3. If you are unsure about any field, refer to the field-by-field explanation below.

## Field-by-Field Explanation

* **Company** (`company`, text, optional): Company or department you belong to, if it is not already shown above the form.
* **Employee Name** (`employee_name`, text, required): Full name of the employee requesting the return.
* **Employee Role** (`employee_role`, select_one, optional): Your job title. Choose from Intern, Team Leader, Manager, or Other.
* **Employee Email** (`employee_email`, email, required): Your work email. The return status is sent to this address.
* **Manager Name** (`manager_name`, text, optional): The manager who will review and authorize this return.
* **Item to Return** (`item_description`, text, required): Name or description of the equipment, tool, or material being returned, including the model or serial number if it has one.
* **Quantity to Return** (`item_quantity`, text, optional): How many units you are returning, for example 2.
* **Item Condition** (`item_condition`, select_one, optional): Current condition of the item so the inspection can be planned. Choose New, Good, Fair, or Damaged.
* **Return Reason** (`return_reason`, select_one, required): Why the item is being returned. Choose the option that fits best, or Other and explain in Additional Details.
* **Requested Return Date** (`return_date`, date, required): The date you plan to hand the item over or drop it off.
* **Additional Details** (`return_details`, text, optional): Notes that help the reviewer, such as missing parts or where the item is stored.
* **Authorization Status** (`return_status`, select_one, required): Completed by the manager after review. Choose Pending Review, Approved, or Denied.
* **Approver Name** (`approver_name`, text, optional): The manager who authorized the return.
* **Approval Date** (`approval_date`, date, optional): The date the manager reviewed and decided on the request.
* **Approval Notes** (`approval_note`, text, optional): Manager note explaining the decision or any follow-up steps.
* **Return Notice** (`return_notice`, note, optional): Information only — by submitting, the employee confirms the item is in their possession and ready to be returned.

## Before Publishing

* **Manager-only fields**: Authorization Status, Approver Name, Approval Date, and Approval Notes are completed by the reviewer, not the employee. Decide whether to keep them on this single form (and instruct staff to leave them blank) or move them to a separate internal review form so employees cannot see each other's decisions.
* **Date rules**: Set the Requested Return Date picker to disallow past dates and to cap how far in advance a return can be requested, so submissions match your actual return process.
* **Reason options**: Make sure the Return Reason options match your company's restocking and return policy. If you approve exchanges or restocking fees, state that near the form so expectations are clear.
* **Regulated equipment**: If this form handles returns of safety gear, laptops, or sensitive hardware, add who must sign off and where the returned item must be logged. Confirm the items are inspected before the return is closed out.
* **Notifications**: Point the email confirmation to the manager inbox your team actually monitors, so approvals are not missed.
