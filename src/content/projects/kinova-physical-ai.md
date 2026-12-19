---
title: Physical AI at Kinova
tagline: Teleoperation, data and robot-learning policies on Kinova's arms, ending with VIMO, a bimanual torso.
date: 2026-08-01
period: May – Aug 2026
category: industry
role: R&D Engineering Intern, Physical AI
team: Kinova R&D
award: "**Final demo to the CEO**, who also presented my **Gen3 Lite** work at the company **town hall**"
award_icon: star
tags: [LeRobot, ACT, VLA, JEPA, HIL-SERL, teleoperation, Kinova Gen3, Gen3 Lite, bimanual, PCB]
featured: true
spotlight: true # a big card, with Mimic and MISC (his ask, 2026-12-18)
facts:
  - "**VIMO**, a bimanual torso: the whole LeRobot integration on Kinova's Python API, then JEPA, VLA and ACT policies deployed on it"
  - "A **controller designed and programmed from scratch** to teleoperate the Gen3 Lite, then ACT and VLA policies trained on its data"
  - "A Power-over-Ethernet **PCB** for a Gen3 end-effector"
order: 3
image: /images/projects/kinova-physical-ai.jpg
image_alt: VIMO, two Kinova Gen3 arms on a torso with a head camera, over a blue table with cubes
image_pos: "50% 30%"
image_ratio: "4 / 3"
# His account of 2026-12-18 (vault: Web Projects §Kinova). The partner of part 2 is never named.
highlight: "My final demo was for **Kinova's CEO**: VIMO's two arms picking and placing cubes in an endless loop, driven by a fine-tuned VLA. The CEO also presented my **Gen3 Lite** work, the teleop controller and its policies, at the **company town hall**."
parts:
  - title: "Gen3 Lite: a custom controller, data and policies"
    points:
      - "There was no good way to teleoperate the Gen3 Lite, so I built a controller: a **GELLO-style leader arm** I designed and programmed from scratch, on my own **Feetech STS3215** servos. The robot copies its joints one to one."
      - "Used it to record demonstrations, then trained and fine-tuned **ACT** and **VLA** policies on them in **LeRobot**, with the arm plugged in through Kinova's Python API."
    side:
      src: /videos/kinova/gen3lite-controller.mp4
      poster: /videos/kinova/gen3lite-controller.jpg
      tall: true
      caption: "My controller (red and green): the Gen3 Lite follows it joint by joint."
    clips:
      - src: /videos/kinova/gen3lite-policy-a.mp4
        poster: /videos/kinova/gen3lite-policy-a.jpg
        speed: "×1.5"
        alt: "The Gen3 Lite putting toy cucumbers in a red box on its own, close view"
      - src: /videos/kinova/gen3lite-policy-b.mp4
        poster: /videos/kinova/gen3lite-policy-b.jpg
        speed: "×1.5"
        alt: "The Gen3 Lite putting toy cucumbers in a red box on its own, wide view"
    clips_caption: "Policies trained on that data, running on their own: two runs of the same task, from two angles, sped up ×1.5. A hand puts the cucumbers back on the table."
  - title: "A PoE board for a Gen3 end-effector"
    note: Confidential
    text: "Designed a PCB with Power over Ethernet (PoE) for a Gen3 end-effector, for a project I can't share."
  - title: "VIMO, a bimanual torso"
    points:
      - "**VIMO** (Vision-Integrated Manipulation Operator): two Gen3 arms on a torso, a camera in the head and one on each wrist."
      - "Teleoperated with a **SpaceMouse** and a **Haply** haptic device."
      - "Started with **HIL-SERL** (human-in-the-loop reinforcement learning) on it, then built its whole **LeRobot** integration from A to Z on Kinova's Python API: both arms, the controls, recording episodes, training and fine-tuning."
      - "Deployed **JEPA**, **VLA** and **ACT** policies on it."
    clips:
      - src: /videos/kinova/vimo-timelapse.mp4
        poster: /videos/kinova/vimo-timelapse.jpg
        speed: "×8"
        alt: "VIMO picking and placing cubes with both arms, sped up eight times"
    clips_caption: "VIMO at work, sped up ×8: about 3½ minutes of a 6-minute video, without the moments when people walked into the shot."
gallery:
  - { src: /images/projects/kinova-vimo-early.jpg, alt: "VIMO's two arms on a frame, early August 2026", caption: "5 Aug 2026: VIMO taking shape." }
  - { src: /images/projects/kinova-vimo-jersey.jpg, alt: "VIMO wearing a Kinovien jersey number 20", caption: "10 Aug 2026: in a Kinovien jersey." }
  - { src: /images/projects/kinova-vimo-table.jpg, alt: "VIMO behind a blue Kinova table", caption: "18 Aug 2026: at the cube task's table." }
---

Four months in Kinova's R&D team, one of the first there doing end-to-end physical AI: I built the
teleoperation hardware, collected the data, then trained and deployed robot policies.
