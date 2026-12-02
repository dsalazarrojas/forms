# Online Store Domain Update Request - Help Guide
## Purpose
This form is used by the owner or authorized staff of an online store to request a change to the store's domain, such as switching to a new domain name or updating where the domain points. It collects the current and new domain, the type of change, the reason, contact details for the person responsible, and the business identity on record so the request can be verified and processed.

## How To Complete This Form
To complete this form, follow these steps:

1.  Confirm you are authorized to make this change. A domain update is a significant change that will eventually affect where your online store is found.
2.  Enter the current and new domain names, and choose the type of change from the drop-down.
3.  Explain why the change is needed, then provide the contact and business details exactly as they are registered for the domain.
4.  Fill in the technical fields (IP address, port, timezone) only if you know them and they are needed for the new hosting setup, then note anything else the domain team should know before you submit.

## Field-by-Field Explanation
- **Domain Change Request** (`domain_change_request`, `text`, required): Give a short summary of the domain update you are requesting.
- **Current Domain** (`current_domain`, `text`, required): Enter the domain name currently in use, for example mystore.com.
- **New Domain** (`new_domain`, `text`, required): Enter the new domain name you want to use, for example mynewstore.com.
- **Domain Change Type** (`domain_change_type`, `select_one`, required): Choose the kind of change you are requesting so it is routed to the right team, such as changing the domain name or transferring the registrar.
- **Other Change Details** (`domain_change_other`, `text`, optional): If you selected "Other" above, describe the domain change you need.
- **Reason for Change** (`reason_for_change`, `text`, required): Explain why you are updating the domain, for example a brand change or getting away from a third-party registrar.
- **Additional Comments** (`additional_comments`, `text`, optional): Add any extra context that helps process the request, such as a launch date or deadline.
- **Contact Person** (`contact_person`, `text`, required): Enter the name of the person responsible for this change.
- **Contact Email** (`contact_email`, `email`, required): Enter the email of the contact person, used for confirmations and authorization messages.
- **Contact Phone** (`contact_phone`, `text`, required): Enter a phone number for the contact person in case urgent confirmation is needed.
- **Business Name** (`business_name`, `text`, required): Enter the legal name of the business that owns the domain.
- **Business Address** (`business_address`, `text`, required): Enter the business street address recorded for the domain.
- **Business City** (`business_city`, `text`, required): Enter the city where the business is located.
- **Business State or Province** (`business_state`, `text`, optional): Enter the state or province, for example California.
- **Business ZIP or Postal Code** (`business_postal_code`, `text`, required): Enter the ZIP or postal code of the business.
- **Business Country** (`business_country`, `text`, required): Enter the country where the business is registered.
- **Business Type** (`business_type`, `select_one`, optional): Choose the type of business entity making the request.
- **Other Business Type** (`business_type_other`, `text`, optional): If you selected "Other" above, describe your business type.
- **Current Website URL** (`website_url`, `text`, required): Enter the full URL that currently points to your online store, for example https://mystore.com.
- **Expected New Website URL** (`new_website_url`, `text`, required): Enter the full URL you expect the store to use after the change, for example https://mynewstore.com.
- **Server IP Address** (`ip_address`, `text`, optional): Enter the IP address of the hosting server that should resolve to the domain, if you know it.
- **Port** (`port`, `text`, optional): Enter the port used if the site is served from a non-standard port; otherwise leave blank.
- **Server Timezone** (`timezone`, `text`, optional): Enter the server timezone if it differs from your local timezone.
- **Notes** (`notes`, `text`, optional): Enter any other information the domain team should know when processing this request.

## Before Publishing
- Restrict this form to authorized store owners or administrators: changing a domain or its registration details can disrupt the store and affect card payments, email delivery, and search ranking. Use a verification step (email confirmation, two-factor, or a company-approval workflow) rather than relying only on the form.
- Update the contact information and business details here with the exact details registered with the domain registrar, since mismatches can block the change or delay customer verification.
- Be clear in the form that submitting a request does not mean the change has happened: domain and nameserver updates can take hours or days to propagate, and the site may be briefly unavailable during the switch.
- Confirm the store keeps its SSL/TLS certificate updated for the new domain so customers do not see a security warning, and mention that in the guide if it applies to your hosting setup.