# Car Photography Session Booking Form - Help Guide

## Purpose
Car owners, dealers, and commercial clients use this form to book a professional photography session for a vehicle. Clients provide their contact details, the vehicle's year, make, model, color, condition, and ownership status, plus their preferred session type, date, time, location, and package. The photographer uses these details to confirm availability, quote add-on services, plan the shoot, and agree on how the photos will be used. The form captures a booking request, not a confirmed appointment or a binding rights license.

## How To Complete This Form
1. **Client Information**: Fill in your first and last name, email address, and phone number, plus your company or organization if applicable.
2. **Vehicle Information**: Describe the vehicle to photograph: year, make, model, exterior color, condition, any modifications, and confirm your ownership or permission to photograph it.
3. **Session Preferences**: Choose the session type, preferred date and time, expected duration, and location, and add a backup date if useful.
4. **Photography Style and Shot List**: Select the styles you want and list any specific shots you need.
5. **Package Selection**: Pick a package that fits your needs and budget, and add any extra services.
6. **Props and Weather**: Note any props or equipment you need and choose a weather-contingency plan.
7. **Payment Information**: Indicate your deposit status and how you plan to pay.
8. **Usage Rights**: Select how you intend to use the photos.
9. **Terms Agreement**: Confirm you agree to the photographer's terms before submitting.

## Field-by-Field Explanation

### Client Information
- **First Name** (`first_name`, `text`, required): Your first name.
- **Last Name** (`last_name`, `text`, required): Your last name.
- **Email Address** (`email`, `email`, required): Your email address for session communications.
- **Phone Number** (`phone`, `text`, required): Your contact number.
- **Company or Organization** (`company_organization`, `text`, optional): If you represent a company or organization.

### Vehicle Information
- **Vehicle Year** (`vehicle_year`, `text`, required): The year of the vehicle.
- **Vehicle Make** (`vehicle_make`, `text`, required): The manufacturer of the vehicle.
- **Vehicle Model** (`vehicle_model`, `text`, required): The model of the vehicle.
- **Vehicle Color** (`vehicle_color`, `text`, required): The exterior color of the vehicle.
- **Vehicle Condition** (`vehicle_condition`, `select_one`, required): The current condition of the vehicle (Showroom/Excellent, Very Good, Good, Fair, Needs detailing).
- **Vehicle Modifications** (`vehicle_modifications`, `text`, optional): Any custom modifications on the vehicle.
- **Vehicle Ownership** (`vehicle_ownership`, `select_one`, required): Whether you own the vehicle or have permission to photograph it (owner, permission holder, dealer, or client vehicle).

### Session Preferences
- **Session Type** (`session_type`, `select_one`, required): The type of shoot you want (Portfolio/Personal, Commercial/Advertising, Social Media, Event Coverage, Dealership Inventory, Magazine/Publication, Other).
- **Preferred Session Date** (`session_date`, `date`, required): Your first-choice date for the session.
- **Preferred Session Time** (`session_time`, `time`, required): The time of day for the session.
- **Expected Duration** (`session_duration`, `select_one`, required): The expected duration of the session (30 minutes, 1 hour, 2 hours, 3-4 hours, Full day, Multiple days).
- **Location Preference** (`location_preference`, `select_one`, required): Where you want to shoot (Studio, Urban/City, Natural/Outdoor, Garage/Industrial, Racetrack, Scenic route, Client's location, Other).
- **Location Address** (`location_address`, `text`, optional): A specific address for the shoot, if known.
- **Backup Date** (`backup_date`, `date`, optional): An alternative date in case of bad weather.
- **Photography Style** (`photography_style`, `select_multiple`, required): The desired style of the shoot (Classic/Traditional, Modern/Contemporary, Dramatic/High contrast, Natural/Light, Action/Motion, Detail-focused, Artistic/Creative, Documentary).
- **Shot List** (`shot_list`, `text`, optional): Specific shots you want captured.

### Package and Services
- **Package Selection** (`package_selection`, `select_one`, required): Choose your package (Basic - 10 edited photos - $200, Standard - 25 edited photos - $400, Premium - 50 edited photos - $700, Commercial - 100+ photos - $1,200, Custom package).
- **Additional Services** (`additional_services`, `select_multiple`, optional): Add any extra services like vehicle detailing, drone photography, video reel, rush editing, print, or social media packages.
- **Props Needed** (`props_needed`, `select_one`, optional): Whether you need props or equipment (No props, Lighting equipment, Backdrop, Smoke/fog effects, Models, Other).
- **Props Details** (`props_details`, `text`, optional): Describe the props you need.

### Session Logistics
- **Weather Contingency** (`weather_contingency`, `select_one`, required): Plan for bad weather (Reschedule, Indoor backup location, Proceed anyway, Undecided).

### Payment and Usage
- **Deposit Payment** (`deposit_paid`, `select_one`, required): Whether you are ready to pay the deposit, need an invoice, or have already paid.
- **Payment Method** (`payment_method`, `select_one`, required): How you plan to pay (Credit Card, Debit Card, Bank Transfer, PayPal, Check, Cash).
- **Usage Rights** (`usage_rights`, `select_multiple`, required): How you intend to use the photos (Personal use, Social media, Commercial advertising, Print publication, Website, Portfolio, Resale).
- **Special Requests** (`special_requests`, `text`, optional): Any special requirements for the shoot.
- **How Did You Hear About Us** (`how_heard_about_us`, `select_one`, optional): How you found the photographer (Website, Social media, Referral, Advertisement, Previous client, Other).
- **Terms Agreement** (`terms_agreement`, `select_one`, required): Confirm you agree to the terms and conditions.
- **Booking Date** (`booking_date`, `date`, optional): The date the booking request is submitted, usually filled in automatically.

## Before publishing
- This form is a booking request, not a confirmed appointment: your workflow should still send a confirmation with the agreed date, time, location, and deposit payment, and package pricing should match what clients are actually quoted.
- Review the package and add-on prices in the option lists before publishing so the form never shows stale or outdated rates.
- The Usage Rights answers are the client's intended use, not a binding rights or licensing agreement: make sure the final terms and license scope are confirmed in your booking contract, especially for commercial, resale, or publication use.
- Deposit and payment information is sensitive: if you collect card details, route payment through a secure processor rather than a plain form field, and do not use this form to imply a payment was completed.
- If the shoot is at a location that requires access (racetrack, garage, scenic routes, client premises) or if models or smoke/fog effects are requested, confirm permits and consent are arranged before the session date.