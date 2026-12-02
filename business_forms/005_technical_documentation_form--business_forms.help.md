# Technical Documentation Submission Form - Help Guide

## Purpose
This form is used by project teams and stakeholders to submit and log technical documentation for a project. It captures the project and document identity, version, author, current project stage, and a summary of the material so reviewers and future team members can locate and understand the documentation.

## How To Complete This Form
1. Enter the project name, document title, and version number.
2. Choose the document type and the current project status.
3. Enter the author name and a 2–3 sentence technical summary.
4. Optionally list related systems, indicate if a review is requested, and provide a link or path to the document file.
5. Review for accuracy and submit.

## Field-by-Field Explanation
* **Project Name** (`project_name`, text, required): Official project name.
* **Document Title** (`document_title`, text, required): Title of the doc being logged.
* **Document Type** (`document_type`, select_one, required): Requirements, Architecture, API, Manual, Deployment, or Other.
* **Version Number** (`version_number`, text, required): Version string like 1.0 or 2.3.1.
* **Author Name** (`author_name`, text, required): Person responsible for the content.
* **Project Status** (`project_status`, select_one, required): Planning through Archived.
* **Technical Summary** (`technical_summary`, text, required): What the document covers and why it matters.
* **Related Systems or Components** (`related_systems`, text, optional): Services or modules referenced.
* **Review Requested?** (`review_requested`, select_one, optional): Whether a reviewer should be assigned.
* **Document Link or Location** (`document_link`, text, optional): URL or repo path.

## Tips
* Use a consistent versioning scheme and keep the link up to date so reviewers can find the current file.
* Keep the summary factual and avoid pasting the entire document — link to the source instead.

## Before publishing
* Tailor the document-type list to your team — remove types you do not use and add any that are missing before sharing the form.
* Do not collect internal file paths that are not accessible to reviewers; prefer links with controlled access. Restrict who can view submissions and retain them per your documentation retention policy.
* This log does not itself certify technical accuracy or completeness — assign a reviewer when a formal sign-off is needed.

