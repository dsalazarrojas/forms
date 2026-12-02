# Knowledge Transfer Audit Form - Help Guide

## Purpose
This form records a single knowledge transfer event so managers can track what institutional knowledge was shared, who shared it, and how well it landed. It is used by the departing or teaching employee (or their manager) and the receiving team during handovers, role transitions, and cross-training. It collects the audit title, knowledge type, owner, dates, methods, and follow-up needs in one auditable record.

## How To Complete This Form
1. Enter the audit title, transfer owner, and the date and time of the session.
2. Select the knowledge type and primary transfer method, then check all knowledge areas covered.
3. Write a brief transfer summary noting how the transfer was done and any challenges, then rate its effectiveness and list follow-up actions.

## Field-by-Field Explanation
* **Audit Title** (`audit_title`, text, required): Short descriptive title for this audit, e.g., "Finance Team Handover Q2."
* **Knowledge Type** (`knowledge_type`, select_one, required): The category of knowledge transferred — process, technical, institutional history, client relationships, or compliance.
* **Transfer Owner** (`transfer_owner`, text, required): Full name of the person who owns and delivered the knowledge.
* **Transfer Date** (`transfer_date`, date, required): Calendar date of the transfer session.
* **Transfer Time** (`transfer_time`, time, optional): Start time of the session in HH:MM format.
* **Knowledge Areas Covered** (`knowledge_areas`, select_multiple, optional): Check every area actually covered — SOPs, systems and tools, contacts, lessons learned, or documentation.
* **Transfer Summary** (`transfer_summary`, text, optional): 2–4 sentences on what was transferred, the method, and any blockers or gaps.
* **Primary Transfer Method** (`transfer_method`, select_one, required): Choose mentoring, workshop, documentation, shadowing, or recorded walkthrough.
* **Effectiveness Rating** (`effectiveness_rating`, select_one, optional): Overall assessment from Highly Effective to Ineffective.
* **Follow-Up Actions** (`follow_up_actions`, text, optional): Concrete next steps, missing documentation, or additional training needed.

## Before Publishing
This form documents knowledge sharing — it does not certify compliance, competency, or legal readiness on its own. If your organization requires retention of transfer records (for audits, ISO, or regulatory purposes), set a retention period and restrict access to managers and HR only, and do not collect sensitive personal data beyond the owner's name. Review whether any transferred content is confidential and store completed forms accordingly.
