# Valve Inspection Checklist - Help Guide

## Purpose
This checklist records the condition of individual valves during routine plant or facility inspections. Maintenance technicians fill it out after visually checking each valve for wear, corrosion, and leaks. Each submission captures the valve's tag number, overall condition rating, leak status, date and time, and any photos or follow-up actions, so a valve's condition can be compared between inspection rounds and problems escalated before they become failures.

## How To Complete This Form
1. Enter the valve's ID or tag number exactly as printed on the valve.
2. Rate the overall condition (Excellent, Good, Poor, Very poor).
3. Select the leak status observed at the body, stem, or connections.
4. Record the date and time of the inspection.
5. Indicate whether photos were taken and list their references if so.
6. Describe any corrective action taken or recommended.
7. Name the person responsible for follow-up, if any.
8. Add any other observations in the notes field.

## Field-by-Field Explanation
* **Valve ID or tag number** (`valve_id`, text, required): Identifies exactly which valve was inspected so history stays tied to the right asset.
* **Overall valve condition** (`valve_condition`, select_one, required): Rate the valve's general state based on visual checks for wear, corrosion, and smooth operation.
* **Leak status** (`valve_leak`, select_one, required): Describes leakage at the valve body, stem, or connections — none, a minor drip, or an active leak.
* **Inspection date** (`inspection_date`, date, required): The calendar day the valve was physically inspected.
* **Inspection time** (`inspection_time`, time, required): Approximate time of the inspection, useful when several valves are checked in one walkdown.
* **Were photos taken?** (`photo_evidence`, select_one, optional): Lets reviewers know whether photographic evidence exists for this inspection.
* **Photo reference** (`photo_reference`, text, optional): Filenames or reference numbers of the photos so they can be matched to this record later.
* **Action taken or recommended** (`corrective_action`, text, optional): Any immediate fix applied on the spot or follow-up work you recommend.
* **Follow-up assigned to** (`assigned_to`, text, optional): The person or team accountable for outstanding follow-up on this valve.
* **Additional notes** (`notes`, text, optional): Other observations such as operating pressure, unusual noise, or accessibility problems.

## Tips
* Fill in one submission per valve rather than combining several valves into a single record.
* Take photos whenever you rate a valve Poor or Very poor — they make the follow-up conversation much easier.
* Be specific in the notes ("stem drips when half-open") instead of writing generic comments.
* Submit the form the same day as the walkdown while details are fresh.

## Before publishing
* Confirm this checklist matches your facility's own maintenance program before rollout — if your valves require recorded test pressures or torque values, add those prompts to the notes field or extend the form.
* Decide whether photos should be mandatory for Poor or Very poor ratings; they are currently optional.
* If valves at your site fall under process-safety or plumbing-code inspection regimes, this internal record does not replace the legally mandated certification procedure — pair it with whatever your jurisdiction requires.
* Agree internally how long completed records are kept so condition trends can actually be compared over time.
