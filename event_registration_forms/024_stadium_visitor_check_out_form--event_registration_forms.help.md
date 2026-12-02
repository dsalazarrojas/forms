# Stadium Visitor Check Out Form - Help Guide

## Purpose
This form collects feedback from visitors as they leave an event at the stadium. It is filled out by the visitor at the end of their visit and captures the event they attended, the areas of the venue they used, an overall experience rating, and any comments. Stadium staff use the responses to track visitor satisfaction and spot issues with specific events, areas, or services.

## How To Complete This Form
To complete this form, follow the steps below:

1. Enter your full name and an email address so staff can follow up if needed.
2. Add a phone number only if you prefer to be contacted that way.
3. Select the type of event you attended and the main venue area you visited.
4. Select the date of the event.
5. Rate your overall experience and indicate whether you would visit again.
6. Leave any comments about your visit and submit the form.

## Field-by-Field Explanation

* **Full Name** (`full_name`, `text`, required: true): Enter the visitor's full name.
* **Email Address** (`email_address`, `email`, required: true): Enter an email address in case we need to follow up about your visit.
* **Phone Number** (`phone_number`, `text`, required: false): Enter a phone number only if you want to be contacted by phone.
* **Event Attended** (`event_attended`, `select_one`, required: true): Select the type of event you attended at the stadium.
	+ Options: Football Match, Baseball Game, Basketball Game, Concert, Festival, Trade Show, Other
* **Venue Area Visited** (`venue_area`, `select_one`, required: false): Select the main area of the stadium you visited.
	+ Options: Main Stadium Bowl, East Stand, West Stand, VIP Lounge, Concessions, Parking Area, Other
* **Event Date** (`event_date`, `date`, required: true): Select the date of the event you attended.
* **Overall Experience Rating** (`experience_rating`, `select_one`, required: true): Rate your overall experience at the event.
	+ Options: Excellent, Good, Average, Fair, Poor
* **Would You Visit Again?** (`visit_again`, `select_one`, required: false): Let us know if you would return for another event.
	+ Options: Yes, Maybe, No
* **Comments** (`comments`, `text`, required: false): Share what went well or what could be improved about your visit.

## Before Publishing
Before publishing this form, decide how feedback will be reviewed and who will respond to comments that need follow-up, and set an expectation for response time. Make the contact fields optional if visitors may want to give feedback anonymously, and use the email address only for follow-up about their own visit, not for marketing, unless you have permission. If a comment describes a safety or security concern, make sure staff know how to route it to the appropriate team. Confirm that the event and venue options match the events your stadium actually hosts. Review how visitor data is stored and follow your local data protection requirements for collecting personal details.

## Tips
Be specific in your comments, including the area of the stadium and approximate time of day, so staff can act on the feedback. You do not need to leave your phone number unless you want a direct call.
