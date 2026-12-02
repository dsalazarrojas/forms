# House Association Direct Deposit Form - Help Guide

## Purpose
This form lets a house association member enroll a bank account for direct deposit, for example to pay association dues or to receive reimbursements and assessments. Members use it to provide their account and contact details so the association can set up the deposit correctly. It collects the account holder's name and address, the bank name, routing and account numbers, and the purpose of the deposit.

## How To Complete This Form
1. Enter the first and last name of the account holder.
2. Provide the street address, city, state, and ZIP or postal code for the account.
3. Enter the bank name, routing number, and account number. Double-check these, since an error can send a payment to the wrong account.
4. Enter the account holder name exactly as it appears on the bank account.
5. Provide an email and phone number for confirmation, if you wish.
6. Select the deposit category, enter the expected deposit date and time if known, and add any notes.
7. Review the banking details carefully before submitting.

## Field-by-Field Explanation
* **First Name** (`first_name`, text, required): Enter the first name of the account holder.
* **Last Name** (`last_name`, text, required): Enter the last name of the account holder.
* **Street Address** (`street`, text, required): Enter the street address associated with the account.
* **City** (`city`, text, required): Enter the city for the address.
* **State** (`state`, text, required): Enter the state or province for the address.
* **ZIP / Postal Code** (`zip`, text, required): Enter the ZIP or postal code for the address.
* **Bank Name** (`bank_name`, text, required): Enter the name of the bank where the account is held.
* **Routing Number** (`routing_number`, text, required): Enter the 9-digit routing number for the account, keeping any leading zeros.
* **Account Number** (`account_number`, text, required): Enter the account number for direct deposit.
* **Account Holder Name** (`account_holder_name`, text, required): Enter the name on the bank account, exactly as it appears on the account.
* **Email** (`email`, email, optional): Enter an email address where the association can confirm the direct deposit setup.
* **Phone** (`phone`, text, optional): Enter a phone number where the association can reach you if needed.
* **Deposit Category** (`category`, select one, required): Select what this direct deposit is for, such as association dues, reimbursement, or assessment.
* **Deposit Date** (`date`, date, optional): Enter the date the deposit is expected, if known.
* **Deposit Time** (`time`, time, optional): Enter the expected time of the deposit, if relevant.
* **Notes** (`note`, text, optional): Add any additional information about the direct deposit request.

## Before Publishing
This form collects sensitive bank account details, so distribute it only over a secure channel and restrict access to the association's authorized financial staff. Ask the member to confirm the account is theirs, and confirm the account holder name and number against the bank account to avoid misdirected payments. Do not imply that a deposit is guaranteed by a specific date, and follow your association's policies for storing and securely discarding banking information. Keep the routing number as text so it is not truncated and the member's leading zeros are preserved.
