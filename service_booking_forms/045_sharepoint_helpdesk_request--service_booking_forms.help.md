# SharePoint Helpdesk Request - Help Guide

## Purpose
This form lets employees request SharePoint assistance from the IT helpdesk, so site and permission changes are tracked instead of being handled ad hoc. Any staff member who needs access changes, a new site, or a site removed submits this request with the affected site and users. It collects the requester's contact details, the type of change, the site involved, the affected users, and any additional context the helpdesk needs.

## How To Complete This Form
To complete this form, follow these steps:

1.  Enter your full name and work email, plus a phone number if the helpdesk may call you.
2.  Write a short subject and a clear description of what you need done.
3.  Select the request type that best matches the action, such as adding a user to a group or creating a site.
4.  Enter the name or URL of the affected SharePoint site, and list the users affected by the change.
5.  Add any extra details and select which teams should be notified before submitting.

## Field-by-Field Explanation

* **Full Name** (`name`, text, required): Your name, so the helpdesk can address you and route the request correctly.
* **Email Address** (`email`, email, required): Your work email for updates on the request.
* **Phone Number** (`phone`, text, optional): A phone number, if the helpdesk may need to reach you by phone.
* **Subject** (`subject`, text, required): A one-line summary of the request.
* **Description of Request** (`description`, text, required): The problem or change you need, detailed enough that the helpdesk can act on it.
* **Request Type** (`request_type`, select_one, required): The SharePoint action required: add or remove a user from a group, update permissions, create or delete a site, or other assistance.
* **Affected Site or Site Collection** (`affected_site`, text, required): The name or URL of the site the request applies to. Without this, the helpdesk cannot act on the request.
* **Users Affected** (`affected_users`, text, optional): The names or work emails of the users whose access is being added, removed, or changed.
* **Additional Details** (`details`, note, optional): Extra context such as the group or permission level involved, or a deadline.
* **Notify These Teams** (`notify_teams`, select_multiple, optional): The teams to notify about the request, such as IT Department or SharePoint Admin, so the right people review it.

## Before publishing
Access and permission changes affect security, so confirm with your IT team that this form will not act on requests without the appropriate approval — for example, adding a user to a sensitive group should require a manager's sign-off, not just this form. Before going live, verify the request-type options match the workflows your SharePoint admins actually support, and add any fields you need for approval or cost tracking if your organization requires them. Handle the names and emails of affected users according to your organization's data-protection rules, since this form can contain personal data.
