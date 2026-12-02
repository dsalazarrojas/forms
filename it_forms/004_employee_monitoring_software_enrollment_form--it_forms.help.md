# Employee Monitoring Software Enrollment Form - Help Guide

## Purpose
This form records an employee's enrollment in the company's monitoring software, capturing what will be monitored, on which devices, and at what frequency and duration. IT staff and managers use it to set up monitoring only after the employee has consented and the manager has approved the request. It collects the employee's details, the monitoring scope and devices, the desired installation date, consent confirmation, and the manager's approval decision.

## How To Complete This Form
To complete this form, follow these steps:

1.  Enter your full name, work email, and department in the first fields.
2.  Select the monitoring scope and the devices the software will be installed on.
3.  Enter the desired installation date and select the monitoring frequency and daily duration.
4.  Read the employee monitoring policy, then select "Yes" under "Employee Consent" only if you agree to be monitored under its terms.
5.  Add any notes, then have your manager review the request, record their approval decision, and enter their name.

## Field-by-Field Explanation

* **Employee Name** (`employee_name`, text, required): Your full name as it appears in the HR system.
* **Work Email** (`email`, email, required): Your work email for IT to contact you about the installation.
* **Department** (`department`, text, optional): Your department, so the request reaches the right approver.
* **Monitoring Scope** (`monitoring_scope`, select_multiple, required): Every activity the enrollment covers, such as computer activity, internet usage, email, applications, mobile device activity, or time and attendance. Select all that apply.
* **Devices Covered** (`device_type`, select_multiple, required): The devices the software will be installed on: desktop or laptop, mobile device, or both.
* **Desired Installation Date** (`installation_date`, date, required): When you would like the software installed.
* **Monitoring Frequency** (`monitoring_frequency`, select_one, required): How often monitoring data is captured, from every hour to a daily summary.
* **Monitoring Duration** (`monitoring_duration`, select_one, required): How long monitoring runs each day. Choose the option that matches the approved policy for your role.
* **Employee Consent** (`consent`, select_one, required): Select "Yes" only if you have read the monitoring policy and agree to be monitored under its terms. Do not select "Yes" on behalf of another employee.
* **Additional Notes** (`notes`, note, optional): Context about the enrollment, such as work needs or scheduling constraints.
* **Manager Approval** (`manager_approval`, select_one, required): Approved or Denied. Only the employee's manager should complete this field.
* **Approval Reason** (`manager_approval_reason`, text, optional): A short reason for the approval or denial.
* **Approving Manager** (`manager_name`, text, optional): The name of the manager who approved or denied the request.

## Before publishing
Employee monitoring is regulated in many jurisdictions and usually requires clear notice, a valid business purpose, and often the employee's consent — so have HR and legal review this form and the underlying monitoring policy before you use it. This form records enrollment; it does not by itself make the monitoring lawful, and it should never be described to employees as guaranteeing compliance with privacy or employment law. Make sure the "Employee Consent" field cannot be checked by anyone other than the employee, that the monitoring scope and duration match what your policy actually allows, and that monitoring data is handled and retained in line with your organization's data-protection rules. Before going live, confirm who approves requests in your workflow and that the approver is recorded for every enrollment.
