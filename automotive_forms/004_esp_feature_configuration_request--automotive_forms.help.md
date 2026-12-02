# ESP Stability Control Feature Configuration Request

## Purpose
This form captures a structured request to enable, disable, or recalibrate an Electronic Stability Program (ESP) or related stability control feature on a specific vehicle. It is used by engineers, technicians, or fleet managers requesting the change and by the calibration or safety team that reviews and approves it. Each submission covers one vehicle and one configuration change for clear traceability.

## How to Complete This Form
Summarize the change in the first field, then provide your contact information and the exact vehicle make, model, and year. Describe the current behavior and desired configuration in detail, choose the request type and affected subsystems, and add your preferred implementation date and any related ticket references. Leave the review status and remarks for the reviewing team.

## Field-by-Field Explanation

* **Request Summary — What Are You Asking to Configure?** (`stability_control_feature_configuration`, text, required): One-sentence summary of the ESP change.
* **Requestor Name and Contact** (`requestor_info`, text, required): Your name, team, and contact details.
* **Vehicle Make** (`vehicle_make`, text, required): Make of the vehicle (e.g., Toyota, Ford).
* **Vehicle Model** (`vehicle_model`, text, required): Model name.
* **Vehicle Model Year** (`vehicle_year`, number, required): Four-digit year.
* **Detailed Description of the Requested Change** (`description`, text, required): Current behavior, desired state, and justification.
* **Request Type** (`feature_request_type`, select one, required): Enable, Disable, Adjust Threshold, or Fix/Bug Correction.
* **ESP Subsystem(s) Affected** (`feature_configuration_type`, select multiple, optional): ABS Integration, Traction Control, Yaw and Roll Stability, Sensor Calibration, Warning Indicator Logic.
* **Requested Implementation Date** (`feature_configuration_date`, date, optional): Target date for the change.
* **Preferred Test or Deployment Time (Optional)** (`feature_configuration_time`, time, optional): Time window for testing.
* **Follow-Up Contact or Ticket Reference** (`follow_up`, text, optional): Related ticket or notification contact.
* **Review Status (Staff Use)** (`review_status`, select one, optional): Submitted — Awaiting Review through Closed; set by reviewers.
* **Reviewer Remarks (Staff Use)** (`reviewer_remark`, text, optional): Decision notes from reviewers.

## Before Publishing

Map vehicle fields and subsystem options to your actual ESP platform and trim levels, and link to your safety validation workflow — a form field change alone must not alter vehicle firmware without formal testing. Clarify that requests affecting stability, braking, or driver assistance require engineering sign-off and road testing under controlled conditions before deployment. Add your handling for sensitive calibration data, restrict reviewer fields to authorized staff, and ensure retention follows your automotive quality and safety standards.
