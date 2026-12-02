# Golf Day Score Prediction Contest Entry - Help Guide

## Purpose

Players registered for our annual golf day use this form to enter the side contest: predict your own 18-hole gross score before you tee off, and the closest prediction wins. Your entry also confirms which course you're playing and your tee time, so we can verify results against your signed scorecard. One entry per player — no re-guessing after the front nine.

## How To Complete This Form

1. Enter your **First Name**, **Last Name**, and **Email Address** so we can match your entry to your playing registration.
2. Choose the **Course You're Playing** and your **Tee Time**.
3. Lock in your **Predicted Gross Score** and today's date under **Prediction Submitted On**.
4. Tick both **Rules Confirmation** boxes, add optional **Comments**, and submit before your round starts.

## Field-by-Field Explanation

* **First Name** (`first_name`, text, required): Matches your entry to your golf-day registration.
* **Last Name** (`last_name`, text, required): Used on the leaderboard posted after the round.
* **Email Address** (`email`, email, required): Where winner announcements and result summaries are sent.
* **Phone Number** (`phone_number`, text, optional): Handy on the day if there are schedule or weather changes.
* **Course You're Playing** (`golf_course`, select_one, required): Championship, Links, or Executive course — each has its own leaderboard.
* **Tee Time** (`tee_time`, time, required): When your round starts; predictions close at this time.
* **Predicted Gross Score** (`predicted_score`, number, required): Your predicted 18-hole total, for example 85 — closest without going under wins.
* **Prediction Submitted On** (`submission_date`, date, required): The date you locked your guess; it must be on or before your tee-off date.
* **Rules Confirmation** (`rules_read`, select_multiple, required): Tick both: "I have read the official contest rules" and "I understand scores are verified against my signed card".
* **Comments** (`comments`, note, optional): Trash talk, confessions of optimism, or notes for the organizers.

## Before Publishing

- Enforce the lock-in rule: entries timestamped after a player's tee time can't count, so state the cutoff clearly at the top of the form.
- Confirm the prize and how ties are settled (for example, earliest submission wins) before publishing, and put both in the official rules you link here.
- Scores must be verified against signed scorecards, not self-reported totals, before the leaderboard is finalized.
- If weather shortens or cancels rounds, announce whether predictions carry over or void — decide this before the event, not after.
