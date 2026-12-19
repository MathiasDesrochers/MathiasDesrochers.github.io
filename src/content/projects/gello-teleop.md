---
title: GELLO for the Franka
tagline: I replicated GELLO, the low-cost teleoperation arm from the paper, for a Franka Panda. Move the 3D-printed copy by hand and the real arm follows.
date: 2026-06-01
period: Jun 2026
category: side
tags: [teleoperation, GELLO, Dynamixel, 3D printing, Franka Panda, imitation learning]
order: 19
image: /images/projects/gello-teleop.jpg
image_alt: Driving the Franka arm with the 3D-printed leader arm, first test
video: SZYvduY03g4
links:
  - { label: Paper, url: "https://arxiv.org/abs/2309.13037", icon: file }
  - { label: GELLO site, url: "https://wuphilipp.github.io/gello_site/", icon: globe }
  - { label: Video, url: "https://www.youtube.com/watch?v=SZYvduY03g4", icon: youtube }
---

**GELLO** (Wu et al., [arXiv 2309.13037](https://arxiv.org/abs/2309.13037)) is an open-source way
to teleoperate a robot arm for little money: a scaled, 3D-printed copy of the arm with the same
joints, where off-the-shelf servos serve as joint encoders. You move the copy by hand and the robot
copies its joint angles. The paper gives designs for the UR5, the xArm and the Franka.

I replicated the Franka version from the paper:

- **3D-printed** leader arm, scaled to the Franka Panda's kinematics.
- **Dynamixel XL330 and XC330** servos in the joints, read as encoders.
- **Joint-to-joint control:** the real arm follows the copy, so every motion can be recorded as a
  demonstration for imitation learning.

The video is the first test.
