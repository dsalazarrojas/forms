# Product Tracking System Application - Help Guide

## Purpose
This form lets employees and business partners apply for access to the product tracking system so they can monitor products as they move through receiving, inventory, and shipping. It is filled out by anyone who needs a tracking account, such as an operations manager or warehouse lead. It collects the applicant's contact and company information, the product line they will track, the features they need, and their reason for requesting access.

## How To Complete This Form

1. Enter your name, company, and the work email you want to use for your account.
2. Add your job title, department, and phone number if you have them.
3. Describe the product or products you will track and how many you expect to monitor.
4. Select the tracking features you need, such as serial numbers or batch numbers.
5. Explain your reason for requesting access and when you need it to begin.
6. Review your details and submit the application.

## Field-by-Field Explanation

- **Applicant Name** (`applicant_name`, text, required): Enter your full name.
- **Company Name** (`company_name`, text, required): Enter the company or organization you represent.
- **Work Email** (`work_email`, email, required): Enter the work email you want to use for your tracking account.
- **Phone** (`phone`, text, optional): Enter a phone number in case we need to reach you.
- **Job Title** (`job_title`, text, optional): Enter your role, e.g. Operations Manager or Warehouse Lead.
- **Department** (`department`, text, optional): Enter the department requesting access.
- **Product to Track** (`product_name`, text, optional): Enter the product or product line you will track.
- **Number of Products to Track** (`expected_product_count`, number, optional): Estimate how many products you need to track.
- **Tracking Requirements** (`tracking_requirements`, select_multiple, optional): Select all tracking features you need, e.g. serial numbers or batch numbers.
- **Reason for Access** (`access_reason`, text, required): Describe how you will use the product tracking system.
- **Requested Start Date** (`requested_start_date`, date, optional): Enter when you need access to begin.
- **Additional Comments** (`additional_comments`, text, optional): Add anything else you want the access administrator to know.

## Before publishing

Submitting this form is a request for access, not a grant — make clear that an administrator reviews and approves applications, and that access is not guaranteed or immediate. The form collects business contact details, so keep responses confidential and only grant access after verifying the applicant. If the tracking system holds sensitive information such as pricing or customer data, remind applicants that their use of the system is governed by your company's access and data policies.
