# Online Store Design Approval Form - Help Guide

## Purpose

Stakeholders of an online store project use this form to approve or reject a store design as part of the sign-off process. Clients, product managers, and designers submit their role, contact details, and an approval decision, along with any requested changes. The form ties each decision to a specific store design so the team knows exactly what was approved, when, and by whom.

## How To Complete This Form

1. Enter the name of the store being reviewed, and optionally the URL where the design can be viewed.
2. If relevant, list the product image and design file links that are part of this review.
3. Select your role, then enter your name and email so the team can confirm who approved.
4. Choose your approval decision: Approved, Approved with Changes, or Rejected.
5. Describe any changes you want in the comments field, add the approval date if you want to record it, and submit.

## Field-by-Field Explanation

### 1. Design Information
*   **Store Name** (`store_name`, text, required): The name of the online store whose design is being reviewed.
*   **Product or Store URL** (`product_url`, text, optional): The URL where the design under review can be viewed.
*   **Product Images** (`product_images`, text, optional): Links to the product images that are part of the design.
*   **Design Files** (`design_files`, text, optional): Links to the design files or mockups included in the review.

### 2. Reviewer Details
*   **Your Role** (`reviewer_role`, select_one, required): Client, Product Manager, Designer, or Other.
*   **Reviewer Name** (`reviewer_name`, text, required): Your name.
*   **Reviewer Email** (`reviewer_email`, email, required): Your email, used to confirm receipt of your decision.

### 3. Decision
*   **Approval Decision** (`approval_decision`, select_one, required): Approved, Approved with Changes, or Rejected.
*   **Comments or Requested Changes** (`comments`, text, optional): Details of changes you want, or context for your decision.
*   **Approval Date** (`approval_date`, date, optional): The date the decision was made.

## Before Publishing

Confirm that the approval decision options (Approved, Approved with Changes, Rejected) match your actual sign-off workflow, and add or remove options if your process uses different statuses. Decide who may submit approvals: if only certain roles should sign off, make Your Role a required field (it is required here) and restrict access accordingly. Requiring the reviewer's name and email lets you trace each decision, but consider whether you need both or only one for your records. If changes are required, make sure the Comments field is reviewed and acted on by the design team, and decide whether the approval date should be filled in automatically rather than by the reviewer.
