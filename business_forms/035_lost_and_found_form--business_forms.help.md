# Lost and Found Report

## Purpose
This form is for anyone who has lost an item on site or found an item that belongs to someone else. The front desk or operations team uses it to log what the item is, where and when it was lost or found, and how to reach the reporter — so matches can be made and items returned promptly.

## How To Complete This Form
First indicate whether you are reporting a lost or found item, then describe the item and where the loss or discovery happened. Add the date and your contact information so staff can follow up. Be specific in descriptions; good detail is often what confirms a rightful owner.

## Field-by-Field Explanation
- **Are You Reporting a Lost or Found Item?** (`report_type`, select_one, required): Lost and found reports are matched against each other — this tells staff which side you are on.
- **Item Description** (`item_description`, text, required): Color, brand, size, and any unique marks. Avoid including sensitive codes or passwords.
- **Item Category** (`item_category`, select_one, optional): Broad grouping to speed up searching.
- **Where Was It Lost or Found?** (`location_details`, text, required): Specific location — floor, room number, or outdoor area.
- **Date Lost or Found** (`date_lost_found`, date, required): Calendar date of the event.
- **Approximate Time** (`time_lost_found`, time, optional): Helps narrow down security footage or cleaning logs if needed.
- **Your Name** (`reporter_name`, text, required): Person submitting the report.
- **Contact Email or Phone** (`reporter_contact`, text, required): Preferred follow-up channel.
- **Additional Details** (`additional_details`, text, optional): Proof-of-ownership hints, contents overview, or return preferences.

## Before Publishing
Lost and found data can be sensitive — require a proof-of-ownership check (description match, ID, or contents detail) before handing anything over, and never publish item details or reporter contacts publicly. Check that location options reflect real areas in your facility, and set a clear retention and disposal timeline for unclaimed items in your internal policy. Keep contact information access limited to the team that manages returns, and avoid collecting facility access codes or financial credentials in this form.
