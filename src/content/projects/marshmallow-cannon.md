---
title: The smart RC marshmallow cannon
tagline: An RC tank with an AI-aimed marshmallow cannon and a head-tracking FPV camera, so you drive from the car's point of view. An IEEE Concordia summer project I started and led.
date: 2024-08-01
period: Summer 2024
category: club
role: Project lead
team: IEEE Concordia, 12+ members
tags: [YOLOv8, MediaPipe, Raspberry Pi, FPV, head tracking, NRF24, PCB design, 3D printing]
order: 14
image: /images/projects/marshmallow-cannon.jpg
image_alt: The RC car with its marshmallow cannon and FPV camera turret
image_pos: "50% 40%"
video: -zBQUnW2618
links:
  - { label: Video, url: "https://www.youtube.com/watch?v=-zBQUnW2618", icon: youtube }
  - { label: Code, url: "https://github.com/MathiasDesrochers/rc_car_project", icon: code }
gallery:
  - { src: /images/projects/marshmallow-cannon.jpg, alt: "The RC car, the cannon and the FPV turret", caption: "The whole car: the cannon and its magazine, and the FPV camera turret." }
  - { src: /images/projects/marshmallow-cannon-side.jpg, alt: "The RC car from the side", caption: "The main body, with the IEEE logo." }
  - { src: /images/projects/marshmallow-cannon-remote.jpg, alt: "The custom remote, opened", caption: "The remote I designed: 3D-printed, its own power and antenna." }
  - { src: /images/projects/marshmallow-cannon-buck.jpg, alt: "The custom step-down converter board", caption: "My step-down (buck) converter, made from scratch." }
---

The brief for the summer: a project that is technical, flashy and fun to play with, small enough to
finish in one summer, where everyone learns a different part of robotics. I started it at IEEE
Concordia and led a team of more than twelve.

- **A cannon that aims itself.** A vision model (MediaPipe, then YOLOv8) on a Raspberry Pi finds the
  target and steers the cannon's servos. It shoots from a magazine, 4 to 5 m.
- **First-person view with head tracking.** The driver wears FPV goggles; a gyroscope on the head
  turns the camera turret, so you look around from the car's point of view.
- **Tank steering** with a non-linear mapping, for fine control at low speed.
- **Our own radio link:** NRF24 radios with a custom packet format, between the car and a remote I
  designed and 3D-printed, with its own power and antenna.
- **Power from scratch:** a step-down (buck) converter PCB with reverse- and over-voltage protection
  and an adjustable output.

Besides leading, I worked on the vision model, the head tracking, the radio link, the remote, the
cannon, the converter and the main body, each with teammates.
