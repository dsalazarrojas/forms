# Question Import Form - Help Guide

## Purpose
This form lets content authors and administrators import a question bank into the survey platform in one step. It is used when someone has questions prepared in a CSV or Excel file and wants to add them as a reusable, tagged collection. It collects the question file, a bank name, type, categories, tags, author details, and the initial publish status.

## How To Complete This Form
1. Prepare your questions in a CSV or XLSX file, then paste a link or file path into the Question File field.
2. Give the bank a clear name and choose its type: Assessments, Training, or Surveys.
3. Add a description, categories, and tags so the bank is easy to find and reuse later.
4. Enter your name and the email where the import confirmation should be sent.
5. Choose a status. Use Draft unless you are sure the questions are ready to be seen by everyone.
6. Add any import notes about your file's layout, then submit.

## Field-by-Field Explanation

* **Question File** (`import_file`, text, required): Link or file path to your CSV or XLSX question file.
* **Question Bank Name** (`question_bank_name`, text, required): The name of the bank, e.g. Customer Service Onboarding.
* **Question Bank Type** (`question_bank_type`, select_one, required): Assessments, Training, or Surveys.
* **Question Bank Description** (`question_bank_description`, text, optional): What the bank covers and who it is for.
* **Categories** (`categories`, text, optional): Comma-separated categories for the bank.
* **Tags** (`tags`, text, optional): Comma-separated tags to make the bank searchable.
* **Author Name** (`author_name`, text, optional): Your name for attribution.
* **Author Email** (`author_email`, email, required): Where the import confirmation is sent.
* **Question Bank Status** (`question_bank_status`, select_one, required): Draft, Private, or Published.
* **Import Notes** (`import_notes`, text, optional): Notes about the file's column layout or encoding.

## Tips

* Check that your file's column headers match the template the platform expects before submitting, since mismatched columns can drop or scramble questions.
* Review a small sample of questions after import rather than publishing immediately.
* Use Draft or Private while you validate the import, and switch to Published only when you have confirmed the questions load correctly.

## Before publishing

* Confirm which file formats and column layouts the import actually supports, and state them in the Question File field so users do not upload files that cannot be read.
* Publish the acceptable file size and any limits on the number of questions per import so large files do not fail partway through.
* Remind importers that they are responsible for the content and licensing of the questions they upload, since the platform is only a tool for storing them.
* Decide what happens to a partially successful import, and make clear in the confirmation email whether the whole bank or only part of it was added.
