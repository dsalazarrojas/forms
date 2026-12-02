# Digital Library Resource Access Consent Form - Help Guide

## Purpose
Libraries use this form to grant a patron access to licensed digital collections such as e-books, research databases, case study archives, and course reserves. It records who is requesting access, which collections they need, and what they will use them for. By signing, the patron accepts the publisher usage terms that keep the library's licenses in good standing.

## How To Complete This Form
1. Enter your name, email, and library card number so staff can verify your account.
2. Identify your library type and select every digital collection you need.
3. Tell us the purpose of your use and the dates you need access.
4. Read the usage terms summary, answer the terms question, choose any optional permissions, and sign.

## Field-by-Field Explanation
* **Patron Full Name** (`patron_name`, text): Your name as registered with the library.
* **Email Address** (`patron_email`, email): For access confirmations and reminders.
* **Library Card Number** (`library_card_number`, text): Verifies your borrowing account.
* **Library Type** (`institution`, select_one): University, public, school, or corporate library.
* **Resources Requested** (`resource_type`, select_multiple): The digital collections you are asking to use.
* **Purpose of Use** (`access_purpose`, select_one): Coursework, research, professional development, or personal learning.
* **Access Start Date** (`access_start_date`, date): When access begins.
* **Access End Date** (`access_end_date`, date): When access ends; blank means end of the current term.
* **Usage Terms Summary** (`terms_summary`, note): Explains individual-use limits, no credential sharing, and no bulk downloading.
* **Usage Terms Decision** (`usage_terms_consent`, select_one): Whether you accept those terms.
* **Additional Permissions** (`data_consent`, select_multiple): Optional consent to anonymous statistics and library newsletters.
* **Patron Signature** (`patron_signature`, text): Typing your legal name signs the form.

## Before publishing
- The publisher license agreements control what patrons may actually do with each resource; this form records consent but does not override those contracts, so keep the full terms linked from your library website.
- Update the Resources Requested list whenever subscriptions change so patrons never agree to collections you no longer license.
- Review the Additional Permissions wording against applicable privacy rules (for example FERPA for school libraries or GDPR for EU patrons), and only collect statistics your privacy notice discloses.
- If your patrons include children under the digital-consent age in your jurisdiction, require a parent or guardian to complete this form on their behalf.
