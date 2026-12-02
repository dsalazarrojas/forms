# Durable Power Of Attorney Form - Help Guide

## Purpose
This form collects the details needed to prepare a durable power of attorney, which lets you (the grantor) appoint a trusted person (the attorney-in-fact) to manage your financial, legal, real-estate, or health care affairs. It is filled out by the grantor, usually with the help of the appointed person or an advisor, and it records the grantor's identity, the appointed agent's contact information, the powers being granted, and the witness and notary details required for execution.

## How To Complete This Form
To complete this form, follow these steps:

1. Enter your personal details as the grantor: first name, last name, address, city, state, ZIP code, and date of birth.
2. Provide the full name, address, email, and phone number of the attorney-in-fact you are appointing.
3. Select the areas of authority you are granting in "Powers Granted", and describe each granted power in the accompanying document.
4. Set the "Effective Date" and, if you want the authority to end, the "Expiration Date".
5. Have two witnesses provide their names and sign for your signature. Include notary information if your state requires notarization.
6. Record the "Date Signed" when you and your witnesses sign the document.

## Field-by-Field Explanation

* **Grantor First Name** (`first_name`, `text`, required): Your first name, as the person granting the power of attorney.
* **Grantor Last Name** (`last_name`, `text`, required): Your last name, as the person granting the power of attorney.
* **Residential Address** (`address`, `text`, required): Your current street address.
* **City** (`city`, `text`, required): The city where you reside.
* **State** (`state`, `text`, required): The state where you reside.
* **ZIP Code** (`zip`, `text`, required): Your postal code.
* **Date Of Birth** (`date_of_birth`, `date`, required): Your date of birth, used to identify you as the grantor.
* **Attorney-In-Fact Full Name** (`agent_name`, `text`, required): The full name of the person you are appointing to act on your behalf.
* **Attorney-In-Fact Address** (`agent_address`, `text`, required): The mailing address of the person you are appointing.
* **Attorney-In-Fact Email** (`agent_email`, `email`, required): A contact email for the person you are appointing.
* **Attorney-In-Fact Phone** (`agent_phone`, `text`, required): A contact phone number for the person you are appointing.
* **Powers Granted** (`powers_granted`, `select_multiple`, required): Select the areas of authority you are granting.
* **Effective Date** (`effective_date`, `date`, required): The date this power of attorney takes effect.
* **Expiration Date** (`expiration_date`, `date`, optional): The date the authority ends, if you want it to expire.
* **Name Of Witness 1** (`name_of_witness_1`, `text`, required): The full name of the first witness to your signature.
* **Signature Of Witness 1** (`signature_of_witness_1`, `note`, required): Have the first witness sign in the provided space.
* **Name Of Witness 2** (`name_of_witness_2`, `text`, required): The full name of the second witness to your signature.
* **Signature Of Witness 2** (`signature_of_witness_2`, `note`, required): Have the second witness sign in the provided space.
* **Notary Public Name** (`notary_name`, `text`, required): The full name of the notary who will notarize the document.
* **Notary Public Signature** (`notary_signature`, `note`, required): Have the notary sign and stamp in the provided space.
* **Date Signed** (`execution_date`, `date`, required): The date you and your witnesses sign this document.

## Before Publishing
A durable power of attorney is a legally binding document, and requirements vary by state and by the type of authority granted. Before publishing or executing it, verify your state's rules on signing, witnessing, notarization, and whether the power of attorney is durable (surviving your incapacity). This form does not provide legal advice and should be reviewed by an attorney qualified in your state. Do not imply that this form creates legal validity on its own.
