# Team Practice Session Booking Form - Help Guide
## Purpose
This form books a practice session for a sports team at a training facility or field. It is used by coaches and team managers to reserve time, specify the sport and team size, and communicate facility needs. The submission lets the venue confirm availability and prepare the space for the session.

## How To Complete This Form
Enter the team name and the responsible coach or manager's contact details. Select the sport and team level, enter the expected number of players, and provide the preferred facility and date. Choose the start and end times, select any additional facilities needed, describe the session focus, and add any other notes before submitting.

## Field-by-Field Explanation
* **Team Name** (`team_name`, text, required): Name of the team booking the session.
* **Coach or Manager Name** (`coach_name`, text, required): Person responsible for the booking and day-of contact.
* **Coach Email** (`coach_email`, email, required): Where confirmation is sent.
* **Coach Phone** (`coach_phone`, text, optional): For day-of coordination.
* **Sport** (`sport_type`, select_one, required): Which sport the session is for.
* **Preferred Facility or Location** (`practice_location`, text, required): Field, court, or training area requested.
* **Team Level** (`practice_level`, select_one, required): Competitive tier — helps staff allocate appropriate space.
* **Number of Players Attending** (`team_size`, number, required): Expected attendance; used for capacity and safety planning.
* **Practice Date** (`practice_date`, date, required): Date of the session.
* **Start Time** (`start_time`, time, required): When the session begins.
* **End Time** (`end_time`, time, required): When the session ends.
* **Facilities Needed** (`facilities_needed`, select_multiple, optional): Additional spaces or equipment.
* **Session Focus** (`practice_focus`, text, optional): What the team will work on (drills, scrimmage, etc.).
* **Additional Notes** (`additional_notes`, text, optional): Other requests or context.

## Tips
* Allow buffer time before and after your session for setup and warm-up — back-to-back bookings may not leave room for it.
* Include accurate player counts so the facility can assign a space that meets your needs without overcrowding.

## Before publishing
Update the sport, facility, and level options to match your actual offerings and display hours, rates, cancellation and no-show policies, and any insurance or supervision requirements alongside this form. Confirm that requested times align with facility availability before sending a final confirmation. Do not imply that submission guarantees the requested slot — describe your approval workflow.
