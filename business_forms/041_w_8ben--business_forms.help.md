# Foreign Beneficiary Tax Status Form - Help Guide

## Purpose

This form collects the tax-status information a payer needs when it pays income to individuals located outside the United States. It is filled out by the foreign beneficiary who will receive wages, interest, dividends, royalties, or other US-source income and it records their residence, tax ID, and any tax treaty benefit they intend to claim. The answers help the payer decide what withholding rate applies. **This form is not the official IRS Form W-8BEN, and submitting it does not, by itself, satisfy any tax filing obligation.**

## How To Complete This Form

1. Enter your legal name and confirm whether you are a person who is not a US citizen or resident.
2. Provide your country of tax residence and - if available - your US citizenship country.
3. Enter your date of birth and permanent residence address located, physically, outside the United States.
4. Optionally add a different mailing address, your foreign tax identification number, and any account reference.
5. If you intend to claim a tax treaty benefit, name the treaty country and article involved.
6. Finish by confirming your certification and the date.

## Field-by-Field Explanation

* **Legal Name** (`legal_name`, Text, Required): The full legal name as it appears on your passport or national ID.
* **Are You a Foreign Person?** (`is_foreign_person`, Select One, Required): For US withholding purposes, W-8BEN-type forms apply to individuals who are not US citizens or residents. Answer honestly; this drives the whole statement.
* **Country of Tax Residence** (`resident_country`, Text, Required): The country where you are a tax resident - not necessarily where you were born.
* **Country of Citizenship** (`citizenship_country`, Text, Optional): Include any country the payer may need to see for treaty purposes.
* **Date of Birth** (`date_of_birth`, Date, Required): Matches the identification you provide.
* **Permanent Residence Address** (`permanent_address`, Text, Required): A street address located outside the United States.
* **Permanent Residence City / Country** (`permanent_city`, `permanent_country`, Text, Required): The city and country of your permanent address.
* **Mailing Address If Different** (`mailing_address`, Text, Optional): Only if mail should go somewhere different from your residence.
* **Foreign Tax Identification Number** (`foreign_tax_id`, Text, Optional): The TIN issued by your country of residence if you have one; not required for every country.
* **Account or Contract Reference** (`reference_number`, Text, Optional): An invoice or contract number that connects this form to the payment record.
* **Contact Phone Number** (`contact_phone`, Text, Optional): Reachout number for clarifications.
* **Claim a Tax Treaty Benefit** (`treaty_claim`, Select One, Required): Marks whether you are invoking a tax treaty between your residence country and the US.
* **Treaty Country** (`treaty_country`, Text, Optional): The treaty country behind the claim if you marked yes.
* **Treaty Article and Income Type** (`treaty_article`, Text, Optional): The exact treaty provision and income category you rely on; leave blank if unsure.
* **Income Types** (`income_types`, Select Multiple, Optional): The kinds of income expected - dividends, interest, royalties, etc.
* **Certification** (`certification`, Select One, Required): You must consent to the accuracy of the data; the statement cannot be processed otherwise.
* **Printed Name of Signer** / **Certification Date** (`signatory_name`, `certification_date`): Complete to match the person who filed the data.

## Before Publishing

This information requests sensitive tax and identity details, so do not present this page as the official IRS Form W-8BEN or imply that submitting it satisfies US tax requirements - that would require the actual IRS document, wet signature or accepted electronic filing, and a certification line by the beneficial owner. Because this form simply collects facts, do not add steps that imply the value of a treaty benefit has been validated; a treaty claim requires review by a qualified accountant or the payer. Make clear that the person filling the form must confirm the treaty country matches their actual residence work for tax purposes. Protect the responses: use a secure transfer and retention policy, and never ask for a social security number inside this form - the fields it collects are the foreign TIN plus residence details, not US SSNs. State how long records are kept and who is authorized to view them.