# Software Development Records Release Consent Form - Help Guide

## Purpose

This form documents permission to hand software development records — source code exports, technical documentation, test results, or project archives — to another party. It is used by development leads, project managers, and records custodians when a client, partner, auditor, or new vendor requests access to development materials. It records what is being released, who is receiving it, who owns the decision, and whether consent was actually obtained and signed.

## How To Complete This Form

1. Enter the **Records Release Date** — when the materials will be handed over.
2. Enter the **Developer or Team Name** that produced the records.
3. List any **Sensitive Records Included**, such as confidential designs or customer data references.
4. Describe the **Release Details**: exactly what is being released, to whom, and by what method.
5. Enter the **Release Owner Email** for the person accountable for the handover.
6. Add the **Primary Contact Name** and **Primary Contact Phone** for questions about the release.
7. Optionally add an **Alternate Contact Phone** and **Alternate Contact Email** as backups.
8. Answer **Consent Obtained?** once the records owner has agreed to the release.
9. Answer **Signed Consent on File?** once the signed authorization is stored.

## Field-by-Field Explanation

* **Records Release Date** (`release_date`): The date the records leave your control. Leave blank until the handover is scheduled.
* **Developer or Team Name** (`developer_name`): The original author or team, so future readers know where the material came from.
* **Sensitive Records Included** (`sensitive_records`): Anything confidential, proprietary, or containing personal information. Credentials, API keys, and secrets should be removed before release, not just listed here.
* **Release Details** (`release_details`): A precise description — for example, "v2.3 repository archive plus API docs, delivered to Northwind Ltd. via encrypted download link."
* **Release Owner Email** (`contact_email`): Email of the internal person accountable for approving and completing this handover.
* **Primary Contact Name** (`release_contact_name`): Who recipients should contact with questions about the released material.
* **Primary Contact Phone** (`release_contact_phone`): Phone number for that primary contact.
* **Alternate Contact Phone** (`release_contact_phone_alt`): Backup number while the primary contact is away.
* **Alternate Contact Email** (`release_contact_email_alt`): Backup email address for the same purpose.
* **Consent Obtained?** (`consents_given`): Select *Yes* only after the records owner has clearly agreed to this specific release.
* **Signed Consent on File?** (`consents_signed`): Select *Yes* only after the signed authorization document is saved where your team can retrieve it.

## Before Publishing

* Do not hand over records marked "Consent Obtained: No" or without a signed authorization on file — verbal agreement alone is hard to verify later.
* Check your contracts first: client-owned code, employee personal data, or third-party licensed components may need permission this form cannot grant, and this form is not legal advice.
* Scrub secrets (passwords, tokens, signing keys) from anything you release; listing them in the sensitive-records field does not protect them.
* Keep the completed form with the release itself so the approval trail travels with the material, and set a reminder to revoke access when the agreed purpose ends.
