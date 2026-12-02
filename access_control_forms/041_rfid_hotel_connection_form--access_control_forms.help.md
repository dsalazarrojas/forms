# RFID Key Card Connection Form - Help Guide

## Purpose
This form is used by front-desk staff to link an encoded RFID key card to a guest's stay. It records who the card was issued to, which room it opens, and the valid stay dates so access can be activated and later deactivated correctly. The person completing the form is a staff member, not the guest.

## How To Complete This Form
1. Enter the guest name and room number from the reservation.
2. Scan or type the RFID card number and confirm the card encodes correctly at the door lock.
3. Enter the check-in and expected check-out dates that the card should be active.
4. Record how many cards were issued and the staff member who encoded them.
5. Add guest contact details only if the guest has provided them for this stay.

## Field-by-Field Explanation
* **Guest Name** (text, required): Name on the reservation; use the primary guest.
* **Room Number** (text, required): The room the card is programmed to open.
* **RFID Card Number** (text, required): The identifier printed or encoded on the physical card.
* **Check-In Date** (date, required): First night the card should grant access.
* **Check-Out Date** (date, required): Expected departure date when access should expire.
* **Number of Key Cards Issued** (number, optional): Total cards encoded for this room and stay.
* **Guest Contact Phone** (text, optional): Phone provided voluntarily for stay-related contact.
* **Guest Contact Email** (email, optional): Email provided voluntarily for confirmations.
* **Issued By** (text, optional): Staff identifier for the issuing employee.

## Before Publishing
Connect this form to your actual property-management and door-lock workflow: cards should be encoded and tested at the lock before the guest leaves the desk, and access must be revoked automatically at check-out or on early departure. Treat card numbers as room-access credentials — restrict who can view completed forms, do not expose card numbers in URLs or guest-facing confirmations, and follow your data-retention policy for guest contact details. Match your check-in/check-out times to your house rules so the card's active window aligns with what you tell the guest.
