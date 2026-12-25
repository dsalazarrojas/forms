#!/usr/bin/env python3
"""Re-author and rebuild the curated top 20 YAML/XLSForm pairs.

The workbook conversion intentionally subclasses jotformExtract's canonical
XLSFormGenerator.  The upstream generator currently omits choice-list names
from select question types and writes a vertical settings sheet, both of which
pyxform rejects or misreads.  This compatibility layer keeps the generator's
workbook structure and styling while emitting standards-compliant XLSForm.
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import os
import re
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path
from typing import Any

import yaml
from openpyxl import load_workbook
from openpyxl.styles import Alignment, Font, PatternFill


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "docs" / "top-20-canonical.json"
sys.path.insert(0, str(ROOT / "scripts"))
from forms_index_io import load_index, write_index  # noqa: E402
import build_catalog  # noqa: E402
JOTFORM_EXTRACT = Path(os.environ.get("JOTFORM_EXTRACT_DIR") or ROOT.parent / "jotformExtract")
UPSTREAM = JOTFORM_EXTRACT / "tools" / "generate_xlsform_from_inputschema.py"
XLS2XFORM = JOTFORM_EXTRACT / ".xlsform_venv" / "bin" / "xls2xform"
DISCLAIMER = "# Curated GIC Forms template. Review requirements, consent, and local compliance before publishing.\n"


def q(name: str, label: str, hint: str, kind: str = "text", required: bool = False,
      options: tuple[str, ...] = ()) -> tuple[str, str, str, str, bool, tuple[str, ...]]:
    return name, label, hint, kind, required, options


FORMS: list[dict[str, Any]] = [
    {
        "path": "recruiter_forms/001_new_job_application_form--recruiter_forms.yaml",
        "title": "New Job Application Form",
        "purpose": "Collect a complete, review-ready application for one open role without asking candidates to repeat the same information.",
        "use": "Use this as the first structured step in hiring, then route qualified applicants into your interview and assessment process.",
        "review": ("Replace the position and location prompts with fixed options when hiring for known openings.", "Link your privacy notice and define how long applicant information is retained.", "Do not request protected or sensitive information unless your local hiring process legally requires it."),
        "fields": [
            q("full_name", "Full name", "Enter the name you use on professional documents.", required=True),
            q("email", "Email address", "Use an address you check regularly for application updates.", "email", True),
            q("phone", "Phone number", "Include country and area code.", required=True),
            q("position", "Position you are applying for", "Enter the exact role title shown in the job posting.", required=True),
            q("preferred_location", "Preferred work location", "Enter a city, office, or remote preference."),
            q("employment_preference", "Employment preference", "Select every arrangement you would consider.", "select_multiple", True, ("Full-time", "Part-time", "Contract", "Internship")),
            q("work_authorization", "Work authorization", "Choose the statement that best describes your status for this role.", "select_one", True, ("Authorized to work", "Sponsorship required", "Not currently authorized")),
            q("available_start_date", "Available start date", "Choose the earliest date you could reasonably begin.", "date", True),
            q("experience_summary", "Relevant experience", "Summarize the experience most relevant to this role, including outcomes or responsibilities.", required=True),
            q("resume_link", "Resume link", "Paste a shareable link to your resume or CV.", required=True),
            q("portfolio_link", "Portfolio or profile link", "Optional: add a portfolio, LinkedIn profile, GitHub profile, or work sample."),
            q("accuracy_confirmation", "Application confirmation", "Confirm that the information submitted is accurate to the best of your knowledge.", "select_one", True, ("I confirm",)),
        ],
    },
    {
        "path": "veterinarian_forms/001_veterinarian_appointment_form--veterinarian_forms.yaml",
        "title": "Veterinarian Appointment Form",
        "purpose": "Give a veterinary team enough owner, patient, and visit context to schedule safely and prepare before the pet arrives.",
        "use": "Use for routine appointment requests; direct emergencies to your published emergency number instead of relying on this form.",
        "review": ("Add your emergency-care warning and phone number above the form.", "Replace visit types and appointment windows with services your clinic actually offers.", "Confirm how medical information and uploaded records should be handled."),
        "fields": [
            q("owner_name", "Owner or guardian name", "Enter the primary contact for this appointment.", required=True),
            q("email", "Email address", "We will use this for confirmation and preparation instructions.", "email", True),
            q("phone", "Phone number", "Enter the best number for time-sensitive questions.", required=True),
            q("pet_name", "Pet name", "Enter the name used in the pet's medical record.", required=True),
            q("species", "Species", "Choose the closest match.", "select_one", True, ("Dog", "Cat", "Bird", "Rabbit", "Reptile", "Other")),
            q("breed", "Breed", "Enter the breed or write mixed or unknown."),
            q("pet_age_years", "Approximate age in years", "Decimals are accepted for pets younger than one year.", "decimal"),
            q("patient_status", "Patient status", "Tell us whether this pet has visited this clinic before.", "select_one", True, ("Existing patient", "New patient")),
            q("visit_reason", "Reason for visit", "Choose the main reason; describe additional needs below.", "select_one", True, ("Wellness exam", "Vaccination", "Illness or injury", "Follow-up", "Dental care", "Other")),
            q("symptoms", "Symptoms or concerns", "Describe what you noticed, when it began, and whether it is changing.", required=True),
            q("preferred_date", "Preferred appointment date", "Choose your first available date.", "date", True),
            q("preferred_time", "Preferred time", "Choose an approximate time; the clinic will confirm availability.", "time"),
            q("urgency", "How soon is care needed?", "This does not replace emergency triage.", "select_one", True, ("Routine", "Within a few days", "As soon as possible")),
            q("medications_notes", "Current medications or other notes", "List medications, allergies, handling needs, or a second acceptable appointment time."),
        ],
    },
    {
        "path": "customer_service_forms/003_customer_and_contract_details_form--customer_service_forms.yaml",
        "title": "Customer and Contract Details Form",
        "purpose": "Create a reliable customer and contract handoff record so service teams know who owns the account, what was agreed, and what needs attention.",
        "use": "Use during onboarding, renewal preparation, or an internal account transfer where commercial and support context must stay together.",
        "review": ("Align service tiers and renewal statuses with your CRM terminology.", "Avoid collecting full payment credentials or secrets in free-text fields.", "Confirm which team owns contract-document storage and access control."),
        "fields": [
            q("customer_name", "Customer or company name", "Use the legal or billing name used in the contract.", required=True),
            q("primary_contact", "Primary contact name", "Enter the person responsible for day-to-day coordination.", required=True),
            q("contact_email", "Primary contact email", "Use a business address when available.", "email", True),
            q("contact_phone", "Primary contact phone", "Include country and area code."),
            q("contract_reference", "Contract reference", "Enter the contract number, CRM deal ID, or shared document link.", required=True),
            q("service_category", "Service category", "Select the main service covered by this contract.", "select_one", True, ("Professional services", "Managed service", "Software subscription", "Support", "Other")),
            q("contract_start", "Contract start date", "Enter the effective start date.", "date", True),
            q("contract_end", "Contract end or renewal date", "Enter the next date requiring action.", "date", True),
            q("account_owner", "Internal account owner", "Enter the person accountable for this relationship.", required=True),
            q("support_tier", "Support tier", "Choose the response and service level in the agreement.", "select_one", True, ("Standard", "Priority", "Premium", "Not specified")),
            q("renewal_status", "Renewal status", "Choose the current commercial status.", "select_one", True, ("New contract", "Active", "Renewal due", "Under negotiation", "Ending")),
            q("primary_request", "Current request or handoff summary", "State what the receiving team needs to do next and by when.", required=True),
            q("preferred_contact", "Preferred contact channel", "Choose the customer's documented preference.", "select_one", False, ("Email", "Phone", "Video meeting", "Customer portal")),
        ],
    },
    {
        "path": "performance_tracking_forms/003_weekly_retail_performance_report--performance_tracking_forms.yaml",
        "title": "Weekly Retail Performance Report",
        "purpose": "Capture a consistent weekly retail snapshot that connects sales outcomes with traffic, labor, stock, and the actions planned next.",
        "use": "Use at the end of each reporting week for store review meetings and trend analysis across comparable locations.",
        "review": ("Define whether monetary fields are gross, net, tax-inclusive, or tax-exclusive.", "Use the same week-ending convention and currency across locations.", "Connect submission IDs to your reporting system before aggregating results."),
        "fields": [
            q("store_id", "Store name or ID", "Use the standard identifier from your reporting system.", required=True),
            q("week_ending", "Week ending", "Choose the final day included in this report.", "date", True),
            q("manager_name", "Prepared by", "Enter the manager responsible for this report.", required=True),
            q("net_sales", "Net sales", "Enter sales after discounts and returns, using your standard currency.", "decimal", True),
            q("transaction_count", "Transactions", "Enter the number of completed customer transactions.", "integer", True),
            q("sales_target", "Sales target", "Enter the approved target for the same reporting period.", "decimal", True),
            q("returns_total", "Returns total", "Enter the value of returns processed during the week.", "decimal", True),
            q("labor_hours", "Labor hours", "Enter total worked hours for store staff.", "decimal", True),
            q("foot_traffic", "Estimated foot traffic", "Enter the counter total or best documented estimate.", "integer"),
            q("top_product", "Top-selling product or category", "Include a product name, SKU, or category and why it performed well."),
            q("stockouts", "Important stockouts", "List unavailable items that affected sales, or enter none."),
            q("operational_issues", "Operational issues", "Describe staffing, equipment, merchandising, or customer-service issues."),
            q("actions_next_week", "Actions for next week", "List specific actions, owners, and expected outcomes.", required=True),
            q("review_status", "Review status", "Indicate whether the figures have been checked.", "select_one", True, ("Draft", "Manager reviewed", "Final")),
        ],
    },
    {
        "path": "request_forms/006_fingerprinting_quote_request_form--request_forms.yaml",
        "title": "Fingerprinting Quote Request Form",
        "purpose": "Collect the service, volume, location, and timing details a fingerprinting provider needs to return an accurate quote.",
        "use": "Use for individual, group, or mobile-service inquiries before confirming identity requirements and appointment availability.",
        "review": ("List only fingerprinting methods and jurisdictions you support.", "Do not ask applicants to submit government ID numbers through an unsecured form.", "State that the quote is not an appointment confirmation."),
        "fields": [
            q("requester_name", "Requester name", "Enter the person coordinating the quote.", required=True),
            q("organization", "Organization", "Optional: enter the employer, agency, or group requesting service."),
            q("email", "Email address", "We will send the quote to this address.", "email", True),
            q("phone", "Phone number", "Enter the best number for clarifying service requirements.", required=True),
            q("service_type", "Fingerprinting service", "Choose the closest service; the provider will confirm eligibility.", "select_one", True, ("Ink card", "Digital live scan", "Background-check bundle", "Mobile onsite service", "Not sure")),
            q("people_count", "Number of people", "Enter the expected number of individuals to be fingerprinted.", "integer", True),
            q("service_location", "Service location", "Choose where the fingerprinting should take place.", "select_one", True, ("Provider office", "Customer site", "No preference")),
            q("city_postal", "City and postal code", "Enter the location used to estimate travel or find the nearest office.", required=True),
            q("preferred_date", "Preferred service date", "Choose a target date; availability will be confirmed separately.", "date"),
            q("turnaround", "Required turnaround", "Choose when completed results or cards are needed.", "select_one", True, ("Standard", "Within one week", "Within two business days", "Not sure")),
            q("requirements_notes", "Agency requirements or notes", "Name the requesting agency, card type, or jurisdiction without entering sensitive identification numbers."),
        ],
    },
    {
        "path": "event_registration_forms/007_alumni_reunion_registration_form--event_registration_forms.yaml",
        "title": "Alumni Reunion Registration Form",
        "purpose": "Register alumni and their guests while collecting the attendance, meal, accessibility, and communication details event organizers need.",
        "use": "Use after the reunion schedule and capacity are known, then connect registrations to ticketing or payment when applicable.",
        "review": ("Replace attendance options with the actual reunion program.", "Add pricing, refund, guest, and photography terms before publishing.", "Use Stripe Payment Link in Publish settings for payment rather than collecting card data in form fields."),
        "fields": [
            q("full_name", "Alumni name", "Enter the name you would like shown on your badge.", required=True),
            q("graduation_year", "Graduation year", "Enter the four-digit year associated with your class.", "integer", True),
            q("email", "Email address", "We will send registration updates to this address.", "email", True),
            q("phone", "Phone number", "Optional: use for last-minute event updates."),
            q("guest_count", "Number of guests", "Do not include yourself in this number.", "integer", True),
            q("attendance_days", "Events attending", "Select every part of the reunion you plan to attend.", "select_multiple", True, ("Welcome reception", "Campus program", "Reunion dinner", "Farewell gathering")),
            q("meal_preference", "Meal preference", "Choose the main meal option for the alumnus.", "select_one", True, ("Standard", "Vegetarian", "Vegan", "No meal")),
            q("dietary_needs", "Dietary needs", "List allergies or restrictions for you and your guests, with names where helpful."),
            q("accessibility_needs", "Accessibility needs", "Describe mobility, hearing, visual, seating, or other accommodations."),
            q("shirt_size", "Shirt size", "Choose a size only if reunion merchandise is included.", "select_one", False, ("XS", "S", "M", "L", "XL", "2XL", "3XL", "No shirt")),
            q("volunteer_interest", "Volunteer interest", "Tell organizers if they may contact you about helping.", "select_one", False, ("Yes", "No", "Maybe")),
            q("updates_consent", "Reunion updates", "Choose whether the alumni office may send future reunion updates.", "select_one", True, ("Yes, send updates", "No future updates")),
        ],
    },
    {
        "path": "field_inspection_forms/007_cargo_security_inspection_form--field_inspection_forms.yaml",
        "title": "Cargo Security Inspection Form",
        "purpose": "Document cargo, seal, vehicle, access, and paperwork checks in one auditable inspection record with a clear disposition.",
        "use": "Use at receiving, dispatch, transfer, or checkpoint handoffs where inspectors must record security condition before cargo moves.",
        "review": ("Match pass/fail options to your security plan and escalation procedures.", "Define where inspection photos are stored and who may access them.", "Require immediate incident reporting outside this form when a serious discrepancy is found."),
        "fields": [
            q("inspector_name", "Inspector name", "Enter the person who physically completed the inspection.", required=True),
            q("inspection_date", "Inspection date", "Choose the date the cargo was checked.", "date", True),
            q("inspection_time", "Inspection time", "Record the local time of inspection.", "time", True),
            q("facility", "Facility or checkpoint", "Enter the site, gate, dock, or checkpoint name.", required=True),
            q("cargo_reference", "Cargo reference", "Enter the shipment, bill of lading, or booking reference.", required=True),
            q("vehicle_container_id", "Vehicle or container ID", "Enter the trailer, vehicle, or container identifier.", required=True),
            q("seal_number", "Seal number", "Enter the observed seal number, or explain why no seal applies."),
            q("seal_condition", "Seal condition", "Compare the seal with the shipping record before opening.", "select_one", True, ("Intact and matches", "Intact but does not match", "Damaged", "Missing", "Not applicable")),
            q("exterior_condition", "Exterior condition", "Check for damage, tampering, unusual repairs, or hidden access points.", "select_one", True, ("Pass", "Concern found", "Not inspected")),
            q("doors_locks", "Doors, hinges, and locks", "Confirm closures and hardware are secure.", "select_one", True, ("Pass", "Concern found", "Not inspected")),
            q("documentation_match", "Cargo matches documentation", "Compare quantities, markings, and destination with available paperwork.", "select_one", True, ("Matches", "Discrepancy", "Unable to verify")),
            q("unauthorized_access", "Signs of unauthorized access", "Record whether tampering or unauthorized entry is evident.", "select_one", True, ("No signs", "Possible signs", "Confirmed signs")),
            q("inspection_photo", "Inspection photo", "Optional: capture the seal, identifier, or discrepancy according to site policy.", "image"),
            q("discrepancies", "Discrepancies and evidence", "Describe exactly what was found, including location and identifiers."),
            q("action_taken", "Immediate action taken", "Record isolation, notification, resealing, rejection, or other action."),
            q("overall_result", "Inspection result", "Select the final disposition before cargo proceeds.", "select_one", True, ("Cleared", "Cleared with note", "Held for review", "Rejected")),
        ],
    },
    {
        "path": "virtual_event_forms/007_virtual_classroom_registration_form--virtual_event_forms.yaml",
        "title": "Virtual Classroom Registration Form",
        "purpose": "Register learners for a virtual class and surface timezone, readiness, experience, and accessibility needs before the session.",
        "use": "Use for instructor-led online sessions where organizers need a reliable roster and can send joining instructions after registration.",
        "review": ("Replace the session prompt with fixed dates or course options when the schedule is final.", "Add attendance, recording, cancellation, and privacy terms.", "Never place permanent meeting credentials directly in public form copy."),
        "fields": [
            q("full_name", "Participant name", "Enter the name to display on the class roster.", required=True),
            q("email", "Email address", "Joining instructions and reminders will be sent here.", "email", True),
            q("organization", "Organization or school", "Optional: enter your employer, school, or group."),
            q("session_name", "Class or session", "Enter the course title and date you want to attend.", required=True),
            q("experience_level", "Current experience level", "Choose the level that best matches the class topic.", "select_one", True, ("New to the topic", "Some experience", "Regular user", "Advanced")),
            q("timezone", "Timezone", "Include your UTC offset or nearest city so times can be confirmed.", required=True),
            q("device_readiness", "Device readiness", "Confirm access to a supported device and stable connection.", "select_one", True, ("Ready", "Need setup guidance", "Not sure")),
            q("learning_goals", "Learning goals", "Describe what you want to be able to do after the session.", required=True),
            q("accessibility_needs", "Accessibility or participation needs", "Request captions, interpretation, breaks, materials, or another accommodation."),
            q("reminder_consent", "Class reminders", "Choose whether to receive logistical reminders for this registration.", "select_one", True, ("Yes, send reminders", "No reminders")),
            q("attendance_terms", "Attendance terms", "Confirm that you reviewed the cancellation and participation terms.", "select_one", True, ("I agree",)),
        ],
    },
    {
        "path": "reservation_forms/008_cargo_van_reservation_form--reservation_forms.yaml",
        "title": "Cargo Van Reservation Form",
        "purpose": "Collect dates, driver, cargo, location, and assistance needs so a fleet team can confirm the right van and handoff plan.",
        "use": "Use for reservation requests; fleet staff should still verify vehicle availability, driver eligibility, and load limits before approval.",
        "review": ("Publish vehicle capacity, prohibited cargo, mileage, fuel, and cancellation rules.", "Verify licenses through your approved process rather than requesting identity-document images here.", "Make clear that submission is a request until the fleet team confirms it."),
        "fields": [
            q("requester_name", "Requester name", "Enter the person responsible for this reservation.", required=True),
            q("email", "Email address", "Confirmation and pickup instructions will be sent here.", "email", True),
            q("phone", "Phone number", "Enter a number reachable during the reservation.", required=True),
            q("pickup_date", "Pickup date", "Choose the requested pickup date.", "date", True),
            q("pickup_time", "Pickup time", "Enter the requested local pickup time.", "time", True),
            q("return_date", "Return date", "Choose the expected return date.", "date", True),
            q("return_time", "Return time", "Enter the expected local return time.", "time", True),
            q("trip_purpose", "Trip purpose", "Briefly explain the route or work the van will support.", required=True),
            q("cargo_category", "Cargo category", "Choose the closest category; list restrictions below.", "select_one", True, ("Boxes or supplies", "Equipment", "Furniture", "Event materials", "Other")),
            q("estimated_weight", "Estimated cargo weight", "Enter an approximate weight in the unit your fleet uses.", "decimal"),
            q("loading_assistance", "Loading assistance", "Tell the fleet team whether special handling is required.", "select_one", True, ("Not needed", "Cart or dolly", "Lift assistance", "Not sure")),
            q("driver_name", "Driver name", "Enter the person expected to drive the vehicle.", required=True),
            q("license_confirmation", "Driver eligibility", "Confirm the driver will meet the published license and authorization requirements.", "select_one", True, ("Confirmed", "Needs verification")),
            q("route_notes", "Route, parking, or cargo notes", "Include destinations, access restrictions, oversized items, or a second acceptable time."),
        ],
    },
    {
        "path": "services_forms/013_carpet_cleaning_request_form--services_forms.yaml",
        "title": "Carpet Cleaning Request Form",
        "purpose": "Give a cleaning provider enough property, area, stain, access, and schedule detail to estimate and plan a carpet-cleaning visit.",
        "use": "Use for residential or commercial quote and appointment requests before a provider confirms scope, price, and arrival window.",
        "review": ("Clarify whether estimates can change after an onsite inspection.", "Replace property and stain options with services your team supports.", "Publish cancellation, furniture-moving, parking, and pet-access expectations."),
        "fields": [
            q("customer_name", "Customer name", "Enter the person responsible for the service request.", required=True),
            q("email", "Email address", "We will send the estimate or confirmation here.", "email", True),
            q("phone", "Phone number", "Enter a number reachable on the service day.", required=True),
            q("service_address", "Service address", "Include street, city, postal code, and unit when applicable.", required=True),
            q("property_type", "Property type", "Choose the closest property type.", "select_one", True, ("House", "Apartment", "Office", "Retail or hospitality", "Other commercial")),
            q("rooms_count", "Rooms or areas", "Enter the number of carpeted rooms or distinct areas.", "integer", True),
            q("estimated_area", "Estimated carpet area", "Optional: enter the approximate area in your preferred square unit.", "decimal"),
            q("stain_types", "Stains or treatment needs", "Select all known conditions.", "select_multiple", False, ("General soil", "Food or drink", "Pet stain or odor", "High-traffic wear", "Unknown stain", "No specific stain")),
            q("pets_present", "Pets at the property", "Tell the crew whether pets will be present during service.", "select_one", True, ("No pets", "Pets will be secured", "Need coordination")),
            q("preferred_date", "Preferred service date", "Choose your first available date.", "date", True),
            q("preferred_time", "Preferred arrival time", "Choose an approximate time; the provider will confirm a window.", "time"),
            q("access_notes", "Access and parking notes", "Describe stairs, elevators, gates, parking, furniture, or building rules."),
            q("quote_notes", "Additional quote details", "List delicate materials, prior treatments, timing constraints, or a second acceptable date."),
        ],
    },
    {
        "path": "referral_form_templates/014_contractor_referral_form--referral_form_templates.yaml",
        "title": "Contractor Referral Form",
        "purpose": "Capture a useful contractor referral with trade, coverage area, experience, relationship, and permission to contact—not just a name and phone number.",
        "use": "Use for internal or community recommendations before your team performs licensing, insurance, reference, and fit checks.",
        "review": ("State that a referral is not an endorsement or approval.", "Define how conflicts of interest and incentives must be disclosed.", "Verify credentials using authoritative sources outside this form."),
        "fields": [
            q("referrer_name", "Your name", "Enter the person making this referral.", required=True),
            q("referrer_email", "Your email address", "Use an address where we can ask follow-up questions.", "email", True),
            q("contractor_name", "Contractor or business name", "Enter the name the contractor uses publicly.", required=True),
            q("contractor_contact", "Contractor contact", "Provide a public phone number, email, or website.", required=True),
            q("trades", "Trades or services", "Select every service you have direct experience with.", "select_multiple", True, ("General contracting", "Electrical", "Plumbing", "HVAC", "Roofing", "Painting", "Landscaping", "Other")),
            q("service_area", "Service area", "List cities, regions, or travel limits.", required=True),
            q("project_type", "Project completed", "Describe the work, approximate scale, and when it was completed.", required=True),
            q("experience", "Your experience", "Explain quality, communication, schedule, and budget performance.", required=True),
            q("recommendation_reason", "Why do you recommend them?", "Share specific strengths and any limitations another customer should know.", required=True),
            q("contact_permission", "Permission to contact", "Confirm the contractor expects or permits an introduction.", "select_one", True, ("Yes", "No", "Not sure")),
            q("relationship_disclosure", "Relationship or incentive", "Disclose family, employment, ownership, referral fees, or enter none.", required=True),
        ],
    },
    {
        "path": "human_resources_forms/016_recruiting_intake_form--human_resources_forms.yaml",
        "title": "Recruiting Intake Form",
        "purpose": "Turn a hiring request into a usable recruiter brief with role outcomes, requirements, compensation context, interview plan, and approval ownership.",
        "use": "Use before sourcing begins so the hiring manager and recruiting team agree on what success and a qualified candidate look like.",
        "review": ("Replace employment, location, and approval options with company policy.", "Review requirements for unnecessary barriers or biased wording.", "Keep compensation ranges and approvals consistent with current legal and internal rules."),
        "fields": [
            q("hiring_manager", "Hiring manager", "Enter the person accountable for the hiring decision.", required=True),
            q("manager_email", "Hiring manager email", "Use the address recruiters should use for updates.", "email", True),
            q("department", "Department or team", "Enter the team this role will join.", required=True),
            q("job_title", "Working job title", "Use a clear external title without internal-only abbreviations.", required=True),
            q("employment_type", "Employment type", "Choose the approved arrangement.", "select_one", True, ("Full-time", "Part-time", "Fixed-term", "Contract", "Internship")),
            q("work_location", "Work location", "Enter office location and remote or hybrid expectations.", required=True),
            q("openings", "Number of openings", "Enter the approved headcount for this request.", "integer", True),
            q("desired_start", "Desired start date", "Choose a realistic target after notice periods and hiring stages.", "date", True),
            q("reason_for_hire", "Reason for hire", "Explain whether this is growth, replacement, backfill, or another need.", required=True),
            q("key_outcomes", "Top responsibilities and outcomes", "List the most important results expected in the first 6 to 12 months.", required=True),
            q("required_skills", "Required skills", "List only capabilities essential on the first day and why.", required=True),
            q("preferred_skills", "Preferred skills", "List useful capabilities that can be learned after hiring."),
            q("compensation_range", "Approved compensation range", "Enter the approved range and currency, or link to the compensation record."),
            q("interview_plan", "Interview stages", "List each stage, decision owner, and competency assessed.", required=True),
            q("final_approver", "Final approver", "Enter the person or group that approved headcount and offer parameters.", required=True),
        ],
    },
    {
        "path": "automotive_forms/020_auto_repair_services_lead_generation_form--automotive_forms.yaml",
        "title": "Auto Repair Service Request Form",
        "purpose": "Capture vehicle and symptom details that help a repair shop triage the request, prepare questions, and schedule the right service slot.",
        "use": "Use for non-emergency service inquiries; the shop should diagnose and approve work separately after inspecting the vehicle.",
        "review": ("State that online descriptions are not a diagnosis or price authorization.", "Publish towing and unsafe-to-drive instructions prominently.", "Replace service types and hours with the shop's actual capabilities."),
        "fields": [
            q("customer_name", "Customer name", "Enter the person authorized to discuss the vehicle.", required=True),
            q("email", "Email address", "We will send appointment or estimate updates here.", "email", True),
            q("phone", "Phone number", "Enter the best number for diagnostic questions.", required=True),
            q("vehicle_year", "Vehicle year", "Enter the four-digit model year.", "integer", True),
            q("vehicle_make", "Make", "Enter the manufacturer.", required=True),
            q("vehicle_model", "Model", "Enter the model and trim when known.", required=True),
            q("mileage", "Approximate mileage", "Enter the current odometer reading without punctuation.", "integer"),
            q("service_types", "Service needed", "Select all that may apply; the shop will confirm after inspection.", "select_multiple", True, ("Maintenance", "Brakes", "Tires", "Engine or transmission", "Electrical or battery", "Heating or air conditioning", "Diagnostic inspection", "Other")),
            q("customer_concern", "Describe the concern", "Explain symptoms, sounds, smells, conditions, and when the issue began.", required=True),
            q("warning_lights", "Warning lights", "List illuminated dashboard warnings or enter none."),
            q("preferred_date", "Preferred service date", "Choose your first available date.", "date", True),
            q("preferred_time", "Preferred arrival time", "Choose an approximate time; the shop will confirm availability.", "time"),
            q("tow_needed", "Vehicle mobility", "Tell the shop whether the vehicle can be driven safely to the location.", "select_one", True, ("Drivable", "Tow may be needed", "Already at shop")),
            q("contact_preference", "Preferred contact", "Choose how the shop should confirm next steps.", "select_one", True, ("Phone", "Text", "Email")),
        ],
    },
    {
        "path": "business_forms/020_straight_truck_pre_trip_inspection_form--business_forms.yaml",
        "title": "Straight Truck Pre-Trip Inspection Form",
        "purpose": "Create a consistent pre-trip record covering the driver, vehicle, safety systems, visible defects, cargo security, and fitness for service.",
        "use": "Use before dispatch as part of an employer's inspection procedure; it does not replace jurisdiction-specific inspection duties or training.",
        "review": ("Align every checkpoint with the vehicle class and local transport regulations.", "Define out-of-service defects and the escalation path outside this form.", "Keep signed records for the period required by your fleet policy and law."),
        "fields": [
            q("driver_name", "Driver name", "Enter the driver completing the physical inspection.", required=True),
            q("inspection_date", "Inspection date", "Choose the dispatch date.", "date", True),
            q("inspection_time", "Inspection time", "Record the local time before departure.", "time", True),
            q("vehicle_id", "Vehicle unit or plate", "Enter the fleet unit number or license plate.", required=True),
            q("odometer", "Odometer reading", "Enter the reading shown at inspection.", "integer", True),
            q("tires_wheels", "Tires and wheels", "Check inflation, damage, tread, fasteners, and visible leaks.", "select_one", True, ("Pass", "Defect found", "Not applicable")),
            q("lights_reflectors", "Lights and reflectors", "Check headlights, signals, brake lights, markers, and reflectors.", "select_one", True, ("Pass", "Defect found", "Not applicable")),
            q("brakes", "Brakes", "Check service and parking brake operation and visible components.", "select_one", True, ("Pass", "Defect found", "Not applicable")),
            q("mirrors_glass", "Mirrors and glass", "Check visibility, mounting, damage, and adjustment.", "select_one", True, ("Pass", "Defect found", "Not applicable")),
            q("fluid_leaks", "Fluid leaks", "Inspect beneath and around the vehicle for active leaks.", "select_one", True, ("No leak observed", "Leak observed", "Unable to inspect")),
            q("wipers_washers", "Wipers and washers", "Check operation and blade condition.", "select_one", True, ("Pass", "Defect found", "Not applicable")),
            q("horn", "Horn", "Confirm the warning device operates.", "select_one", True, ("Pass", "Defect found")),
            q("emergency_equipment", "Emergency equipment", "Check required extinguisher, triangles, and other fleet equipment.", "select_one", True, ("Present and serviceable", "Missing or defective", "Not applicable")),
            q("cargo_secure", "Cargo and body secure", "Check load restraint, doors, liftgate, and body condition.", "select_one", True, ("Pass", "Defect found", "No cargo")),
            q("defect_details", "Defect details", "Describe each issue, its location, and any supporting work-order reference."),
            q("fit_for_service", "Vehicle disposition", "Do not dispatch a vehicle that fails the applicable standard.", "select_one", True, ("Fit for service", "Fit after correction", "Out of service")),
            q("driver_certification", "Driver certification", "Confirm you completed the inspection and reported all known defects.", "select_one", True, ("I certify",)),
        ],
    },
    {
        "path": "safety_inspection_forms/021_air_conditioner_hvac_installation_checklist--safety_inspection_forms.yaml",
        "title": "Air Conditioner HVAC Installation Checklist",
        "purpose": "Document installation identity, safety checks, connections, drainage, controls, testing, evidence, and final status for an HVAC handoff.",
        "use": "Use by qualified technicians after installation and before customer handoff, alongside manufacturer instructions and required code records.",
        "review": ("Adapt checkpoints to the equipment type, manufacturer instructions, permits, and local code.", "Define acceptable test ranges in technician procedures rather than vague pass criteria.", "Store serial numbers and photos according to warranty and customer privacy policies."),
        "fields": [
            q("technician_name", "Technician name", "Enter the qualified person responsible for this checklist.", required=True),
            q("installation_date", "Installation date", "Choose the date work was completed.", "date", True),
            q("customer_site", "Customer and site", "Enter the customer name and complete installation location.", required=True),
            q("unit_make", "Equipment make", "Enter the manufacturer shown on the nameplate.", required=True),
            q("unit_model", "Model number", "Copy the model number exactly from the nameplate.", required=True),
            q("serial_number", "Serial number", "Copy the serial number exactly for warranty records.", required=True),
            q("system_type", "System type", "Choose the closest installed configuration.", "select_one", True, ("Split system", "Mini-split", "Packaged unit", "Heat pump", "Other")),
            q("permit_confirmed", "Permit and design confirmed", "Verify required permits, equipment sizing, and approved design.", "select_one", True, ("Confirmed", "Not required", "Issue found")),
            q("power_safety", "Electrical supply and isolation", "Check disconnect, overcurrent protection, grounding, voltage, and safe access.", "select_one", True, ("Pass", "Correction needed")),
            q("mounting_clearance", "Mounting and clearances", "Check level, support, vibration control, service access, and required clearances.", "select_one", True, ("Pass", "Correction needed")),
            q("refrigerant_connections", "Refrigerant circuit", "Check approved piping, insulation, evacuation, leak test, and charge procedure.", "select_one", True, ("Pass", "Correction needed", "Not applicable")),
            q("drainage", "Condensate drainage", "Check slope, trap, termination, overflow protection, and leak-free operation.", "select_one", True, ("Pass", "Correction needed", "Not applicable")),
            q("controls", "Thermostat and controls", "Verify wiring, placement, programming, communication, and operating modes.", "select_one", True, ("Pass", "Correction needed")),
            q("performance_test", "Startup and airflow test", "Record measured temperatures, pressures, current, airflow, or the approved test reference.", required=True),
            q("installation_photo", "Installation photo", "Capture installed equipment and required labels without exposing unnecessary personal details.", "image"),
            q("issues_actions", "Issues and corrective actions", "Describe any failed check, correction made, and outstanding work."),
            q("final_status", "Installation status", "Choose the status at customer handoff.", "select_one", True, ("Complete and operating", "Complete with follow-up", "Not ready for service")),
        ],
    },
    {
        "path": "quote_forms/022_consulting_proposal--quote_forms.yaml",
        "title": "Consulting Proposal Intake Form",
        "purpose": "Turn an early consulting opportunity into a proposal brief covering the business problem, outcomes, scope, stakeholders, timing, budget, and decision path.",
        "use": "Use before drafting a consulting proposal so both sides can distinguish confirmed requirements from assumptions that still need discovery.",
        "review": ("Keep this as discovery input, not contractual acceptance.", "Replace budget and timeline prompts with ranges that fit your practice.", "Move confidential documents to an approved secure exchange rather than an open text field."),
        "fields": [
            q("consultant_owner", "Consultant or opportunity owner", "Enter the person responsible for preparing the proposal.", required=True),
            q("client_company", "Client company", "Enter the organization requesting the work.", required=True),
            q("client_contact", "Client contact", "Enter the primary decision or coordination contact.", required=True),
            q("contact_email", "Contact email", "Use the address for proposal questions and delivery.", "email", True),
            q("project_title", "Working project title", "Use a short name that reflects the intended outcome.", required=True),
            q("business_problem", "Business problem", "Describe the current situation, evidence, and why action is needed now.", required=True),
            q("objectives", "Desired outcomes", "List measurable outcomes or decisions the engagement should enable.", required=True),
            q("scope", "Expected scope", "Describe teams, processes, systems, locations, and activities expected in scope.", required=True),
            q("deliverables", "Expected deliverables", "List reports, workshops, designs, implementation work, or other outputs.", required=True),
            q("timeline", "Target timeline", "Include desired start, decision date, milestones, and hard deadlines.", required=True),
            q("budget_range", "Budget range", "Enter an approved range and currency, or explain the budget process."),
            q("stakeholders", "Stakeholders and decision makers", "Name sponsors, contributors, reviewers, and the final decision maker.", required=True),
            q("success_metrics", "Success measures", "Explain how the client will judge whether the engagement delivered value.", required=True),
            q("dependencies_next_step", "Dependencies and next step", "List required access, known risks, competing initiatives, and the next agreed action.", required=True),
        ],
    },
    {
        "path": "safety_inspection_forms/022_fire_alarm_inspection_checklist_form--safety_inspection_forms.yaml",
        "title": "Fire Alarm Inspection Checklist Form",
        "purpose": "Create a traceable fire-alarm inspection record for system identity, power, initiating devices, notification, monitoring, records, deficiencies, and disposition.",
        "use": "Use only by qualified personnel as part of the inspection procedure required for the installed system and jurisdiction.",
        "review": ("Align device sampling, test methods, and pass criteria with applicable codes and contracts.", "A failed life-safety condition requires immediate escalation outside this form.", "Retain inspection records, signatures, and corrective evidence for the required period."),
        "fields": [
            q("inspector_name", "Inspector name", "Enter the qualified person who performed the inspection.", required=True),
            q("inspection_date", "Inspection date", "Choose the date testing was performed.", "date", True),
            q("site_name", "Site name", "Enter the building, customer, or facility name.", required=True),
            q("site_address", "Site address", "Enter the complete location of the inspected system.", required=True),
            q("system_id", "System or panel ID", "Enter the panel designation, account number, or equipment reference.", required=True),
            q("panel_status", "Control panel status", "Check normal state, indicators, display, trouble history, and enclosure.", "select_one", True, ("Pass", "Deficiency", "Not tested")),
            q("primary_power", "Primary power", "Verify supply, disconnect labeling, and fault indication.", "select_one", True, ("Pass", "Deficiency", "Not tested")),
            q("battery_power", "Secondary power and batteries", "Check condition, date, connections, charger, and required test result.", "select_one", True, ("Pass", "Deficiency", "Not tested")),
            q("initiating_devices", "Automatic initiating devices", "Record the approved sample or test reference for smoke, heat, duct, or other devices.", "select_one", True, ("Pass", "Deficiency", "Not applicable")),
            q("manual_stations", "Manual stations", "Test accessibility, operation, reset, labeling, and resulting signal.", "select_one", True, ("Pass", "Deficiency", "Not applicable")),
            q("notification_appliances", "Notification appliances", "Check audible, visual, voice, synchronization, and circuit supervision as applicable.", "select_one", True, ("Pass", "Deficiency", "Not applicable")),
            q("monitoring_signal", "Supervising station signal", "Confirm alarm, supervisory, and trouble transmissions where monitored.", "select_one", True, ("Pass", "Deficiency", "Not applicable")),
            q("records_updated", "Records and labels", "Check inspection tags, device records, zone maps, and documentation updates.", "select_one", True, ("Complete", "Update needed", "Not applicable")),
            q("deficiencies", "Deficiencies", "List each failed item with device or location identifiers and priority."),
            q("corrective_action", "Immediate corrective action", "Record repairs, impairment procedure, notifications, and work-order references."),
            q("overall_result", "Inspection result", "Choose the documented system disposition.", "select_one", True, ("Pass", "Pass with deficiencies", "Fail or impaired")),
            q("followup_date", "Follow-up due date", "Set a date for unresolved deficiencies when applicable.", "date"),
        ],
    },
    {
        "path": "salesforce_forms/027_product_quote_form--salesforce_forms.yaml",
        "title": "Product Quote Request Form",
        "purpose": "Capture customer, product, quantity, requirements, delivery, timing, and commercial context for a quote that sales can actually prepare.",
        "use": "Use for inbound product or configured-service inquiries before sales confirms availability, pricing, tax, freight, and terms.",
        "review": ("Replace free-text product entry with catalog choices when your inventory is stable.", "State quote validity, taxes, shipping, and availability rules.", "Map field names to Salesforce or your CRM before automating lead and opportunity creation."),
        "fields": [
            q("requester_name", "Requester name", "Enter the person who can confirm quote requirements.", required=True),
            q("company", "Company", "Optional: enter the purchasing organization."),
            q("email", "Business email", "The quote or follow-up questions will be sent here.", "email", True),
            q("phone", "Phone number", "Optional: enter a direct number for time-sensitive questions."),
            q("product_name", "Product or service", "Enter the product name or describe what you need.", required=True),
            q("sku", "SKU or catalog reference", "Enter the exact item code when known."),
            q("quantity", "Quantity", "Enter the total units required.", "integer", True),
            q("requirements", "Configuration and requirements", "List size, variant, compatibility, service, warranty, or compliance needs.", required=True),
            q("delivery_location", "Delivery location", "Enter city, region, postal code, and country for freight and tax context.", required=True),
            q("target_date", "Needed by", "Choose the target delivery or project date.", "date"),
            q("budget_range", "Budget range", "Optional: enter a range and currency to help identify suitable options."),
            q("tax_exempt", "Tax-exempt purchase", "Choose yes only if valid documentation can be provided separately.", "select_one", True, ("No", "Yes", "Not sure")),
            q("quote_notes", "Additional notes", "Include purchasing process, alternatives, attachments available, or a quote reference."),
        ],
    },
    {
        "path": "volunteer_registration_forms/031_animal_shelter_volunteer_registration_form--volunteer_registration_forms.yaml",
        "title": "Animal Shelter Volunteer Registration Form",
        "purpose": "Register prospective animal-shelter volunteers with enough availability, interest, experience, safety, and emergency context for placement and orientation.",
        "use": "Use as an application for volunteer onboarding, not as automatic approval for animal handling or unsupervised access.",
        "review": ("Replace role and shift options with current shelter needs and age restrictions.", "Explain screening, training, conduct, injury, and animal-handling policies.", "Limit emergency and accommodation information to staff who need it."),
        "fields": [
            q("full_name", "Volunteer name", "Enter the name to use in volunteer records.", required=True),
            q("email", "Email address", "Orientation and scheduling updates will be sent here.", "email", True),
            q("phone", "Phone number", "Enter a number reachable during a scheduled shift.", required=True),
            q("age_eligibility", "Age eligibility", "Confirm that you meet the shelter's published minimum age or guardian requirements.", "select_one", True, ("I meet the requirement", "Guardian process needed", "Not sure")),
            q("availability", "Regular availability", "Select every period you could usually volunteer.", "select_multiple", True, ("Weekday mornings", "Weekday afternoons", "Weekday evenings", "Weekend mornings", "Weekend afternoons")),
            q("interests", "Volunteer interests", "Select roles you would like to learn about.", "select_multiple", True, ("Animal care", "Dog walking", "Cat socialization", "Cleaning and laundry", "Adoption support", "Events or fundraising", "Administrative support")),
            q("relevant_experience", "Relevant experience", "Describe animal, customer-service, maintenance, event, or administrative experience."),
            q("preferred_start", "Preferred start date", "Choose when you could begin orientation or training.", "date"),
            q("orientation", "Orientation attendance", "Confirm your ability to complete required orientation before volunteering.", "select_one", True, ("Yes", "Need scheduling help")),
            q("screening_consent", "Required screening", "Acknowledge that some roles may require approved screening or additional training.", "select_one", True, ("I understand",)),
            q("conduct_agreement", "Volunteer conduct", "Confirm you will follow staff direction, safety rules, confidentiality, and animal-handling limits.", "select_one", True, ("I agree",)),
            q("emergency_contact_name", "Emergency contact name", "Enter the person staff should contact in an emergency.", required=True),
            q("emergency_contact_phone", "Emergency contact phone", "Include country and area code.", required=True),
            q("accommodations", "Accessibility or placement needs", "Describe accommodations, allergies, lifting limits, or role restrictions relevant to safe placement."),
        ],
    },
    {
        "path": "order_forms/045_catering_services_order_form_template--order_forms.yaml",
        "title": "Catering Services Order Form",
        "purpose": "Collect event, guest, menu, dietary, staffing, equipment, setup, location, and budget details for a catering proposal or order confirmation.",
        "use": "Use after publishing service boundaries and lead times; the caterer should confirm availability, final quantities, price, and contract separately.",
        "review": ("Replace menu and service-style options with your current offerings.", "Publish deposit, final-count, cancellation, delivery, allergy, tax, and gratuity terms.", "Use Stripe Payment Link in Publish settings; never add card-number or security-code fields."),
        "fields": [
            q("customer_name", "Customer name", "Enter the person authorized to approve the catering order.", required=True),
            q("company", "Company or organization", "Optional: enter the organization hosting or paying for the event."),
            q("email", "Email address", "Proposal, confirmation, and final-count reminders will be sent here.", "email", True),
            q("phone", "Phone number", "Enter a number reachable during event planning and setup.", required=True),
            q("event_date", "Event date", "Choose the date guests will be served.", "date", True),
            q("service_time", "Service time", "Enter the planned meal or service time.", "time", True),
            q("venue", "Venue and address", "Include venue name, room, street address, and access instructions.", required=True),
            q("guest_count", "Estimated guest count", "Enter the current estimate; the caterer will set a final-count deadline.", "integer", True),
            q("service_style", "Service style", "Choose the preferred service format.", "select_one", True, ("Drop-off", "Buffet", "Plated meal", "Passed appetizers", "Food stations", "Not sure")),
            q("menu_preferences", "Menu preferences", "Select broad directions and add specifics below.", "select_multiple", True, ("Breakfast or brunch", "Lunch", "Dinner", "Appetizers", "Desserts", "Vegetarian-forward", "Custom menu")),
            q("dietary_needs", "Dietary restrictions and allergies", "List known counts and allergens; final safety capability must be confirmed with the caterer."),
            q("beverages", "Beverage service", "Describe non-alcoholic or licensed beverage needs and estimated quantities."),
            q("equipment_staff", "Staff and equipment", "List servers, bartenders, rentals, linens, tableware, warming equipment, or cleanup needs."),
            q("setup_time", "Venue access or setup time", "Enter when the catering team may enter and when cleanup must finish.", "time"),
            q("budget", "Estimated catering budget", "Enter the amount before tax, fees, or gratuity in your working currency.", "decimal"),
            q("event_notes", "Event notes", "Include theme, schedule, kitchen access, parking, loading, contact onsite, and decision deadline."),
        ],
    },
]


def load_upstream():
    if not UPSTREAM.exists():
        raise SystemExit(f"Missing canonical generator: {UPSTREAM}")
    spec = importlib.util.spec_from_file_location("jotform_xls_generator", UPSTREAM)
    if not spec or not spec.loader:
        raise SystemExit(f"Could not load canonical generator: {UPSTREAM}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


UPSTREAM_MODULE = load_upstream()


def machine_name(value: str) -> str:
    value = re.sub(r"[^a-z0-9]+", "_", value.lower()).strip("_")
    return value or "option"


class CompatibleXLSFormGenerator(UPSTREAM_MODULE.XLSFormGenerator):
    """Small compatibility patch around the canonical jotformExtract generator."""

    def __init__(self, form_id: str):
        super().__init__()
        self.form_id = machine_name(form_id)

    def process_field(self, page: dict[str, Any], form_title: str):
        super().process_field(page, form_title)
        row = self.survey_data[-1]
        field_type = self.type_from_field(page)
        options = page.get("options") or []
        if field_type in ("select_one", "select_multiple"):
            if not options:
                raise ValueError(f"{page.get('name')}: select question has no options")
            list_name = f"{page['name']}_choices"
            row["type"] = f"{field_type} {list_name}"
            seen: Counter[str] = Counter()
            for choice in self.choices_data[-len(options):]:
                base = machine_name(choice["label"])
                seen[base] += 1
                choice["name"] = base if seen[base] == 1 else f"{base}_{seen[base]}"

    def _populate_survey_sheet(self, sheet, survey_data, title):
        super()._populate_survey_sheet(sheet, survey_data, title)
        sheet.freeze_panes = "A2"
        sheet.auto_filter.ref = sheet.dimensions
        sheet.row_dimensions[1].height = 24
        for row in sheet.iter_rows(min_row=2):
            for cell in row:
                cell.alignment = Alignment(vertical="top", wrap_text=True)
        sheet.column_dimensions["A"].width = max(sheet.column_dimensions["A"].width or 0, 34)
        sheet.column_dimensions["B"].width = max(sheet.column_dimensions["B"].width or 0, 26)
        sheet.column_dimensions["C"].width = max(sheet.column_dimensions["C"].width or 0, 32)
        sheet.column_dimensions["D"].width = 58

    def _populate_choices_sheet(self, sheet, choices_data):
        super()._populate_choices_sheet(sheet, choices_data)
        sheet.freeze_panes = "A2"
        sheet.auto_filter.ref = sheet.dimensions
        sheet.row_dimensions[1].height = 24
        for row in sheet.iter_rows(min_row=2):
            for cell in row:
                cell.alignment = Alignment(vertical="top", wrap_text=True)
        sheet.column_dimensions["A"].width = max(sheet.column_dimensions["A"].width or 0, 32)
        sheet.column_dimensions["B"].width = max(sheet.column_dimensions["B"].width or 0, 28)
        sheet.column_dimensions["C"].width = max(sheet.column_dimensions["C"].width or 0, 30)

    def _populate_settings_sheet(self, sheet, form_title):
        headers = ["form_title", "form_id", "version", "public_key"]
        sheet.append(headers)
        sheet.append([form_title, self.form_id, "20260731", ""])
        fill = PatternFill(start_color="5B6573", end_color="5B6573", fill_type="solid")
        font = Font(bold=True, color="FFFFFF")
        for cell in sheet[1]:
            cell.fill = fill
            cell.font = font
            cell.alignment = Alignment(horizontal="center", vertical="center")
        sheet.freeze_panes = "A2"
        sheet.row_dimensions[1].height = 24
        sheet.column_dimensions["A"].width = 44
        sheet.column_dimensions["B"].width = 44
        sheet.column_dimensions["C"].width = 16
        sheet.column_dimensions["D"].width = 24


def form_schema(definition: dict[str, Any]) -> dict[str, Any]:
    pages = []
    for index, field in enumerate(definition["fields"], start=1):
        name, label, hint, kind, required, options = field
        pages.append({
            "id": index,
            "name": name,
            "label": label,
            "hint": hint,
            "type": kind,
            "options": list(options),
            "required": required,
        })
    return {"inputSchema": {"type": "object", "properties": {"title": definition["title"], "pages": pages}}}


def help_markdown(definition: dict[str, Any]) -> str:
    field_lines = []
    for field in definition["fields"]:
        name, label, hint, kind, required, options = field
        detail = f"{hint} Type: `{kind}`; {'required' if required else 'optional'}."
        if options:
            detail += " Choices: " + ", ".join(options) + "."
        field_lines.append(f"- **{label}** (`{name}`): {detail}")
    review_lines = "\n".join(f"- {item}" for item in definition["review"])
    collects = (
        f"The template contains {len(definition['fields'])} focused fields. Required questions cover the facts needed to act on a submission; "
        "optional questions provide context without blocking someone who does not have every detail yet. Labels, hints, and choice lists are written for the respondent rather than as internal placeholders."
    )
    return (
        f"# {definition['title']} — Help Guide\n\n"
        f"## Purpose\n\n{definition['purpose']}\n\n"
        f"## What it collects\n\n{collects}\n\n"
        f"## When to use it\n\n{definition['use']}\n\n"
        "## Field guide\n\n" + "\n".join(field_lines) + "\n\n"
        "## Before publishing\n\n" + review_lines + "\n\n"
        "Test the complete submission path, confirmation message, notification destination, export, and any payment redirect with non-production data before sharing the public URL.\n"
    )


def validate_definitions(manifest: dict[str, Any]) -> None:
    manifest_paths = [item["filePath"] for item in manifest["forms"]]
    definition_paths = [item["path"] for item in FORMS]
    if manifest_paths != definition_paths:
        raise ValueError("Definition paths do not exactly match docs/top-20-canonical.json priority order")
    for definition in FORMS:
        names = [field[0] for field in definition["fields"]]
        if len(names) != len(set(names)):
            raise ValueError(f"Duplicate field name in {definition['path']}")
        for field in definition["fields"]:
            name, _label, hint, kind, _required, options = field
            if not re.fullmatch(r"[a-z][a-z0-9_]*", name):
                raise ValueError(f"Invalid field name {name} in {definition['path']}")
            if not hint.strip():
                raise ValueError(f"Missing hint for {name} in {definition['path']}")
            if kind in ("select_one", "select_multiple") and not options:
                raise ValueError(f"Missing options for {name} in {definition['path']}")


class _QuotedStringDumper(yaml.SafeDumper):
    """Always single-quote strings YAML 1.1 readers would coerce (Yes/No/On/Off/Y/N/True/False/null)."""


_AMBIGUOUS = re.compile(r"^(?:y|n|yes|no|on|off|true|false|null|~)$", re.I)


def _represent_str(dumper, value):
    style = "'" if _AMBIGUOUS.match(value.strip()) else None
    return dumper.represent_scalar("tag:yaml.org,2002:str", value, style=style)


_QuotedStringDumper.add_representer(str, _represent_str)


def write_sources_and_workbooks() -> None:
    for definition in FORMS:
        yaml_path = ROOT / definition["path"]
        help_path = yaml_path.with_suffix(".help.md")
        xlsx_path = yaml_path.with_suffix(".xlsx")
        schema = form_schema(definition)
        yaml_text = DISCLAIMER + yaml.dump(schema, Dumper=_QuotedStringDumper, sort_keys=False, allow_unicode=True, width=110)
        yaml_path.write_text(yaml_text, encoding="utf-8")
        help_path.write_text(help_markdown(definition), encoding="utf-8")
        generator = CompatibleXLSFormGenerator(yaml_path.stem)
        workbook_data = generator.yaml_to_xlsform_from_data(schema, form_title=definition["title"])
        generator.create_xlsx(workbook_data, str(xlsx_path))


def validate_workbooks() -> None:
    if not XLS2XFORM.exists():
        raise SystemExit(f"Missing validator: {XLS2XFORM}")
    with tempfile.TemporaryDirectory(prefix="gic-top20-") as temp_dir:
        for definition in FORMS:
            xlsx_path = (ROOT / definition["path"]).with_suffix(".xlsx")
            output_xml = Path(temp_dir) / f"{xlsx_path.stem}.xml"
            result = subprocess.run(
                [str(XLS2XFORM), str(xlsx_path), str(output_xml)],
                capture_output=True,
                text=True,
            )
            if result.returncode:
                raise RuntimeError(f"xls2xform failed for {xlsx_path}:\n{result.stdout}\n{result.stderr}")


def validate_parity_and_layout() -> None:
    """Check every YAML field, choice, and key workbook presentation setting."""
    for definition in FORMS:
        yaml_path = ROOT / definition["path"]
        xlsx_path = yaml_path.with_suffix(".xlsx")
        schema = yaml.safe_load(yaml_path.read_text(encoding="utf-8"))
        pages = schema["inputSchema"]["properties"]["pages"]
        if schema["inputSchema"]["properties"]["title"] != definition["title"]:
            raise ValueError(f"Title mismatch in {yaml_path}")
        if len(pages) != len(definition["fields"]):
            raise ValueError(f"YAML field count mismatch in {yaml_path}")

        workbook = load_workbook(xlsx_path, data_only=False)
        has_choices = any(page["type"] in ("select_one", "select_multiple") for page in pages)
        expected_sheets = ["survey"] + (["choices"] if has_choices else []) + ["settings"]
        if workbook.sheetnames != expected_sheets:
            raise ValueError(f"Unexpected sheets in {xlsx_path}: {workbook.sheetnames}")

        survey = workbook["survey"]
        rows = list(survey.iter_rows(min_row=4, values_only=True))
        if len(rows) != len(pages):
            raise ValueError(f"Workbook field count mismatch in {xlsx_path}")
        for page, row in zip(pages, rows):
            expected_type = UPSTREAM_MODULE.TYPE_MAPPING.get(page["type"], "text")
            if expected_type in ("select_one", "select_multiple"):
                expected_type += f" {page['name']}_choices"
            expected = (expected_type, page["name"], page["label"], page["hint"], "yes" if page["required"] else "no")
            if tuple(row[:5]) != expected:
                raise ValueError(f"YAML/XLSX field mismatch for {page['name']} in {xlsx_path}: {row[:5]} != {expected}")

        if survey.freeze_panes != "A2" or survey.auto_filter.ref != survey.dimensions:
            raise ValueError(f"Survey navigation formatting missing in {xlsx_path}")
        if survey.column_dimensions["D"].width < 50:
            raise ValueError(f"Hint column too narrow in {xlsx_path}")

        if has_choices:
            choices = workbook["choices"]
            actual_choices = list(choices.iter_rows(min_row=2, values_only=True))
            expected_choice_count = sum(len(page.get("options") or []) for page in pages)
            if len(actual_choices) != expected_choice_count:
                raise ValueError(f"Choice count mismatch in {xlsx_path}")
            if choices.freeze_panes != "A2" or choices.auto_filter.ref != choices.dimensions:
                raise ValueError(f"Choice navigation formatting missing in {xlsx_path}")

        settings = workbook["settings"]
        if tuple(cell.value for cell in settings[1]) != ("form_title", "form_id", "version", "public_key"):
            raise ValueError(f"Invalid settings headers in {xlsx_path}")
        if settings.cell(2, 1).value != definition["title"]:
            raise ValueError(f"Invalid settings title in {xlsx_path}")
        for sheet in workbook.worksheets:
            for row in sheet.iter_rows():
                for cell in row:
                    if isinstance(cell.value, str) and cell.value.startswith("="):
                        raise ValueError(f"Unexpected formula in {xlsx_path}:{sheet.title}!{cell.coordinate}")


def update_index_and_guides(manifest: dict[str, Any]) -> None:
    index_data = load_index(ROOT)
    index_by_path = {item["filePath"]: item for item in index_data["forms"]}
    selected_records = []
    for definition in FORMS:
        record = index_by_path.get(definition["path"])
        if not record:
            raise KeyError(f"Missing forms-index record: {definition['path']}")
        fields = definition["fields"]
        record["title"] = definition["title"]
        record["questionCount"] = len(fields)
        record["questionTypes"] = sorted({field[3] for field in fields})
        record["hasXlsForm"] = True
        record["hasHelp"] = True
        record["helpSnippet"] = definition["purpose"]
        selected_records.append(dict(record))
    write_index(index_data, ROOT)
    build_catalog.write_outputs(index_data)

    seo_path = ROOT / "scripts" / "generate_static_seo.py"
    spec = importlib.util.spec_from_file_location("gic_static_seo", seo_path)
    if not spec or not spec.loader:
        raise RuntimeError(f"Could not load {seo_path}")
    seo = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(seo)
    for definition, manifest_item, record in zip(FORMS, manifest["forms"], selected_records):
        expected = ROOT / manifest_item["guidePath"]
        generated = ROOT / "guides" / f"{seo.slugify(record['id'])}.html"
        if expected != generated:
            raise ValueError(f"Guide path mismatch: {expected} != {generated}")
    selected, _ = seo.build_guides(selected_records)
    if len(selected) != len(FORMS):
        raise RuntimeError(f"Expected {len(FORMS)} regenerated guides, got {len(selected)}")

    for item in manifest["forms"]:
        item["status"] = "reworked"
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--validate-only", action="store_true", help="Validate existing rebuilt XLSForms without rewriting files")
    args = parser.parse_args()
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    validate_definitions(manifest)
    if not args.validate_only:
        write_sources_and_workbooks()
        validate_workbooks()
        update_index_and_guides(manifest)
    validate_parity_and_layout()
    validate_workbooks()
    print(json.dumps({"forms": len(FORMS), "validated": len(FORMS), "mode": "validate" if args.validate_only else "rebuild"}))


if __name__ == "__main__":
    main()
