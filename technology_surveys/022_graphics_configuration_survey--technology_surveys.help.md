# Graphics Configuration Feedback Survey - Help Guide

## Purpose
Use this survey to tell the product team about your graphics experience so they can improve the configuration options in the next release. It is filled out by anyone who uses the product, and it collects which GPU and display setup you run, how hard the product works your graphics processor, and any glitches or preferences you've noticed. The team uses the answers to decide which GPUs, resolutions, and refresh rates to support and test.

## How To Complete This Form
1. Answer the hardware questions about the machine you actually run the product on.
2. If you are unsure about a spec, choose "Not sure" rather than guessing.
3. Use the free-text fields to describe concrete problems, such as crashes or screen tearing, with the steps that caused them.
4. Share your email only if you want a reply about your feedback.

## Field-by-Field Explanation
* **Your Name** (`name`, text, optional): Who submitted the feedback.
* **Email Address** (`email`, email, optional): Only used to reply to your feedback.
* **GPU Model** (`gpu_model`, select_one, required): The graphics processor in your system.
* **GPU Usage Level** (`gpu_usage_level`, select_one, required): How heavily the product uses your GPU during normal use.
* **Display Resolution** (`display_resolution`, select_one, required): Your monitor's native resolution.
* **Display Refresh Rate** (`display_refresh_rate`, select_one, required): Your monitor's refresh rate, or "Not sure".
* **Graphics Issues** (`gpu_issues`, text, optional): Specific glitches, crashes, or performance problems.
* **Display Preferences** (`display_preferences`, text, optional): Settings like scaling, HDR, or windowed mode you'd like.
* **Overall Satisfaction** (`satisfaction`, select_one, required): Your overall rating of the graphics options.
* **Additional Comments** (`comments`, text, optional): Anything else worth sharing.

## Tips
* Mention your exact GPU model and driver version in the Graphics Issues field when describing a bug; it helps reproduce the problem.
* Include the steps you took right before an issue happened, such as changing resolution or enabling HDR.
* Be specific about what you'd want to change in Display Preferences rather than using general phrases.

## Before publishing
* This survey collects self-reported feedback only; it is not a performance benchmark, so results must not be presented as measured GPU performance data.
* If you collect email addresses, say so in your privacy notice and make clear they are only used to follow up on feedback.
* Keep the GPU and display options up to date with the hardware you actually support, since respondents can only pick from the listed choices.
