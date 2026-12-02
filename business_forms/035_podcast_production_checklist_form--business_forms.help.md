# Podcast Production Checklist Form - Help Guide

## Purpose
This form lets a podcast production team track each episode from recording through publishing. The producer or editor fills it out once per episode to confirm every production step is done and to record the release details. It collects the episode's identifying information, a completed checklist of production tasks, and the scheduled release metadata.

## How To Complete This Form
1. Enter the episode number, title, recording date, and who hosted.
2. Work through the production checklist and answer each item honestly, leaving no step unchecked before moving on.
3. Enter the release date, time, and final audio format.
4. Add the directory category, promotion channels, and any publishing notes.
5. Submit only once the producer has given final sign-off.

## Field-by-Field Explanation

### Episode Details
* **Episode Number** (`episode_number`, number, required): Enter the number of this episode in the series.
* **Episode Title** (`episode_title`, text, required): Enter the working title of the episode.
* **Recording Date** (`recording_date`, date, required): Select the date the episode was recorded.
* **Host Name** (`host_name`, text, required): Enter the name of the host or co-host for this episode.
* **Guest Names** (`guest_names`, text, optional): If a guest appeared, list their name or names.

### Production Checklist
* **Recording Completed** (`recording_completed`, select_one, required): Was the raw recording captured successfully with no missing segments?
* **Editing Completed** (`editing_completed`, select_one, required): Has the episode been edited, including cuts, pacing, and cleanup?
* **Mixing and Mastering Completed** (`mixing_mastering_completed`, select_one, required): Have audio levels, background noise, and loudness been normalized?
* **Content Review Completed** (`content_review_completed`, select_one, required): Has someone listened through the final edit to check accuracy and quality?
* **Show Notes Completed** (`show_notes_completed`, select_one, required): Have show notes and any chapter markers been written for this episode?
* **Producer Sign-Off** (`producer_signoff`, select_one, required): Has the producer given final approval to publish this episode?

### Release Details
* **Release Date** (`release_date`, date, required): Select the date the episode is scheduled to go live.
* **Release Time** (`release_time`, time, optional): Enter the scheduled time the episode goes live, if one is set.
* **Audio Format** (`audio_format`, select_one, required): Select the format of the final exported audio file.
* **Podcast Category** (`podcast_category`, select_one, optional): Choose the category used in podcast directories, if applicable.
* **Social Media Channels** (`social_media_channels`, select_multiple, optional): Select the platforms where this episode will be promoted.
* **Publishing Notes** (`publishing_notes`, textarea, optional): Add anything else needed for publishing, such as scheduled promos or RSS notes.

## Before publishing
- Make sure the checklist items match your team's actual workflow. If you do not have a formal mixing and mastering step, remove or relabel that item so nobody is forced to check a box that does not apply.
- Define who is allowed to give the producer sign-off, and consider requiring the same person for every episode so the gate cannot be bypassed.
- Double-check that the release date and time match what is scheduled in your publishing tool, since the form may be reviewed separately from the calendar.
- Keep the audio format and category options in sync with what your podcast host and directories actually support.
- Decide how long you keep completed checklists; they can be useful for answering listener questions about episodes but do not need to be kept indefinitely.
