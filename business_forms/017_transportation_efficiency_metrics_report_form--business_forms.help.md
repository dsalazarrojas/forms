# Transportation Efficiency Metrics Report Form - Help Guide

## Purpose
This form collects a periodic summary of transportation efficiency for a fleet or route group. It is used by fleet managers, operations analysts, or dispatch supervisors to report distance, fuel or energy use, and on-time performance over a defined reporting period. The report helps leadership compare efficiency across periods, spot trends, and prioritize routing or maintenance improvements.

## How To Complete This Form
1. Enter the report date, the start and end of the reporting period, and your name and email as the submitter.
2. Specify the vehicle and fuel types covered, then report total distance traveled and total fuel or energy consumed, and optionally average efficiency and on-time rate.
3. Add notes on route efficiency factors, maintenance or downtime impacts, and any methodology or units the reviewer needs to interpret the figures.

## Field-by-Field Explanation
* **Report Date** (`report_date`, date, required): When this report is filed.
* **Reporting Period Start** (`reporting_period_start`, date, required): First day of the period covered.
* **Reporting Period End** (`reporting_period_end`, date, required): Last day of the period. Must not be before the start date.
* **Submitted By** (`submitted_by`, text, required): Person or team accountable for the data in this report.
* **Submitter Email** (`submitter_email`, email, required): Contact for follow-up questions.
* **Vehicle Type** (`vehicle_type`, select_one, required): Fleet category this report aggregates.
* **Primary Fuel Type** (`fuel_type`, select_one, required): Dominant energy source for these vehicles.
* **Total Distance Traveled** (`total_distance`, number, required): Aggregate distance. Clarify miles vs. kilometers in Additional Notes.
* **Total Fuel or Energy Consumed** (`fuel_consumed`, number, required): Aggregate consumption. Clarify gallons, liters, or kWh in Additional Notes.
* **Average Fuel Efficiency** (`average_fuel_efficiency`, text, optional): Computed efficiency figure with units, e.g., "8.2 MPG".
* **On-Time Performance** (`on_time_rate`, number, optional): Percentage of trips on schedule (0–100).
* **Route Efficiency Notes** (`route_efficiency_notes`, text, optional): Narrative explaining detours, load factors, or routing changes that influenced efficiency.
* **Maintenance or Downtime Notes** (`maintenance_issues`, text, optional): Downtime or breakdowns that affected availability or fuel use.
* **Additional Notes** (`additional_notes`, text, optional): Data sources, calculation methods, or unit conventions.

## Before Publishing
Make clear that figures are self-reported operational metrics, not certified regulatory or emissions compliance data — do not present the form as verifying fuel-economy standards, safety, or environmental compliance without qualified review and supporting documentation. Require submitters to state Units (miles vs. kilometers, gallons vs. liters vs. kWh) and data sources so reviewers are not left guessing, and validate that the period end is not before the start. Limit access to fleet performance data to staff who need it, retain reports per your operations record-retention schedule, and avoid collecting sensitive personal data (do not ask for driver license numbers, full vehicle identification numbers in bulk, or unrelated employee IDs). If you later add cost or driver-level fields, keep that data restricted and describe its use in your privacy notice.
