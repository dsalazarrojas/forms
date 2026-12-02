# Mobile App Store Submission Approval Form - Help Guide

## Purpose

This form is used to request and record approval for a mobile app build before it is released to the Apple App Store or Google Play Store. It is completed by the developer or product manager submitting the build and then reviewed by the designated approver. The form collects the app identity, version and build numbers, target store, category and age rating, review status, and the approval decision so release tracking stays consistent.

## How To Complete This Form

1. Enter the app name, version string, and build number exactly as they appear in your build system.
2. Select the target store(s), upload date, and current review status. Fill in the Apple App ID or Google package name for the store(s) you selected.
3. Add the submitter's contact information and any reviewer notes about what changed in this version.
4. The approver completes the Decision section — select the approval decision, date, and name. If the build was rejected, include the store reviewer's feedback in the Rejection Reason field.

## Field-by-Field Explanation

* **App Name** (`app_name`, text, required): The public display name of the app as it will appear in the store.
* **App Version** (`app_version`, text, required): Version string, e.g., 2.4.1. Use text so values like "2.4.1" are not truncated.
* **Build Number** (`app_build_number`, text, required): Internal build number for this submission.
* **Target Store** (`app_platform`, select_multiple, required): Where this build is being submitted — Apple App Store, Google Play Store, or both.
* **Upload Date** (`app_upload_date`, date, required): When the build was uploaded for store review.
* **Apple App ID** (`apple_app_id`, text, optional): Numeric Apple identifier; leave blank for Google Play only submissions.
* **Google Play Package Name** (`google_package_name`, text, optional): Application ID such as com.example.myapp.
* **App Category** (`app_category`, select_one, required): Primary store category.
* **Age Rating** (`app_rating`, select_one, optional): Store-assigned age rating.
* **Review Status** (`app_status`, select_one, required): Current status — Not Submitted, Waiting for Review, In Review, Approved, or Rejected.
* **Rejection Reason** (`app_rejection_reason`, text, optional): Store reviewer feedback or guideline reference when rejected.
* **Submitter Name** (`submitter_name`, text, required): Person requesting approval.
* **Submitter Email** (`submitter_email`, email, required): Contact for status updates.
* **Development Team** (`developer_team`, text, optional): Team or vendor that produced the build.
* **Review Notes** (`review_notes`, note, optional): Context for the approver, such as changelog highlights.
* **Approval Decision** (`approval_decision`, select_one, optional): Approver's decision — Approved for Release, Approved with Conditions, Rejected, or Needs More Information.
* **Decision Date** (`approval_date`, date, optional): When the decision was recorded.
* **Approver Name** (`approver_name`, text, optional): Person who made the decision.

## Tips

* Use the same version string and build number that your CI system generated — mismatches cause confusion when correlating rejections to builds.
* Attach or link the store review feedback separately if it is longer than the Rejection Reason field allows.
* For resubmissions after a rejection, create a new entry with the incremented build number rather than overwriting the previous record.

## Before Publishing

This form is an internal intake and approval tracker — it does not submit anything to Apple or Google and does not guarantee store approval. Store review criteria change frequently; always verify requirements directly in App Store Connect and Google Play Console. Keep approver decisions and reviewer feedback access-controlled, since they may contain pre-release information. Do not collect Apple or Google account passwords in this form. If you store submitter emails, handle them under your organization's privacy and retention policy.
