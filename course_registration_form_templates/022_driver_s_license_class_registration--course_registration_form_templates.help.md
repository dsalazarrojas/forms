# Driver's License Class Registration - Help Guide

## Purpose
Students use this form to register for a driver's education course at the driving school. It records who is enrolling, which course package fits their goal, when they can start, and how they plan to pay - everything the school needs to confirm a seat and match the student with an instructor. The school follows up by email with a schedule and a secure payment link; no payment happens through this form itself.

## How To Complete This Form

1. Enter the student's full legal name, date of birth, email, and mobile number.
2. Choose your course package and whether you already hold a learner's permit.
3. Pick your preferred class schedule and the week you would like to start (plus a backup week).
4. Add an emergency contact and list any documents you will bring to the first class.
5. Choose a payment option - you will receive a secure payment link later - then submit.

## Field-by-Field Explanation

* **Student Full Name** (`text`, required): Legal name for enrollment records and the completion certificate.
* **Preferred Class Schedule** (`select_one`, required): Evenings, afternoons, weekends, or flexible.
* **How Would You Like to Pay?** (`select_one`, required): Payment preference only - a secure payment link comes later.
* **Student Email Address** (`email`, required): For confirmation, scheduling, and the payment link.
* **Emergency Contact** (`text`, required): Name, relationship, and phone number.
* **Learner's Permit Number (If Issued)** (`text`, optional): Blank if not yet issued.
* **Documents You Will Bring** (`text`, optional): Permit, photo ID, guardian consent form, and so on.
* **Student Phone Number** (`text`, required): A reachable mobile number for lesson days.
* **Coupon or Referral Code** (`text`, optional): Applied to your invoice before payment.
* **Billing Name and Address (If Different)** (`text`, optional): For parents or employers paying on the student's behalf.
* **Notes or Questions for Your Instructor** (`text`, optional): Experience level, nerves, accessibility needs.
* **Course Package** (`select_one`, required): Teen full course, adult beginner, refresher, behind-the-wheel only, or theory only.
* **Do You Already Hold a Learner's Permit?** (`select_one`, optional): Yes, No, or Applying now.
* **Student Date of Birth** (`date`, required): Confirms age eligibility for the package.
* **Preferred Start Week** (`date`, required): The Monday of your ideal first week.
* **Backup Start Week** (`date`, optional): Second choice if your first pick is full.

## Before Publishing

- Never collect card or bank numbers through this form. Keep it as an intake step and process all payments through a secure checkout, as the payment question's hint already tells students.
- Confirm your course packages match what your state's DMV or licensing authority actually approves, and avoid wording that implies state certification unless your school holds it.
- Students under 18 need a parent or guardian's consent for enrollment and behind-the-wheel lessons - link your consent form here and mention it in the confirmation email.
- State what happens next (confirmation timeline, cancellation policy, refund rules) on the hosting page so expectations are clear before someone submits.
