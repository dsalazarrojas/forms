# In-Kind Contribution Report

## Purpose
This form logs non-cash contributions — goods, services, or professional time — that our organisation receives around an event. Staff, volunteers, and committee members file it whenever a business or individual donates something instead of money: printed banners, catering, venue hours, auction items. Each report records the event it relates to, who gave what, roughly how many items or hours, and an estimated value. The development team uses these reports for thank-you letters, annual reporting, and planning next year's sponsor asks.

## How To Complete This Form
1. Enter the date the contribution was made or received in "Event Date".
2. Name the event it belongs to, such as the spring gala or the awareness week.
3. Categorise the occasion under "Event Type" and say where it stands under "Event Status".
4. Identify the giver in "Contributor Name"; add their email if you have it so we can send thanks.
5. Describe exactly what was given in "What Was Given" — specifics make acknowledgements and audits easy.
6. Add a count of items or hours if known.
7. Enter your honest estimate of the contribution's value in US dollars.

## Field-by-Field Explanation
* **Event Date** (`event_date`, `date`, required): When the contribution happened.
* **Event Name** (`event_name`, `text`, required): Which event or drive the gift is tied to.
* **Event Type** (`event_type`, `select_one`, required): Gala, auction, campaign, community event, sponsor drive, or not tied to one event.
* **Event Status** (`event_status`, `select_one`, required): Planned, completed, or cancelled at the time of reporting.
* **Contributor Name** (`contributor_name`, `text`, required): Who donated the goods or services.
* **Contributor Email** (`contributor_email`, `email`, optional): For thank-you notes and acknowledgement letters.
* **What Was Given** (`in_kind_contribution_description`, `text`, required): A specific description of the contribution.
* **Number Of Items Or Hours** (`non_cash_donations`, `number`, optional): Item count, or hours contributed for services.
* **Estimated Value (USD)** (`non_cash_value`, `number`, required): Best estimate of normal purchase cost; estimates are acceptable.

## Tips
* File one report per contributor per event rather than lumping several donors into a single entry.
* Ask the donor how they valued the gift while they're standing in front of you — their figure beats guessing later.
* Services count too: a photographer's four hours is a real contribution and belongs here.

## Before Publishing
Be careful with tax language: this form's value field is the filer's own estimate, not an appraisal, and saying or implying that any report qualifies a donor for a deduction is a claim your organisation may not be entitled to make — check applicable tax rules and have receipts reviewed before issuing anything that mentions deductibility. Confirm internally who receives these submissions and who is responsible for sending acknowledgements within your stated timeframe, since unacknowledged donors rarely give twice. If your accounting rules require supporting documents (invoices, letters of donation) for non-cash entries, note on the page where those should be sent, because this form does not accept file uploads. Finally, decide whether cancelled events should still log their pledged contributions, and adjust the Event Status guidance if your answer differs from what's written here.
