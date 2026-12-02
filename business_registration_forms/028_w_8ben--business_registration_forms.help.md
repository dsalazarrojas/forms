# W-8BEN Information Collection Worksheet - Help Guide

## Purpose
This worksheet helps a payer, platform, or finance team collect the identity details needed to prepare IRS Form W-8BEN for a non-US individual receiving US-source income. You provide your legal name, permanent foreign address, country of citizenship, and any tax identification numbers you hold. The collector uses these answers to fill out the official W-8BEN on your behalf or to guide you through it. This worksheet is **not** the official IRS form and cannot be filed in its place.

## How To Complete This Form

1. Enter your full legal name exactly as it appears on your tax return or passport.
2. Provide your permanent residential address outside the United States (city, state/province, postal code).
3. Give your country of citizenship and date of birth, plus any foreign or US taxpayer numbers you hold.
4. Add notes if anything needs explanation — for example, why you do not have a tax identifying number.

## Field-by-Field Explanation

* **Internal Reference ID** (`form_id`, text): Your organization's reference number for this record, if assigned.
* **Tax Year** (`tax_year`, number): The calendar year this information applies to.
* **Full Legal Name** (`name`, text, required): Exactly as shown on your income tax return or passport.
* **Permanent Residential Address** (`address`, text, required): Street and number of your permanent home outside the US — not a mailing intermediary.
* **City** (`city`, text, required): City of permanent residence.
* **State or Province** (`state`, text): State, province, or region, where applicable.
* **Postal Code** (`zip`, text, required): Postal or ZIP code of residence.
* **Doing-Business-As Name** (`business_name`, text): Trade name tied to this income, if any.
* **Country of Citizenship** (`country_citizenship`, text, required): The country that issued your passport.
* **Date of Birth** (`date_of_birth`, date): Used to match your record to tax documents.
* **Foreign Tax Identifying Number** (`foreign_tax_id`, text): Taxpayer number issued by your country of residence, if any.
* **US Taxpayer ID (SSN or ITIN)** (`us_tin`, text): Only if the IRS has issued you one; otherwise leave blank.
* **Additional Notes** (`notes`, note): Explanations such as why no tax identifying number is available.

## Before publishing
- Make unmistakably clear that certification for US tax withholding must be made on the official IRS Form W-8BEN (or successor revision); this worksheet is a preparatory aid only and must never be accepted or submitted as the form itself. Do not brand it as IRS-approved.
- Taxpayer identification numbers are highly sensitive: restrict who can view submissions, encrypt storage, and purge records on a defined schedule consistent with your retention policy.
- If your organization is acting as a withholding agent, have tax counsel confirm which data points you actually need before adding fields — collecting more identity data than necessary increases breach impact.

## Tips
* Copy your name spelling directly from your passport — mismatches delay withholding-rate determinations.
* Never enter more ID numbers than you actually hold; leave the rest blank rather than guessing.
* Keep a copy of whatever official form your payer ultimately certifies, and note its date alongside this worksheet's reference ID.
