# W-9 Taxpayer Information Request Form - Help Guide
## Purpose
This form gathers the basic contact and tax-classification details a business needs when it asks a payee for W-9 information (for example, before issuing a 1099). It is used by the payee to provide their legal name, address, and federal tax classification to the party requesting it, so the requester can complete its own records and reporting.

## How To Complete This Form
Enter your legal name exactly as shown on your tax return and add a business name only if it differs. Select your federal tax classification (and the LLC sub-classification if applicable), then enter your full mailing address and the name of the party requesting the information. Optionally list account numbers the request relates to, then confirm the certification statement.

## Field-by-Field Explanation
* **Important Notice** (`requester_notice`, note, optional): Clarifies this is an information-request aid, not the official IRS Form W-9.
* **Name as Shown on Tax Return** (`requester_name`, text, required): Legal name for tax reporting. Must match your return.
* **Business or Disregarded Entity Name** (`business_name`, text, optional): Business name if different from the legal name.
* **Federal Tax Classification** (`federal_classification`, select_one, required): How you are classified for federal tax purposes.
* **If LLC, Tax Classification** (`llc_classification`, select_one, optional): How the LLC is taxed, if applicable.
* **Street Address / City / State / ZIP Code** (`address`, `city`, `state`, `zip_code`, text, required): Mailing address on file.
* **Requesting Party or Business Name** (`requesting_party`, text, required): Who asked for the information.
* **Account Numbers** (`account_numbers`, text, optional): Accounts this information covers, if any.
* **Certification** (`certification`, select_one, required): Confirms the information is accurate to your knowledge.

## Tips
* Copy your name exactly from your most recent tax return — mismatches are a common reason for backup withholding notices.
* If you are an LLC, the "If LLC" field matters: select how the LLC is taxed, not just that it is an LLC.

## Before publishing
This form is not a substitute for the official IRS Form W-9 and does not itself satisfy IRS requirements. Do not collect Social Security numbers, EINs, or other taxpayer identification numbers through this form — those should only be provided on the official IRS form through a secure channel designated by the requester. Direct users to the current IRS Form W-9 instructions at irs.gov and advise them to consult a tax professional for classification questions. Do not imply that completing this form fulfills any tax filing obligation. Store any information collected here securely and limit access to staff who need it for reporting.
