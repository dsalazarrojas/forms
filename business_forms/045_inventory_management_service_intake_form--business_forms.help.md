# Inventory Management Service Intake Form - Help Guide

## Purpose
This intake form collects the details needed to quote and schedule an inventory management engagement. It is used by businesses requesting help with counting, organizing, or tracking stock, and by the provider team triaging the request. The information lets the team estimate scope, assign the right staff, and confirm timing before committing resources.

## How To Complete This Form
1. Enter your business name, type, and the address where the inventory work will take place.
2. Provide an email and phone number for scheduling updates.
3. Describe the inventory in scope and select the current stock level.
4. Add your preferred start date, time, and service window, then include any access or system details and submit.

## Field-by-Field Explanation
* **Business Name** (`business_name`, text, required): Name of the business requesting the service.
* **Business Type** (`business_type`, select_one, required): Category such as Retail, Manufacturing, or Wholesale. Choose Other if none fits and clarify in Additional Details.
* **Service Location** (`location`, text, required): Physical site for the work. Include city and any unit or warehouse identifier.
* **Contact Email** (`email`, email, required): Primary email for confirmations and follow-up questions.
* **Contact Phone** (`phone`, text, optional): Alternate number for urgent scheduling changes.
* **Inventory Description** (`inventory_description`, text, required): What needs to be managed, for example 1,200 retail SKUs across two storerooms or raw steel and components in Zone B.
* **Current Stock Level** (`inventory_level`, select_one, required): Overall level today. Use Stockout Risk if you are close to running out of key items.
* **Preferred Service Window** (`delivery_window`, text, optional): General availability, such as weekday mornings or after closing.
* **Preferred Start Date** (`date`, date, optional): Earliest date you can accommodate the team on site or remotely.
* **Preferred Start Time** (`time`, time, optional): Preferred start time on that date.
* **Additional Details** (`note`, note, optional): Access codes, inventory system in use, or constraints like freezer storage.
* **Assign To Team Member** (`assigned_to`, select_one, optional): Internal routing field. Requesters may leave it as Unassigned.
* **Submitted By** (`created_by`, text, optional): Your name so the team knows who sent the request.

## Before Publishing
Inventory counts often involve sensitive operational data and physical-site access, so limit who can view submissions and how long they are retained. Do not present this intake as a guaranteed service level or quote; pricing, timing, and availability are confirmed after review. Replace the generic Assign To options with your actual team or role names before going live, and verify that any service-window promises match your real capacity. If you handle regulated goods such as food, pharmaceuticals, or hazardous materials, add your specific handling requirements outside the form.

## Tips
* The more precise the inventory description, the faster the estimate. Include approximate SKU counts, locations, and systems in use.
* If you are unsure about current stock level, choose the closest option and explain in Additional Details.
* Double-check the service location and email before submitting to avoid delays in scheduling.
