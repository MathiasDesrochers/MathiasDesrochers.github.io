---
title: Walking Leap
tagline: A robot hand that walks on its fingertips. PPO walkers, world models, and a lot of falling over.
date: 2026-12-03
period: Nov – Dec 2026
category: course
role: Real hand, world models, deployment
team: with Brik Meza · COMP 765, McGill
tags: [reinforcement learning, PPO, world models, sim-to-real, LEAP Hand, MuJoCo]
status: ongoing
featured: true
facts:
  - "PPO walkers trained in simulation, run on the real hand"
  - "World models (RWM, RWM-U): can a policy learn inside one?"
  - "With Brik Meza · COMP 765 at McGill"
order: 10
url: https://walking-leap.github.io
image: /images/projects/walking-leap.jpg
image_alt: The LEAP hand model used for Walking Leap
wip: true
---

<!-- No page on the site: the card opens `url`. Kept for reference. -->

What if a robot hand didn't hold things, but *was* the robot? In **Walking Leap** a LEAP hand
flips over and walks on its fingertips, a small homage to the walking-hand work from ETH Zurich.

- **PPO walkers** trained in simulation and run on the real hand, with a joystick to steer them.
- **World models** (RWM and RWM-U): we tested whether a policy trained inside a learned model of
  the hand could walk for real, and wrote down honestly where it fails.
- Brik Meza led the training and the SuperMimic side; I focused on the real hand, the world models
  and getting policies onto the hardware.

A course project for COMP 765 (Intelligent Robotics) at McGill.
