# Daily Flight Operations Report — Help Guide

## Purpose

This form is used by flight crews and operations staff to log each flight flown in a day for a small aviation fleet. It records the flight number, aircraft registration, route, scheduled versus actual times, any delays and their cause, crew, fuel, and passenger counts, plus a free-form field for incidents or anomalies. The operations manager uses the completed reports to keep an accurate daily log, spot recurring delays, and pass issues to maintenance or scheduling.

## How To Complete This Form

1. Enter the report date and the flight number and aircraft registration exactly as filed — these identify the flight in the daily log.
2. Record the scheduled and actual departure and arrival times. Only fill the actual times if they differ from schedule; leave them blank when the flight was on time.
3. If the flight was delayed or cancelled, select **Yes** on **Flight Delayed**, choose the main reason, and enter the delay duration in minutes.
4. Fill in the pilot, fuel loaded, and passenger count for your operation's record-keeping needs.
5. Use **Incidents And Anomalies** for anything safety-relevant. If nothing notable occurred, leave it blank.
6. Enter your name in **Report Prepared By** and submit the report before the end of your shift.

## Field-by-Field Explanation

* **Report Date** (`report_date`, date, required): The day this report covers.
* **Flight Number** (`flight_number`, text, required): The flight number as filed in the schedule.
* **Aircraft Registration** (`aircraft_registration`, text, required): The tail number or registration that identifies the aircraft.
* **Route** (`route`, text, optional): Departure and destination airports, e.g. LAX to SFO.
* **Scheduled Departure Time** (`scheduled_departure`, time, optional): The departure time from the published schedule.
* **Actual Departure Time** (`actual_departure`, time, optional): The real departure time, when different from schedule.
* **Scheduled Arrival Time** (`scheduled_arrival`, time, optional): The arrival time from the published schedule.
* **Actual Arrival Time** (`actual_arrival`, time, optional): The real arrival time, when different from schedule.
* **Flight Delayed** (`flight_delay`, select_one, optional): Yes if the flight ran more than 15 minutes late.
* **Delay Or Disruption Reason** (`delay_reason`, select_one, optional): The main cause of a delay or cancellation, if one occurred.
* **Delay Duration** (`delay_minutes`, number, optional): How late the flight was, in minutes.
* **Pilot In Command** (`captain`, text, optional): The name of the pilot responsible for the flight.
* **Fuel Loaded** (`fuel_loaded`, number, optional): Fuel loaded, in the units your operation tracks.
* **Passenger Count** (`passenger_count`, number, optional): Passengers carried; use 0 for cargo or repositioning flights.
* **Incidents And Anomalies** (`incidents_notes`, text, optional): Safety-relevant events or abnormal observations during the flight.
* **Additional Notes** (`operator_notes`, text, optional): Anything else the operations team should know.
* **Report Prepared By** (`prepared_by`, text, required): Your name, to attribute the report.

## Before Publishing

* This form is a record-keeping tool, not a substitute for your organization's required operational or safety reporting procedures. Confirm with your compliance team before relying on it for anything regulatory, and report actual incidents through the channels your operation already requires.
* Update the delay reason options so they match the categories your operations team uses — if you track ground handling or crew issues separately, adjust the list.
* Decide whether fields like fuel loaded and passenger count are needed for your fleet; if not, remove them to keep the daily log lean.
* Confirm who should receive the submitted reports and set up the notification inbox so the operations manager sees each day's entries promptly.
* Test the form with a sample entry to verify the time fields accept your expected format (for example, 24-hour time) before rollout.
