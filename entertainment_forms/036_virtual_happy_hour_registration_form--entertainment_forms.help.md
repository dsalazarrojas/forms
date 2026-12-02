# Virtual Happy Hour Registration Form - Help Guide
## Purpose
This form lets someone register and host a virtual happy hour with their team, club, or friends. It is used by the event host to provide the event details and the number of expected attendees so the organizer can send the meeting link and prepare. It collects the host's contact details, the event date and time, the video platform, the number of guests, and any special requests.

## How To Complete This Form
To complete this form, follow these steps:

1. In the Event Details section, enter the host's name and email. The event link and updates are sent to the email.
2. Add your phone number only if you want to be reachable by phone.
3. Select the event date and time, and choose the video platform you plan to use.
4. In the Guest Information section, enter how many people will join you.
5. Add any notes or special requests, then submit.

## Field-by-Field Explanation

* **Host Name** (`host_name`, text, required): The name of the person hosting the happy hour.
* **Host Email** (`host_email`, email, required): The address the event link and any updates are sent to.
* **Host Phone** (`host_phone`, text, optional): A number to reach you by phone if needed.
* **Event Date** (`event_date`, date, required): The date the happy hour takes place.
* **Event Time** (`event_time`, time, required): The time the happy hour starts.
* **Event Platform** (`platform`, select_one, optional): The video platform you plan to use, such as Zoom or Microsoft Teams.
* **Number of Guests** (`number_of_guests`, number, optional): How many people will join you. Leave blank if it is just you.
* **Notes or Special Requests** (`notes`, text, optional): Dietary needs, access requirements, or anything else the organizer should know.

## Before publishing
- Confirm the platform you will actually use and either select it or remove the Event Platform question so guests are not misled about the meeting provider.
- Decide how the meeting link is shared and state the expected response deadline in your invitation; the form does not send links automatically.
- For distributed teams, note in your invitation whether the event time is shown in a particular time zone, since the form records a local time only.
- Add an expected age or participation guideline to the notes hint if your organization restricts attendance (for example, 21+ events).
- The form collects attendee counts and host contact details; tell hosts what the data is used for and how long it is kept.
