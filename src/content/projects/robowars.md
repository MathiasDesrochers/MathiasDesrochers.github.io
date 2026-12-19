---
title: Robowars, four years of sumo robots
tagline: One new sumo robot a year for Concordia's Robowars, from a 3D-printed first try in 2023 to GreenShift, a 3 kg autonomous robot on its own PCB, in 2026.
date: 2026-05-17
period: 2023 – 2026
category: competition
tags: [sumo robot, PCB design, ESP32-S3, FreeRTOS, sensor fusion, Arduino, 3D printing]
order: 13
image: /images/projects/robowars.jpg
image_alt: Three Robowars designs side by side, 2023, 2025 and 2026
links:
  - { label: 2023 video, url: "https://www.youtube.com/watch?v=Gr4dEY5dKi4", icon: youtube }
  - { label: 2026 code & PCB, url: "https://github.com/MathiasDesrochers/Robowars2026-GreenShift", icon: code }
versions:
  - year: 2023
    name: Redshift
    text: "The first one: a 3D-printed body around an Arduino, with IR sensors and an RF receiver. Its code went through five versions in a month before it worked in the ring."
    image: /images/projects/robowars-2023.jpg
    image_alt: Redshift in the Robowars ring, 2023
    links:
      - { label: Video, url: "https://www.youtube.com/watch?v=Gr4dEY5dKi4", icon: youtube }
      - { label: 3D model, url: "https://github.com/MathiasDesrochers/Robowars2k23", icon: code }
  - year: 2024
    text: "New code from scratch: QRE1113 line sensors to stay inside the ring, an IMU, and a PID loop on the motors."
  - year: 2025
    text: "The first robot on **my own PCB**: four layers, built around an ESP32, with a TM171 IMU, Cytron reflectance sensors and distance sensors, in a PETG-CF shell."
    image: /images/projects/robowars-2025-layers.jpg
    image_alt: The four copper layers of the 2025 Robowars PCB
  - year: 2026
    name: GreenShift
    text: "A 3 kg autonomous sumo on a 6S battery. An ESP32-S3 runs FreeRTOS, an ESP32-C3 sends telemetry, four edge sensors and four distance sensors find the ring and the opponent, an IMU holds the heading and Hall sensors measure each motor's current. Everything sits on one custom PCB."
    image: /images/projects/robowars-2026-pcb.jpg
    image_alt: The GreenShift main PCB, 2026
    links:
      - { label: "Code, PCB & CAD", url: "https://github.com/MathiasDesrochers/Robowars2026-GreenShift", icon: code }
wip: true
---

**Robowars** puts two robots in a ring, each trying to push the other out. I have built a new one
every year since 2023, and each version fixed what the last one taught me: better sensing, then my
own PCB, then a real-time operating system on two microcontrollers.
