# Vehicle Repossession Authorization

## Purpose
This form documents a lienholder's written authorization for a licensed recovery agent to repossess a specific vehicle under defined conditions. It is used by lenders when an account meets the contractual basis for recovery and by recovery agencies as proof of assignment, scope, and timing. The form captures vehicle identity, account basis, service type, and responsible parties.

## How To Complete This Form
Enter the vehicle year, make, model, color, and 17-character VIN, along with the lender name, contact, and reason for repossession. Specify the requested recovery date, the type of service authorized, the assigned agency, and the assignment date and authorization status. Have the lender contact verify the details before the agent acts, and retain the signed authorization with the account file.

## Field-by-Field Explanation
* **Vehicle Year, Make, Model, Color, VIN** (`vehicle_year`, `vehicle_make`, `vin`, `vehicle_model`, `vehicle_color`, required): Precise vehicle identity; VIN is the controlling identifier if other fields conflict.
* **Date of Purchase or Loan Origination** (`vehicle_year_purchased`, date, optional): When the financing began, for account matching.
* **Estimated Current Value** (`vehicle_current_value`, number, optional): Market estimate to help assess recovery cost versus value.
* **Reason for Repossession** (`repossession_reason`, text, required): Factual contractual basis. Keep language objective.
* **Requested Repossession Date, Assignment Date, Assignment Time** (`repossession_date`, `assigned_date`, `assigned_time`): Timeline of authorization and requested action.
* **Current Account Status and Authorization Status** (`repo_status`, `repo_status2`, select_one, required): Two distinct fields — loan status versus whether this written authorization is active, on hold, or withdrawn.
* **Lender or Lienholder Name, Phone, Email** (`lender_name`, `lender_phone`, `lender_email`, required): Contact of the party with legal authority to authorize recovery.
* **Recovery Instructions and Lender Additional Notes** (`notes`, `lender_notes`, note, optional): Location limits, hours, safety notes, or conditions such as do not breach the peace.
* **Type of Recovery Service Authorized** (`repo_service`, select_one, required): Scope — full repossession, field visit only, or voluntary surrender coordination.
* **Assigned Agency or Agent** (`assigned_to`, text, required): Licensed entity that may act under this document.
* **Reporting Required? and Agent Acknowledgment Required?** (`report`, `comments`, select_one, optional): Whether updates and written acceptance are expected.

## Before Publishing
Repossession is heavily regulated and the rules differ by state and country — including requirements for licensed agents, notices to borrowers, prohibitions on breach of the peace, and handling of personal property. Have counsel review this template to match your jurisdiction's UCC and consumer protection requirements, and ensure you collect and retain proof of the borrower's default and the security interest separately. This form does not confer legal authority on its own and does not replace required pre- and post-repossession notices to the borrower. Limit access to this data, restrict distribution to licensed parties, and establish a clear process for withdrawing or cancelling the authorization in writing.
