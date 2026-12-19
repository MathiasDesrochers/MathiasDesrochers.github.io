---
title: The autonomous hovercraft
tagline: A fully autonomous hovercraft with PID control and one ultrasonic sensor. It won the course's design competition in 27 seconds.
date: 2024-04-01
period: Winter 2024
category: competition
award: "Engineering Design Competition (ENGR 290), **1st place**"
tags: [control, PID, Arduino, IMU, ultrasonic]
order: 17
image: /images/projects/hovercraft.jpg
image_alt: The hovercraft on the competition course
video: ZrQ8Y8ubyEk
video_tall: true
links:
  - { label: Code, url: "https://github.com/MathiasDesrochers/ENGR_290_WINTER24_Concordia", icon: code }
  - { label: Video, url: "https://www.youtube.com/shorts/ZrQ8Y8ubyEk", icon: youtube }
---

The ENGR 290 challenge at Concordia: a hovercraft that finds its own way through a course, with no
one at the controls.

- **One ultrasonic sensor** to see the walls.
- **A PID controller** keeps the fan pointed at the furthest wall.
- **An IMU with drift correction** to hold its heading.
- Arduino code; the PID is based on an MPU6050 example by Maarten Pennings.

It finished the course in **27 seconds** and took **1st place**.
