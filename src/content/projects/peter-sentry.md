---
title: PETER, the sentry robot
tagline: A two-wheeled sentry robot built in 24 hours, with an autonomous mode that predicts the scene one second ahead.
date: 2026-01-25
period: Jan 2026
category: hackathon
role: Team lead # his word, 2026-12-19: "i was also team lead there"
award: "ConUHacks 2026, **Best Hardware (1st)**"
tags: [hackathon, ESP32-S3, computer vision, ResNet, imitation learning, op-amp, 3D printing]
order: 15
image: /images/projects/peter-sentry.jpg
image_alt: PETER, the green 3D-printed sentry robot, in its maze
video: vGJyEjWGcro
video_tall: true
links:
  - { label: Devpost, url: "https://devpost.com/software/peter-the-protecto-bot", icon: globe }
  - { label: Code, url: "https://github.com/MathiasDesrochers/ConUHacks_2026_IEEE", icon: code }
  - { label: Video, url: "https://www.youtube.com/shorts/vGJyEjWGcro", icon: youtube }
gallery:
  - { src: /images/projects/peter-maze.jpg, alt: "PETER in the maze we built to train it", caption: "In the maze we built to collect its training data." }
  - { src: /images/projects/peter-sentry-view.jpg, alt: "The sentry mode's camera view on a laptop", caption: "Sentry mode, seen from PETER's camera." }
  - { src: /images/projects/peter-speaker.jpg, alt: "The speaker system packed in the robot's head", caption: "The speaker system, packed tight." }
  - { src: /images/projects/peter-prototype.jpg, alt: "The first prototype of PETER", caption: "The first prototype." }
  - { src: /images/projects/peter-poster.jpg, alt: "The hand-drawn PETER poster", caption: "Our poster board." }
---

Built in 24 hours at ConUHacks 2026, from the chassis to the AI. It took **Best Hardware, 1st place**.

**Three modes**

- **Teleoperation:** driven from our Python app, with live video over the local network. Every
  command and camera frame is recorded, which gave us the training data.
- **Gesture control:** it finds your index finger in the camera and follows it.
- **Sentry:** it navigates on its own. Wi-Fi video arrives late, so a ResNet, fine-tuned on the data
  we collected in our maze, predicts the scene about one second ahead.

**How it's built**

- **Body:** chassis designed from scratch in Fusion 360 and 3D-printed.
- **Brain:** an ESP32-S3 Sense for the camera and control; Python, PyTorch and CUDA for the app and the model.
- **Voice:** no audio module on hand, so we designed and soldered our own op-amp amplifier from a
  chip we found. The first version's noise made PETER sound like an idling diesel engine. We kept it.
