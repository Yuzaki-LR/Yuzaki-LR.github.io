---
title: Text-Guided Precise 3D Localization Model for Multiple Lesion Types in Chest CT
status: Under review
authors:
  - Yunxi Wu
  - Le Zhang
authorship: First-author manuscript
venue: IEEE Transactions on Medical Imaging
summary: >-
  I developed TIGER to locate multiple 3D regions in chest CT from a free-text finding. The predicted boxes can guide a segmentation model or filter its existing predictions.
order: 2
---
<!-- editor:section id="ctresearch1" kind="standard" hidden="false" -->
## Text-guided localisation
<!-- editor:block id="ctresearch2" type="paragraph" hidden="false" -->
I trained a model to predict 3D bounding boxes from CT features and text descriptions, then used those regions to guide segmentation with nnU-Net and VoxTell.
