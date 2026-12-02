# Library Book Check-Out Form - Help Guide

## Purpose
This form records a request to borrow a book from the library. It is used by patrons and circulation staff to link a specific title to a borrower's account, set the check-out date, and trigger due-date notices. One submission covers one title; submit a separate form for each additional book.

## How To Complete This Form
Enter your name, library card number, and email exactly as they appear in your library account. Provide the book's title, author, and call number or ISBN from the catalog so staff can pull the correct copy. Confirm the check-out date and choose a loan period if your library offers options.

## Field-by-Field Explanation
* **Patron Name** (`patron_name`, text, required): Name on library account.
* **Library Card Number** (`library_card_number`, text, required): Card number for account lookup.
* **Email Address** (`patron_email`, email, required): For receipts and reminders.
* **Phone Number** (`patron_phone`, text, optional): Backup contact for notices.
* **Book Title** (`book_title`, text, required): Exact title from catalog.
* **Book Author** (`book_author`, text, optional): Helps identify edition.
* **Call Number or ISBN** (`book_identifier`, text, optional): Catalog locator.
* **Check-Out Date** (`checkout_date`, date, required): Date of borrowing.
* **Requested Loan Period** (`due_date_preference`, select_one, optional): Standard 3 weeks, short loan, or extended if eligible.
* **Pickup or Check-Out Location** (`pickup_location`, text, optional): Branch or desk.

## Before publishing
This form is a circulation request — confirm due dates, renewal rules, hold limits, and overdue policies at your branch before publishing, as they vary by library system. Do not use this form to collect fines or payments; handle those through your library's official payment system. Protect patron data and retain check-out records only as long as your privacy policy requires. Test that email receipts are working so borrowers actually receive due-date notices.

## Tips
* Copy the title and call number directly from the catalog to avoid the wrong edition being pulled.
* If the book is on hold or reference-only, staff will notify you — submission does not guarantee availability.
