# Security Access Control Request — Help Guide

## Purpose
The Security Access Control Request collects formal requests for physical or system access so the security team can review, approve, and provision access consistently. It is used by employees, contractors, and managers who need entry to a building, floor, lab, or IT resource. The form captures who is requesting access, what area is needed, why it is needed, the level and dates of access, and who authorizes it.

## How to Complete This Form
1. Enter your full name, work email, and department.
2. Describe the specific area or resource you need (e.g., "Building B, 3rd floor server room").
3. Select the access level that matches the minimum you need for your duties.
4. Explain the business reason and enter the start date and, if temporary, the end date.
5. Enter your supervisor or approver's name and your badge or employee ID if you have one, then submit.

## Field-by-Field Explanation
- **Requestor Full Name** (`requestor_name`, text, required): Your full legal name as shown on your ID badge.
- **Requestor Email** (`requestor_email`, email, required): Work email for approval and provisioning updates.
- **Department or Team** (`department`, text, required): Your department or contracting team.
- **Area or Resource Requested** (`access_area`, text, required): The specific door, room, building, or system you need.
- **Access Level Requested** (`access_level`, select_one, required): Standard (business hours), Extended (evenings/weekends), or High Security (restricted, may require escort).
- **Reason for Access** (`access_reason`, text, required): Short justification tied to your role or project.
- **Date Access Needed From** (`request_date`, date, required): First day the access should be active.
- **Access End Date** (`access_end_date`, date, optional): Last day for temporary access; leave blank for ongoing access.
- **Supervisor or Approver Name** (`supervisor_name`, text, required): Manager who can authorize the request.
- **Badge or Employee ID** (`badge_number`, text, optional): Existing badge or employee number to link or reprogram.
- **Additional Notes** (`additional_notes`, text, optional): Any context for the security team (visitor escort, equipment delivery, etc.).

## Tips
- Request the minimum access level and narrowest area that covers your work — broad requests take longer to approve.
- Be specific about the area: "Lab 204" is better than "the lab."
- If access is temporary, always set an end date so it can be revoked automatically.

## Before publishing
Tailor the access-level options and area examples to your actual site — delete any levels you do not enforce and add the buildings, zones, or systems you really manage. Route submissions to a named security contact and require manager or supervisor approval before provisioning; do not treat a form submission as automatic authorization. Keep access request data private (limit who can view badge numbers and approvals) and retain records according to your organization's access-log policy. This form is a workflow tool and does not itself grant compliance with any security standard — review your physical and information-security policies separately.
