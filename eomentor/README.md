# EOMentor

**Correcting Observation and Localization Errors for Remote Sensing Visual Grounding**

Yuchen Wu, Zhihao Qiu†, Tianyu Li, Yulian Li, Jinyu Guo, and Guoqing Wang

† Corresponding author. Preprint, 2026. Submitted to CVPR 2027.

[Code on GitHub](https://github.com/yuchenwu73/EOMentor)

## Motivation

![Figure 1 compares direct and crop-assisted airplane grounding, incomplete crops of a car and corner placement on a bridge.](assets/observation-and-localization.png)

Zooming in can reveal an airplane’s wingtips, but a poorly placed crop can cut off part of a car. Even when the full target is visible, the predicted box can be too narrow, as in the bridge example. EOMentor learns both where to look and how to place the box.

## Dataset · EarthCues

![How EarthCues proposes and verifies cue routes and constructs full-image or crop-assisted examples.](assets/earthcues.png)

EarthCues combines **167,449 grounding records** from seven benchmarks. Each record links a description to a target box in an image. Each training or validation example uses one or two verified visual cues. Eligible small targets also receive a crop demonstration.

## Method · Look2Box

![Look2Box training, with examples of view-action correction and geometric suffix correction.](assets/look2box.png)

The student first learns from EarthCues demonstrations when to use the full image and when to request a crop. Look2Box then trains the student on its own decisions. A frozen teacher uses verified visual cues and target outlines to identify errors. At test time the student receives only the image, query and requested box type.

- **View-Action Correction** compares alternative views, including keeping the full image when cropping would truncate the target.
- **Geometric Suffix Correction** retains the student’s view and reliable initial coordinates. The teacher revises the remaining coordinates, and the correction is used only if it passes the overlap checks.

## Results

| Box type | SFT only | EOMentor | Gain in Acc@0.5 |
| --- | ---: | ---: | ---: |
| HBB | 62.61% | 65.85% | +3.24 percentage points |
| OBB | 55.47% | 58.97% | +3.50 percentage points |

The paper reports results on **62,487 official test records**. Scores are macro-averaged over four horizontal-box benchmarks (HBB) or three oriented-box benchmarks (OBB). Acc@0.5 uses rotated overlap for oriented boxes.
