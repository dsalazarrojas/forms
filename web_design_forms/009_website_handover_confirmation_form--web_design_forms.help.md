# Website Handover Confirmation Form - Help Guide

## Purpose
This form creates a shared written record that a website has moved from designer to client. It is used by freelance designers, agencies, and clients at site launch or account transfer to confirm what was delivered, where it is hosted, and who is responsible going forward. Both parties complete and retain a copy to prevent later disputes about scope or access.

## How To Complete This Form
Enter the live website URL, transfer date and time, and the method used to hand over access. Add client and designer names and emails, then record hosting and domain details from your provider. Select the site status, check deliverables confirmed, describe next steps and the support window, add any outstanding comments, and have both client and designer select their confirmations.

## Field-by-Field Explanation
* **Website URL** (`website_url`, text, required): Canonical URL being transferred, e.g. https://example.com.
* **Transfer Date** (`transfer_date`, date, required): Day ownership and edit rights moved to the client.
* **Transfer Time** (`transfer_time`, time, optional): Approximate time for audit purposes.
* **Transfer Method** (`transfer_method`, select one, required): How access changed hands — CMS ownership transfer, registrar move, hosting handover, secure credential share, or other.
* **Client Name** (`client_name`, text, required): Person now responsible for content, renewals, and permissions.
* **Client Email** (`client_email`, email, required): Address where final files, logins, and documentation were sent — use a monitored inbox.
* **Client Phone** (`client_phone`, text, optional): Optional escalation number for the first weeks after launch.
* **Designer Name** (`designer_name`, text, required): Individual or studio handing over the site.
* **Designer Email** (`designer_email`, email, optional): Contact for contracted post-handover support.
* **Hosting Details** (`hosting_details`, text, optional): Host name, plan, renewal date, or a pointer to where those details are documented.
* **Domain And DNS Details** (`domain_details`, text, optional): Registrar, expiry, and any DNS records the client must not change.
* **Website Status At Handover** (`website_status`, select one, required): Live and verified, live with minor issues, staging awaiting review, or offline pending publish.
* **Deliverables Confirmed** (`deliverables_confirmed`, select multiple, optional): Check source files, admin credentials, domain access, analytics, and training as applicable.
* **Next Steps and Support Window** (`next_steps`, text, optional): Maintenance plan, renewal responsibilities, support hours, and response expectations.
* **Additional Comments** (`additional_comments`, text, optional): Known bugs, pending content, or follow-up tasks both parties have acknowledged.
* **Client Confirmation** (`client_confirmation`, select one, required): Client either confirms acceptance or flags that questions remain before accepting.
* **Designer Confirmation** (`designer_confirmation`, select one, required): Designer either confirms all agreed deliverables are provided or notes that handover is incomplete.

## Before publishing
Customize hosting, domain, and support language to your actual contract — do not promise unlimited fixes, uptime, or security guarantees beyond what you deliver. Send credentials via a password manager or other secure channel, never in the form itself or by plain email, and instruct the client to change and store them securely. Add your data-processing terms if analytics or user data transfers with the site, and note domain and hosting renewal ownership so the client does not lose the domain. Both parties should keep a PDF export of this confirmation with timestamps.

## Tips
* Verify the site loads on the client's network and credentials work before either party confirms.
* List excluded items explicitly in comments so scope is unambiguous after handover.
