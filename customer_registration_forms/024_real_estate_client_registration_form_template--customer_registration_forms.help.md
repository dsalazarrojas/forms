# Real Estate Client Registration Form - Help Guide

## Purpose

This form registers a new client with a real estate agency before they buy, sell, rent, or lease property through that agency. It is completed by prospective clients — homebuyers, renters, commercial tenants, or landowners — or by an agent on their behalf during a first consultation. It collects the client's contact details, the type of property they are interested in, the address of the property involved, anticipated move-in timing, and notes from either the client or the agent. Submitting it lets the agency match the client with the right agent and prepare relevant listings before the first meeting.

## How To Complete This Form

1. Enter your own name and preferred contact details in **Contact Information**, and your full legal name in **Client Name**.
2. If someone other than you will manage the transaction (for example, an attorney or family member), provide their name, email, and phone in the three **Transaction Contact** fields.
3. List your current mailing address so the agency can send documents.
4. If an agent is already assisting you, enter their name under **Assigned Agent**.
5. Choose the **Property Type** you are interested in and enter the **Property Address** if a specific property is involved.
6. Provide your date of birth only if your lender, landlord, or title company requires identity verification.
7. Enter your expected move-in date and, if your building schedules move-in windows, your preferred arrival time.
8. Use **Additional Notes** for anything else the agency should know; agents can record follow-up items under **Agent Notes**.

## Field-by-Field Explanation

*   **Contact Information** (`contact_information`, `text`, `required`): Your full name plus the best email or phone number for the agency to reach you.
*   **Transaction Contact Person** (`contact_person`, `text`, `optional`): The person handling the transaction on your behalf, if different from you.
*   **Transaction Contact Email** (`contact_email`, `email`, `optional`): Email address for that transaction contact.
*   **Transaction Contact Phone** (`contact_phone`, `text`, `optional`): Phone number for that transaction contact.
*   **Client Name** (`client_name`, `text`, `required`): Full legal name of the client registering for services.
*   **Current Address** (`address`, `text`, `optional`): Your current mailing address, including city, state, and ZIP code.
*   **Assigned Agent** (`agent_name`, `text`, `optional`): Name of the agent already assisting you, if any.
*   **Property Type** (`real_estate_type`, `select_one`, `optional`): Residential, Commercial, Industrial, Land, or Other.
*   **Property Address** (`property_address`, `text`, `optional`): Street address of the property involved, including unit number, city, state, and ZIP code.
*   **Date of Birth** (`date_of_birth`, `date`, `optional`): Used only where identity verification is required by a lender, landlord, or title company.
*   **Time of Birth (If Requested)** (`time_of_birth`, `time`, `optional`): Rarely needed — provide only if specifically requested.
*   **Anticipated Move-In Date** (`date_of_move_in`, `date`, `optional`): When you expect to occupy the property.
*   **Preferred Move-In Time** (`time_of_move_in`, `time`, `optional`): Preferred arrival time on your move-in date.
*   **Agent Notes** (`agent_note`, `note`, `optional`): Follow-up items or requirements discussed with the client, recorded by the agent.
*   **Additional Notes** (`client_note`, `note`, `optional`): Anything else the agency should know about your needs, timeline, or questions.

## Before Publishing

*   Add a link to your privacy policy near the date-of-birth fields, and confirm your data storage practices comply with the privacy laws that apply where your clients live. Do not collect identity data unless you actually need it.
*   Review every question for relevance before embedding this form on a public page — as a brokerage you must serve clients consistently, so keep only what you need to do that.
*   Edit the **Property Type** options to match your market (for example, add "Multi-Family" or "Vacation Rental") and mark as required whichever fields your CRM needs to create a client record.
*   Make clear on the page where you embed this form that submitting it does not create an agency relationship — your buyer/seller representation agreement remains a separate document the client signs.
