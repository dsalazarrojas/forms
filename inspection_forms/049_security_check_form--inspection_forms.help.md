# Security Check Form - Help Guide

## Purpose
This form guides a security inspection of a client's physical premises, systems, network, software, hardware, data, processes, backups, passwords, and user access, so weaknesses are identified in a structured way. IT staff and security consultants use it to walk through each security area, record a pass/fail status, and capture findings and recommended actions in one place. It collects the client and inspector details, a status for each security area, and the follow-up actions needed.

## How To Complete This Form
To complete this form, follow these steps:

1.  Enter the client's name, the inspection date, and the inspector's name.
2.  Walk through each security area in order and select Pass, Fail, Needs attention, or Not applicable based on what you actually find.
3.  In "Findings," describe any issues or vulnerabilities you identified, and list the actions needed to fix them in "Recommended Actions."
4.  Select Complete under "Review Complete" only after every area has been assessed and the findings are recorded.

## Field-by-Field Explanation

* **Client Name** (`client_name`, text, required): The client or organization being checked.
* **Inspection Date** (`inspection_date`, date, required): The date the security check is performed.
* **Inspector Name** (`inspector_name`, text, required): The person performing the check, so findings can be attributed.
* **Physical Security** (`physical_security`, select_one, required): Access controls, locked equipment rooms, visitor management, and protection against break-in.
* **Systems Security** (`systems_security`, select_one, required): Operating system patching, anti-malware, and endpoint hardening.
* **Network Security** (`network_security`, select_one, required): Firewalls, segmentation, wireless security, and remote access.
* **Software Security** (`software_security`, select_one, required): Licensed and patched software, with no unapproved programs.
* **Hardware Security** (`hardware_security`, select_one, required): Locked, tracked hardware protected from unauthorized use.
* **Data Security** (`data_security`, select_one, required): Encryption, access controls, and how sensitive data is stored and shared.
* **Process Security** (`process_security`, select_one, required): Security policies, change management, and incident response procedures.
* **Backup Security** (`backup_security`, select_one, required): Backups exist, are encrypted, and have been tested for restore.
* **Password Security** (`password_security`, select_one, required): Password policy, credential hygiene, and multi-factor authentication.
* **User Access** (`user_access`, select_one, required): Least-privilege access, role reviews, and removal of accounts for former staff.
* **Findings** (`findings`, note, optional): The security issues or vulnerabilities found, described concretely.
* **Recommended Actions** (`recommendations`, note, optional): The actions needed to address the findings, prioritized by urgency.
* **Review Complete** (`secure_review`, select_one, required): Select Complete only when every area has been assessed and the findings are recorded.

## Before publishing
This form is a structured self-check, not a substitute for a professional security audit, penetration test, or certification — do not present it to clients as one, and do not describe a completed form as proof of compliance with standards such as SOC 2, ISO 27001, or PCI DSS. Before going live, confirm the security areas and their pass/fail meaning with whoever owns security in your organization so the results are interpreted consistently, and decide who can view the findings, since the completed form can contain sensitive information about a client's vulnerabilities. Add the contact details of the person to escalate urgent findings to, if your workflow needs it.
