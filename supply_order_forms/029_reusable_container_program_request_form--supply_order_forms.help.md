# Reusable Container Program Request Form - Help Guide

## Purpose
The Reusable Container Program Request Form lets campus organizations, departments, and event teams request reusable containers from the campus reuse program instead of using single-use disposables. It is filled out by the person coordinating the event or service that needs the containers. The form collects who is requesting the containers, what type and quantity they need, and when and where they will pick them up.

## How To Complete This Form

1. Enter your organization or department name and your own contact details.
2. Choose the container type, optional size, and the number of containers you need.
3. Set the pickup date and time, and note a return location if it differs from the pickup location.
4. Describe what the containers are for and, if possible, how you plan to keep them in circulation.
5. Review your request and submit it to the program coordinator.

## Field-by-Field Explanation

* **Organization or Department** (`organization_name`, `text`, required): The group requesting containers, such as "Student Union" or "Cafe Services".
* **Submitter Name** (`submitter_name`, `text`, required): Who is submitting the request.
* **Submitter Email** (`submitter_email`, `email`, required): Where confirmation and program instructions are sent.
* **Submitter Phone** (`submitter_phone`, `text`, required): Used to reach you about pickup or returns.
* **Campus Location** (`campus_location`, `text`, required): The building or location where the containers will be picked up.
* **Container Type** (`container_type`, `select_one`, required): The type of container needed. Choose one:
	+ Reusable Food Container
	+ Reusable Beverage Cup
	+ Tote or Bin
	+ Cutlery Kit
	+ Other
* **Container Size** (`container_size`, `select_one`, optional): A size, if one applies. Choose one:
	+ Small
	+ Medium
	+ Large
* **Number of Containers** (`quantity`, `number`, required): How many containers you need. Availability depends on current stock.
* **Pickup Date** (`pickup_date`, `date`, required): When you will pick up the containers.
* **Pickup Time** (`pickup_time`, `time`, required): When you will pick up the containers.
* **Return Location** (`return_location`, `text`, optional): Where containers should be returned or collected afterward, if different from the pickup location.
* **What Is This For** (`reuse_initiative`, `text`, required): The use case, such as a special event, daily to-go service, or pilot program.
* **Reuse Plan** (`reuse_plan`, `text`, optional): How you will keep containers in circulation, such as collecting, washing, and redistributing them.
* **Additional Comments** (`comments`, `text`, optional): Anything else the program coordinator should know.

## Tips

* Submit your request at least a few days before the pickup date so the program can confirm availability.
* Double-check the pickup location and time — containers are issued at scheduled pickup windows.
* Ask about cleaning expectations for your container type before pickup so the containers stay usable for the next group.

## Before publishing

- Make clear that submitting this form is a request, not a guarantee: confirm that quantities are subject to current stock and that the coordinator will respond before the pickup date.
- Publish the program's pickup window, return, and cleaning responsibilities somewhere linked from this form so submitters know the rules up front.
- State whether this program is open to off-campus groups or only to campus-affiliated organizations, and enforce it in the organization field if needed.
- If containers must be returned by a deadline, say so here and in your confirmation message so containers stay in circulation.
