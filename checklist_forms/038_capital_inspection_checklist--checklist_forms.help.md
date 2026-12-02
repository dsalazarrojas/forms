# Capital Inspection Checklist - Help Guide

## Purpose
This checklist is used by facility inspectors to document the condition of capital assets and identify maintenance needs. It captures inspection details, asset identification, condition ratings, safety concerns, and recommended actions in one structured record. The completed checklist supports maintenance planning, budgeting, and replacement decisions for physical assets.

## How To Complete This Form
This form should be completed by the inspector after inspecting a capital asset. Please follow the steps below:

1.  Record the inspection date and your details in the Inspection Information section.
2.  Identify the asset being inspected with its ID or number and a short description.
3.  Rate each condition area (functionality, safety, cleanliness, structure, and wear) based on what you observe.
4.  Note any damage or safety concerns in the text fields provided.
5.  Select all recommended actions and set a priority and timeline.
6.  Add any final comments and indicate whether photos are attached or a follow-up is needed.

## Field-by-Field Explanation
- **Inspection Date** (`inspection_date`, date, required): The date the inspection took place.
- **Inspector Name** (`inspector_name`, text, required): Your name as the inspector.
- **Inspector Role/Title** (`inspector_role`, text, optional): Your position or job title.
- **Organization or Facility** (`organization_name`, text, required): The name of the organization or facility where the asset is located.
- **Location or Site** (`location`, text, required): The specific location or site of the asset within the facility.
- **Asset ID or Number** (`asset_id`, text, required): The unique identifier or number assigned to the asset.
- **Asset Type** (`asset_type`, select_one, required): The category of asset being inspected.
  * Building/Structure
  * Equipment
  * Vehicle
  * Technology/IT
  * Infrastructure
  * Furniture
  * Other
- **Asset Description** (`asset_description`, text, required): A detailed description of the asset.
- **Acquisition/Installation Date** (`acquisition_date`, date, optional): When the asset was acquired or installed.
- **Asset Original Value** (`asset_value`, number, optional): The original purchase or installed value of the asset.
- **Warranty Status** (`warranty_status`, select_one, optional): The asset's warranty situation.
  * Under warranty
  * Warranty expired
  * No warranty
  * Unknown
- **Overall Condition** (`overall_condition`, select_one, required): Your overall rating of the asset's condition.
  * Excellent - Like new
  * Good - Well maintained
  * Fair - Minor wear
  * Poor - Significant damage
  * Critical - Unusable
- **Functionality Status** (`functionality`, select_one, required): How well the asset currently functions.
  * Fully operational
  * Operational with limitations
  * Partially operational
  * Non-operational
- **Any Safety Concerns?** (`safety_concerns`, select_one, required): Whether you observed any safety issues.
  * No concerns
  * Minor concerns
  * Moderate concerns
  * Critical safety issues
- **Safety Concerns Details** (`safety_details`, text, optional): Describe any safety concerns you identified.
- **Cleanliness Level** (`cleanliness`, select_one, required): How clean the asset is.
  * Excellent - Very clean
  * Good - Clean
  * Fair - Some dirt
  * Poor - Dirty
- **Cosmetic Damage** (`cosmetic_damage`, select_one, required): The level of cosmetic damage present.
  * None
  * Minor damage
  * Moderate damage
  * Significant damage
- **Damage Description** (`damage_description`, text, optional): Describe any visible damage on the asset.
- **Structural Integrity** (`structural_integrity`, select_one, required): Your rating of the asset's structural condition.
  * Sound - No issues
  * Good - Minor issues
  * Fair - Some concerns
  * Poor - Significant issues
- **Wear and Tear Assessment** (`wear_and_tear`, select_one, required): The level of wear and tear observed.
  * Minimal - Light wear
  * Moderate - Normal wear
  * Significant - Heavy use
  * Severe - Excessive wear
- **Is Maintenance Needed?** (`maintenance_needed`, select_one, required): The type of maintenance required.
  * No maintenance needed
  * Routine maintenance needed
  * Significant maintenance needed
  * Immediate repairs required
  * Replacement recommended
- **Maintenance Details** (`maintenance_details`, text, optional): Describe the maintenance or repairs needed.
- **Estimated Repair/Maintenance Cost** (`estimated_repair_cost`, number, optional): The estimated cost of repairs or maintenance.
- **Recommended Actions** (`recommended_actions`, select_multiple, required): Select all actions recommended for this asset.
  * Continue in service
  * Monitor condition
  * Schedule maintenance
  * Urgent repairs needed
  * Replacement planned
  * Disposal/Salvage
- **Priority Level for Action** (`priority_level`, select_one, required): How urgent the recommended actions are.
  * Routine
  * Medium
  * High
  * Critical
  * No action needed
- **Timeline for Recommended Action** (`timeline_for_action`, select_one, optional): When the action should be completed.
  * Immediate
  * Within 1 month
  * Within 3 months
  * Within 6 months
  * Within 1 year
  * No urgent timeline
- **Inspector Comments** (`inspector_comments`, text, optional): Any additional observations from the inspection.
- **Photos Attached?** (`photos_attached`, select_one, optional): Whether photos were attached to this inspection record.
  * Yes
  * No
- **Follow-up Inspection Required?** (`followup_required`, select_one, optional): Whether a follow-up inspection is needed.
  * Yes
  * No
  * To be determined

## Tips
- Use this checklist for capital assets only — routine or low-value items may have a simpler inspection process.
- Complete every rating field, even if the answer is "No concerns" or "No maintenance needed", so the record is complete.
- If you are unsure about any field, refer to your facility's inspection guidelines or contact facility management.
- Attach photos of any damage or safety concerns when possible to support your recommendations.

## Before Publishing
This checklist is used for safety-related inspections, so it must not imply that an inspection clears an asset as fully safe or compliant — a completed checklist is a record of observations, not a certification. Before publishing it, confirm with your facility or safety team which fields they need to be required (for example, safety details whenever a safety concern is reported), and decide whether the note sections should display the raw "-- Section --" markers or clean section titles. Since asset values and repair costs are collected, check whether cost data should be visible to all inspectors or restricted to management, and ensure inspection records are stored per your asset-management and document-retention policies.
