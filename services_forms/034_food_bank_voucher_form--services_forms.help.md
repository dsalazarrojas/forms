# Food Bank Voucher Form - Help Guide

## Purpose

This form records a food bank voucher so staff can issue, track, and redeem food assistance in an organized way. Intake staff use it to capture who the voucher is for, what goods it covers, when it expires, and where it can be picked up. It collects the voucher details, client information, item bundle, and current status so every voucher can be matched to a client and its lifecycle tracked from issue to redemption.

## How To Complete This Form

1. Fill in the required fields marked with an asterisk (*): Voucher Number, Issue Date, Expiry Date, Client Name, Voucher Type, Item Bundle or Allowance, and Voucher Status.
2. Use one form per voucher. If a household receives multiple bundles, issue a separate voucher for each.
3. Complete the voucher at issue time, then update Voucher Status to Redeemed when the client collects the goods, or Expired once the expiry date passes.

## Field-by-Field Explanation

* **Voucher Number** (`voucher_number`, text, required): The voucher number printed on the voucher, if one exists. Use your existing numbering so vouchers stay unique and traceable.
* **Issue Date** (`issue_date`, date, required): The date the voucher was issued.
* **Expiry Date** (`expiry_date`, date, required): The last date the voucher can be redeemed. Set it according to your food bank's policy.
* **Client Name** (`client_name`, text, required): The full name of the person the voucher is issued to.
* **Household Size** (`household_size`, text, optional): The number of people in the household, if your allowance is based on household size.
* **Client Reference Number** (`client_id`, text, optional): Your internal client number, if your food bank assigns one. Leave blank if you do not use client IDs.
* **Voucher Type** (`voucher_type`, select_one, required): What this voucher is for — Standard, Emergency, Holiday or Special, or Referral.
* **Item Bundle or Allowance** (`item_bundle`, select_one, required): The food or goods the voucher is redeemable for. Choose the bundle that matches what this voucher covers, or Other for a custom allowance.
* **Pickup Location** (`pickup_location`, text, optional): Where the client will collect the goods, if you have more than one location.
* **Staff Name** (`staff_name`, text, optional): The staff member who issued the voucher, so questions can be directed to the right person.
* **Voucher Status** (`status`, select_one, required): Current state of the voucher — Active, Redeemed, Expired, or Void.
* **Staff Notes** (`notes`, text, optional): Notes for pickup staff, such as dietary restrictions or accessibility needs. Keep it brief and relevant to the pickup.

## Before Publishing

* **Client privacy**: This form collects personal information (client name, household size, reference number). Make sure submissions are stored where only authorized food bank staff can see them, and only keep the fields you actually use for service delivery.
* **Voucher controls**: Use unique, sequential voucher numbers and set expiry dates according to your policy. Decide who can void a voucher and make sure a voided voucher cannot be redeemed at pickup.
* **Eligibility consistency**: Make sure the Voucher Type and Item Bundle options match your intake and eligibility rules. Do not imply in the copy that any client automatically qualifies — eligibility decisions stay with your intake staff.
* **Pickup workflow**: Confirm the pickup staff can see Voucher Status and Notes at the point of redemption, so a voucher is not handed out twice.
* **Data minimization**: Only request household size or client reference numbers if your program actually uses them. The less personal data collected, the easier it is to protect.
