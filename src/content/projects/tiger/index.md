---
kind: individual
category: Individual research project
title: TIGER — Text-guided Iterative Grounding for Efficient ROIs
shortTitle: TIGER · Chest CT localisation
summary: >-
  TIGER uses a free-text finding to locate lesions in a 3D chest CT scan. Across 13 pulmonary lesion categories in ReXGroundingCT, it covered 92.2% of target lesion voxels on average while retaining 5.68% of the CT volume.
role: >-
  Individual project · Model design, training and evaluation at the University of Birmingham, supervised by Dr Le Zhang
methods:
  - 3D medical imaging
  - VoxTell
  - Qwen3 4B
  - Transformer
  - nnU-Net
  - TAGS
featured: true
order: 0
---
<!-- editor:section id="tiger-section-release" kind="standard" hidden="false" -->
## Code and preprint
<!-- editor:block id="tiger-availability" type="paragraph" hidden="false" -->
**Code** · The full code will be released after peer review.
<!-- editor:block id="tiger-preprint" type="paragraph" hidden="false" -->
**arXiv preprint** · Coming soon. Planned for release before January 2027.
<!-- editor:section id="tiger-section-model" kind="standard" hidden="false" -->
## From a text description to 3D regions
<!-- editor:block id="tiger-purpose" type="paragraph" hidden="false" -->
A chest CT scan can contain several abnormalities. A radiology finding may describe only one of them, or several lesions in different locations. A segmentation model that sees only the image can outline abnormalities without knowing which ones the text refers to.
<!-- editor:block id="tiger-separation" type="paragraph" hidden="false" -->
I designed TIGER to separate text-guided localisation from voxel-level segmentation. Given a CT scan, its spatial metadata and one free-text finding, TIGER predicts several 3D boxes. The union of the selected boxes defines the region of interest (ROI). Existing segmentation models can use this region without retraining.
<!-- editor:block id="tiger-architecture" type="image" hidden="false" -->
![VoxTell encodes the CT scan and Qwen3 4B encodes the finding. The decoder refines 3D boxes using both inputs.](./images/architecture.png)
TIGER architecture. The lower panel shows one refinement layer. On the right, boxes from a selected layer are filtered by their presence scores. The retained boxes can filter existing masks, restrict segmentation to the ROI or serve as prompts.
<!-- editor:block id="tiger-queries" type="paragraph" hidden="false" -->
The frozen VoxTell image encoder supplies two scales of CT features for the P4 global tokens and the P3 grid. The frozen Qwen3 4B encoder converts a fixed instruction and the finding into text tokens. Each of the 32 learnable queries combines text, global P4 features and local P3 features sampled around its reference box. At each layer, the decoder refines the boxes and predicts a presence score for each candidate. The 32 queries set an upper limit on the number of boxes per finding.
<!-- editor:block id="tiger-objective" type="paragraph" hidden="false" -->
Training balances the coverage of target voxels against the volume occupied by the box union. The ForeignMax loss also penalises the inclusion of annotated lesions unrelated to the current description.
<!-- editor:section id="tiger-section-motivation" kind="standard" hidden="false" -->
## Local segmentation baselines
<!-- editor:block id="tiger-baseline" type="paragraph" hidden="false" -->
I evaluated public segmentation models locally on 200 ReXGroundingCT validation scans. HoloCT 8B and VoxTell achieved Dice scores of 24.97% and 23.91%. Regions derived from their predicted masks covered 36.88% and 44.38% of the target voxels, respectively. Lung masks covered more of the target but also included unrelated lesions.
<!-- editor:section id="tiger-section-oracle" kind="standard" hidden="false" -->
## Cropping with ground-truth boxes
<!-- editor:block id="tiger-oracle-experiment" type="paragraph" hidden="false" -->
To isolate the effect of cropping, I used boxes derived from the ground-truth masks, not boxes predicted by TIGER. The reference regions covered 100% of the target voxels. For nnU-Net, mean Dice was 34.38% with the tight ROI and 23.20% when the ROI retained 5% of the CT volume.
<!-- editor:block id="tiger-ground-truth-cropping" type="image" hidden="false" -->
![Predictions from VoxTell, nnU-Net, MEDPSeg and ULS before and after cropping with ground-truth boxes.](./images/ground-truth-cropping.png)
From top to bottom: VoxTell, nnU-Net, MEDPSeg and ULS. Pink marks ground truth, purple true positives, orange background false positives and cyan false positives on other annotated lesions. The plots compare the tight ROI with regions retaining 1%, 3% and 5% of the CT volume.
<!-- editor:section id="tiger-section-localisation" kind="standard" hidden="false" -->
## Lesion coverage and CT volume
<!-- editor:block id="tiger-coverage" type="paragraph" hidden="false" -->
On the ReXGroundingCT validation set, I evaluated TIGER across 13 pulmonary lesion categories. At layer 16, the predicted regions covered **92.2% of target lesion voxels per finding on average** and retained **5.68% of the CT volume** on average. In panel (c), Macro gives each finding equal weight. Pooled coverage (82.06%) counts target voxels across all findings together.
<!-- editor:block id="tiger-layer-refinement" type="image" hidden="false" -->
![Coverage, volume retention and box statistics across 16 decoder layers, with CT examples at layers 1, 8 and 16.](./images/layer-refinement.png)
(a) Mean coverage per finding (blue, left axis) and CT volume retained (pink, right axis). (b) Coverage versus CT volume retained, with curves coloured by layer. (c) Coverage, volume retention and box statistics for all 16 layers. (d) Blue boxes and outlines show the predicted ROIs at layers 1, 8 and 16. Pink marks the ground truth.
<!-- editor:block id="tiger-case-comparison" type="paragraph" hidden="false" -->
In the linear opacities example, layers 8 and 16 both covered the entire target, while CT retention fell from 1.89% to 0.71%. In the emphysema example, the same two layers retained 5.61% and 3.33% of the scan, but coverage also fell slightly, from 93.27% to 92.45%.
<!-- editor:block id="tiger-multiple" type="paragraph" hidden="false" -->
In a separate comparison on **110 scans with multiple lesions**, TIGER retained 5.421% of the volume and covered 89.18% of target voxels. The other-lesion inclusion rate was 38.11%, compared with 86.62% for TotalSegmentator and 87.87% for LungMask R231.
<!-- editor:section id="tiger-section-text" kind="standard" hidden="false" -->
## How the wording affects localisation
<!-- editor:block id="tiger-wording" type="paragraph" hidden="false" -->
I varied the text while matching mean CT retention. Across 291 findings, coverage was 85.79% with the original descriptions and 81.48% with meaning-preserving paraphrases. It fell to 46.94% with lesion names alone and 32.49% without text.
<!-- editor:block id="tiger-laterality" type="paragraph" hidden="false" -->
For 89 findings that specified a side, switching left and right reduced coverage of the original target from 89.11% to 0.51%. For 95 findings that specified a lobe, substituting another lobe on the same side reduced it from 91.48% to 20.17%.
<!-- editor:section id="tiger-section-downstream" kind="standard" hidden="false" -->
## Three ways to use the predicted boxes
<!-- editor:block id="tiger-filter" type="paragraph" hidden="false" -->
**Filter an existing mask.** For ULS predictions on 132 nodule or mass findings, TIGER removed 88.61% of false-positive voxels and 9.02% of true-positive voxels. Dice rose from 6.93% to 31.20%, a gain of **24.27 percentage points**. Filtering cannot recover lesions missed by the original prediction.
<!-- editor:block id="tiger-inference" type="paragraph" hidden="false" -->
**Run segmentation inside the ROI.** On 200 CT scans, nnU-Net achieved 19.52% Dice with whole-volume inference, 27.50% after filtering those predictions and 32.94% when inference ran inside the predicted regions. Restricting inference reduced runtime from 10 h 05 min to 1 h 54 min.
<!-- editor:block id="tiger-runtime" type="paragraph" hidden="false" -->
Across the models evaluated, ROI-restricted segmentation ran **3.76× to 39.61×** faster than full-volume segmentation. For TAGS, runtime fell from 221 h 50 min to 5 h 36 min and Dice changed from 50.11% to 48.51%. Generating the ROIs took an additional 10 min 23 s for 200 scans on one NVIDIA A100.
<!-- editor:block id="tiger-prompts" type="paragraph" hidden="false" -->
**Use the boxes as prompts.** On 200 scans, adding TIGER box prompts to the text input for SegVol raised Dice from 1.11% to 6.78% and the hit rate from 2.10% to 19.95%.
<!-- editor:section id="tiger-section-challenge" kind="standard" hidden="false" -->
## ReXGroundingCT submissions
<!-- editor:block id="tiger-submissions" type="paragraph" hidden="false" -->
I combined TIGER separately with nnU-Net and TAGS and submitted the predictions from both combinations to the official ReXGroundingCT leaderboard.
