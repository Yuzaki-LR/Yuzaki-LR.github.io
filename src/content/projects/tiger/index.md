---
kind: individual
category: Individual research project
title: TIGER — Text-guided Iterative Grounding for Efficient ROIs
shortTitle: TIGER · Chest CT localisation
summary: >-
  TIGER uses a free-text finding to locate lesions in a 3D chest CT scan. Across
  13 pulmonary lesion categories in ReXGroundingCT, it covered 92.2% of target
  lesion voxels on average while retaining 5.68% of the CT volume.
role: >-
  Individual project · Model design, training and evaluation at the University
  of Birmingham, supervised by Dr Le Zhang
methods:
  - VoxTell Encoder
  - Qwen3 4B Encoder
  - DERT framework with 3D transformation
featured: true
order: 0
---
<!-- editor:section id="tiger-section-release" kind="standard" hidden="false" -->
## Code and preprint
<!-- editor:block id="tiger-availability" type="paragraph" hidden="false" -->
**Code** · The full code will be released after peer review.
<!-- editor:block id="tiger-preprint" type="paragraph" hidden="false" -->
**arXiv preprint** · We have prepared a conference version of our TIGER paper for submission to MICCAI 2027. We plan to post this version on arXiv before January 2027.
<!-- editor:section id="tiger-section-model" kind="standard" hidden="false" -->
## From a text description to 3D regions
<!-- editor:block id="tiger-purpose" type="paragraph" hidden="false" -->
Free-text-guided lesion segmentation in 3D CT is challenging because descriptions are complex, lesions vary widely in morphology and size, and full-volume inference is computationally expensive. Existing end-to-end methods struggle to combine accurate semantic grounding with precise lesion delineation. Disease-specific seg-mentation models often produce background false positives during full-volume in-ference. Computational demands also limit real-world deployment of many high-accuracy segmentation models. We propose a framework for localizing regions of interest (ROIs) called TIGER.
<!-- editor:block id="tiger-separation" type="paragraph" hidden="false" -->
TIGER fuses dual-scale CT features with free-text representations. A multilayer cross-modal query decoder iteratively predicts 3D ROIs for multiple lesion instanc-es. Joint multi-box optimization balances target lesion coverage, ROI compactness, and exclusion of non-target lesions. The predicted ROIs can filter existing segmenta-tion masks or spatially constrain downstream inference. This fully decouples seman-tic grounding from voxel-level segmentation without retraining downstream models.
<!-- editor:block id="tiger-architecture" type="image" hidden="false" -->
![VoxTell encodes the CT scan and Qwen3 4B encodes the finding. The decoder refines 3D boxes using both inputs.](./images/architecture.png)
TIGER architecture. The lower panel shows one refinement layer. On the right, boxes from a selected layer are filtered by their presence scores. The retained boxes can filter existing masks, restrict segmentation to the ROI or serve as prompts.
<!-- editor:block id="tiger-queries" type="paragraph" hidden="false" -->
The frozen VoxTell image encoder supplies two scales of CT features for the P4 global tokens and the P3 grid. The frozen Qwen3 4B encoder converts a fixed instruction and the finding into text tokens. Each of the 32 learnable queries combines text, global P4 features and local P3 features sampled around its reference box. At each layer, the decoder refines the boxes and predicts a presence score for each candidate. The 32 queries set an upper limit on the number of boxes per finding.
<!-- editor:block id="tiger-objective" type="paragraph" hidden="false" -->
During training, the coverage of target lesion voxels and the volume occupied by the union of the predicted boxes are jointly optimised. We further developed the ForeignMax loss to penalise candidate boxes for including other annotated lesions in the same CT scan that are unrelated to the current description. This substantially improved model performance.
<!-- editor:section id="tiger-section-motivation" kind="standard" hidden="false" -->
## Local segmentation baselines
<!-- editor:block id="tiger-baseline" type="paragraph" hidden="false" -->
I evaluated public segmentation models locally on 200 ReXGroundingCT validation scans. HoloCT 8B and VoxTell achieved Dice scores of 24.97% and 23.91%. Regions derived from their predicted masks covered 36.88% and 44.38% of the target voxels, respectively. Lung masks covered more of the target but also included unrelated lesions.
<!-- editor:section id="tiger-section-oracle" kind="standard" hidden="false" -->
## Cropping with ground-truth boxes
<!-- editor:block id="tiger-oracle-experiment" type="paragraph" hidden="false" align="justify" -->
The figure compares predictions from selected models with ground-truth (GT) annotations on the public ReXGroundingCT validation set. It illustrates how cropping existing predictions to region-of-interest (ROI) boxes can reduce false positives. When sufficiently tight, GT-derived ROI boxes were used, Dice scores improved across the model types shown: lesion-specific segmentation models, general-purpose abnormality detection models, and text-guided segmentation models.
<!-- editor:block id="tiger-ground-truth-cropping" type="image" hidden="false" -->
![Predictions from VoxTell, nnU-Net, MEDPSeg and ULS before and after cropping with ground-truth boxes.](./images/ground-truth-cropping.png)
From top to bottom: VoxTell, nnU-Net, MEDPSeg and ULS. Pink marks ground truth, purple true positives, orange background false positives and cyan false positives on other annotated lesions. The plots compare the tight ROI with regions retaining 1%, 3% and 5% of the CT volume.
<!-- editor:section id="tiger-section-localisation" kind="standard" hidden="false" -->
## Lesion coverage and CT volume
<!-- editor:block id="tiger-coverage" type="paragraph" hidden="false" align="justify" -->
I evaluated TIGER’s ability to localise 13 categories of pulmonary lesions on the ReXGroundingCT validation set. At layer 16 of the Transformer decoder (the earlier version had only 8 layers), the predicted regions achieved 92.2% mean coverage of target lesion voxels across findings, while retaining 5.68% of the CT volume on average. Across decoder layers, the predicted regions generally became more compact while covering a larger fraction of the target lesions.
<!-- editor:block id="tiger-layer-refinement" type="image" hidden="false" -->
![Coverage, volume retention and box statistics across 16 decoder layers, with CT examples at layers 1, 8 and 16.](./images/layer-refinement.png)
(a) Mean coverage per finding (blue, left axis) and CT volume retained (pink, right axis). (b) Coverage versus CT volume retained, with curves coloured by layer. (c) Coverage, volume retention and box statistics for all 16 layers. (d) Blue boxes and outlines show the predicted ROIs at layers 1, 8 and 16. Pink marks the ground truth.
<!-- editor:block id="tiger-case-comparison" type="paragraph" hidden="false" -->
In the linear opacities example, layers 8 and 16 both covered the entire target, while CT retention fell from 1.89% to 0.71%. In the emphysema example, the same two layers retained 5.61% and 3.33% of the scan, but coverage also fell slightly, from 93.27% to 92.45%.
<!-- editor:block id="tiger-multiple" type="paragraph" hidden="false" -->
I also compared TIGER with two established lung segmentation methods to assess how selectively it localises lesions described in text. In a separate comparison on **110 CT scans with multiple lesions**, TIGER retained **5.421% of the CT volume** and covered **89.18% of the target lesion voxels**. Its **other-lesion inclusion rate was 38.11%**, compared with **86.62%** for TotalSegmentator and **87.87%** for LungMask R231. These results suggest that TIGER localises the lesions referred to by a given description more selectively than anatomical lung masks, with less inclusion of unrelated lesions in the same scan.
<!-- editor:section id="tiger-section-text" kind="standard" hidden="false" -->
## How the wording affects localisation
<!-- editor:block id="tiger-wording" type="paragraph" hidden="false" -->
I varied the text while matching mean CT retention. Across 291 findings, coverage was 85.79% with the original descriptions and 81.48% with meaning-preserving paraphrases. It fell to 46.94% with lesion names alone and 32.49% without text.
<!-- editor:block id="tiger-laterality" type="paragraph" hidden="false" -->
For 89 findings that specified a side, switching left and right reduced coverage of the original target from 89.11% to 0.51%. For 95 findings that specified a lobe, substituting another lobe on the same side reduced it from 91.48% to 20.17%.
<!-- editor:section id="tiger-section-downstream" kind="standard" hidden="false" -->
## Three ways to use the predicted boxes
<!-- editor:block id="tiger-filter" type="paragraph" hidden="false" -->
**Filter an existing mask.** For ULS predictions on 132 nodule or mass findings, TIGER removed 88.61% of false-positive voxels and 9.02% of true-positive voxels. Dice rose from 6.93% to 31.20%, a gain of **24.27 percentage points**. 
<!-- editor:block id="tiger-inference" type="paragraph" hidden="false" -->
**Run segmentation inside the ROI.** With the revised training procedure, nnU-Net achieved a whole-volume baseline Dice score of **0.1952** (up from **0.12** with the official nnU-Net training configuration). On 200 CT scans, Dice increased from 19.52% to 27.50% after filtering the whole-volume predictions and to 32.94% when inference ran inside the predicted regions. Restricting inference reduced runtime from 10 h 05 min to 1 h 54 min.
<!-- editor:block id="tiger-runtime" type="paragraph" hidden="false" -->
Across the models evaluated, ROI-restricted segmentation ran **3.76× to 39.61×** faster than full-volume segmentation. For TAGS, runtime fell from 221 h 50 min to 5 h 36 min and Dice changed from 50.11% to 48.51%. Generating the ROIs took an additional 10 min 23 s for 200 scans on one NVIDIA A100.
<!-- editor:block id="tiger-prompts" type="paragraph" hidden="false" -->
**Use the boxes as prompts.** On 200 scans, adding TIGER box prompts to the text input for SegVol raised Dice from 1.11% to 6.78% and the hit rate from 2.10% to 19.95%.
<!-- editor:section id="tiger-section-challenge" kind="standard" hidden="false" -->
## ReXGroundingCT submissions
<!-- editor:block id="tiger-submissions" type="paragraph" hidden="false" -->
I submitted predictions to the [official ReXGroundingCT leaderboard](https://rexrank.ai/ReXGroundingCT/) under two names: **TIGER (TA)** for TIGER with nnU-Net and **TIGER (TA2)** for TIGER with TAGS. For both submissions, restricting inference to the ROIs predicted by TIGER reduced inference time while closely matching the segmentation performance of each model run alone on the full CT volume.
