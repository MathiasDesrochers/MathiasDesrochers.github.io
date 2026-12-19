---
title: Search and rescue robot fleet
tagline: A remote-controlled rescue robot that drops relay robots behind it so it never loses signal underground.
date: 2024-06-10
period: 2024
category: club
role: Co-leader, with Ali Eid
tags: [FPV, LTE, radio relay, RC robots, search and rescue]
order: 20
url: /sar-fleet/
url_label: 2024 page
image: /images/projects/sar-fleet.jpg
image_alt: One of the rescue robots during a test in the lab
---

<!-- No page on the site: the card opens `url`, his 2024 page, kept as it was in `public/sar-fleet/` (it was the old mathiasdesrochers.github.io). -->

When a rescue robot goes underground or behind rubble, it loses its signal. Our idea: the main
robot, driven over LTE with first-person video, **deploys smaller relay robots** at the edge of the
dead zone. They catch the LTE signal and pass it on by 2.4 GHz radio or cable, so the operator keeps
control and the robot can report where it found someone.

By June 2024 we had custom-built RC robots and field-tested our own radio packet system; the next
steps were the LTE bridge and autonomy for when the link drops.
