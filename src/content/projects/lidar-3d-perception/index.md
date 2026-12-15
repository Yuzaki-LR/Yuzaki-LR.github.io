---
kind: team
category: "Team research project · Chengdu, China · Jul–Sep 2025"
title: "LiDAR-Based 3D Perception for Embodied AI Systems"
shortTitle: "LiDAR-Based 3D Perception"
summary: "I developed a pipeline for collecting and preprocessing 3D point clouds and connected the perception modules to a robotic platform. In accordance with the policies of the University of Electronic Science and Technology of China (UESTC), the project data, experimental details and research results are not publicly disclosed."
role: "Undergraduate Research Assistant, UESTC"
methods:
  - Python
  - Open3D
  - MATLAB
  - ROS
featured: true
order: 4
thumbnail: ./images/lidar-cover-clean.png
---
<!-- editor:section id="lidar-contribution" kind="contribution" hidden="false" -->
## My Role and Contribution
<!-- editor:block id="lidar-coordination" type="paragraph" hidden="false" -->
I coordinated a small undergraduate research team, organising LiDAR data acquisition, point cloud preprocessing, parameter tuning and validation. I defined the milestones and deliverables for each stage.
<!-- editor:section id="lidar-acquisition" kind="standard" hidden="false" -->
## Data acquisition and point cloud preprocessing
<!-- editor:block id="lidar-interfaces" type="paragraph" hidden="false" -->
I developed communication interfaces in Python for LiDAR and photoelectric sensors. The acquisition software continuously collected raw 3D point clouds and stored them in PCD files for preprocessing.
<!-- editor:block id="lidar-processing" type="paragraph" hidden="false" -->
I designed the preprocessing pipeline in Open3D and MATLAB. I used voxel grid filtering to reduce the number of points per frame while retaining the geometry of objects in the scene.
<!-- editor:block id="lidar-tradeoffs" type="paragraph" hidden="false" -->
A coarser grid reduces the number of points to process but can obscure fine features. I compared settings by examining point retention, geometric fidelity and preprocessing time per frame.
<!-- editor:section id="lidar-integration" kind="standard" hidden="false" -->
## Robot integration and 3D object annotation
<!-- editor:block id="lidar-ros" type="paragraph" hidden="false" -->
I implemented communication between the perception modules and the robotic platform using the Robot Operating System (ROS). I also helped annotate 3D objects in the point clouds for use in downstream perception models.
