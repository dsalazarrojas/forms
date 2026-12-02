# Email Notification Preferences

## Purpose
This form lets customers and team members choose how often they receive transactional and marketing emails. It captures the account address, the category of notifications, digest frequency and time, and whether the rule is active — so your system can honor preferences accurately.

## How To Complete This Form
Enter the account email whose preferences you are changing, select the notification category and how often you want it, then pick a delivery time and timezone if you chose a digest. Set the status to Enabled to activate the rule or Paused to keep it without delivery. An alternate forwarding address is optional.

## Field-by-Field Explanation
- **Account Email** (`account_email`, email, required): The inbox that receives these notifications.
- **What Do You Want to Be Notified About?** (`notification_type`, select_one, required): Category of emails this preference controls.
- **Email Frequency** (`email_frequency`, select_one, required): Immediate, daily digest, weekly digest, or opt-out for that category.
- **Preferred Delivery Time** (`digest_time`, time, optional): Only matters if you selected a digest frequency.
- **Timezone** (`timezone`, select_one, optional): Used to deliver digests at your local time; choose the closest zone.
- **Email Format** (`email_format`, select_one, optional): HTML or Plain Text rendering.
- **Status for This Preference** (`notification_status`, select_one, required): Enabled or Paused — pausing preserves the rule for later reactivation.
- **Send a Copy to Another Address** (`alternate_email`, email, optional): Carbon-copy matching notifications to a second inbox.

## Before Publishing
Preference forms control deliverability — confirm that your email backend actually respects the frequency and status values before offering them, and never present "Do Not Send" if transactional security alerts are mandatory. Security and account alerts should remain enabled regardless of marketing opt-outs, and should be called out separately if required. Honor opt-outs promptly per CAN-SPAM and your privacy notice, and log preference changes with a timestamp. Keep email lists scoped to the submitted address; do not add alternate forwarding targets to marketing audiences without separate consent.
