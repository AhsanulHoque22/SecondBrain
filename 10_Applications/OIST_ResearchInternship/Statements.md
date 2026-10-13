---
title: OIST Faculty Statements (700 character limit)
tags:
  - applications
  - oist
date: 2026-10-13
---

# OIST Faculty Statements

> [[_application|← Faculty matching]] · [[Faculty_Roster]] · [[../_index|Applications]]

Form prompt: *Please provide a statement under 700 characters in English explaining why you selected this faculty member and how you think you could contribute to their internship project.*

> [!note] Character limit, not words
> The field caps at 700 **characters** (spaces included), roughly 100 words. Each statement below is checked against that limit. Rewritten 2026-10-13 after a full code review of every repo. Angles chosen from the recommendations in [[_application#9. Deep dives on the top five]].

## 1. Makoto Yamada

I placed at the top of a national-level Kaggle hackathon on fraud detection, ranking 262K blind, future-dated transactions. My solution: 160 time-safe behavioural features from 13 raw columns (customer, device and merchant baselines using median and MAD), a LightGBM and ResNet ensemble, and score propagation across each customer's and device's neighbouring transactions. I ran 34 experiments, and after seven false leads from single-score comparisons I re-tested with multiple time windows and seeds. Your work on feature selection and optimal transport is the rigorous toolkit I want next: I would study which features truly generalise under distribution shift.

*664 characters.*

## 2. Kenji Doya

Your work on reinforcement learning, intrinsic rewards and curious robots (Science Advances 2026) is what I most want to join. My IEEE-format paper builds a GPS-denied quadrotor pipeline in PyBullet: range-sensor occupancy mapping, A* and RRT* planners, PID control, and 60 controlled trials with limitations reported honestly. I would recast it as an RL benchmark and test whether intrinsic rewards improve data efficiency. I bring simulation engineering, rigorous experiment design and edge deployment experience (Raspberry Pi stack, ESP32 FreeRTOS), plus eagerness to learn Bayesian inference.

*596 characters.*

## 3. Hiroaki Kitano

The Nobel Turing Challenge and closed-loop AI for discovery is the research I want to contribute to. I built a pipeline that extracts structured data with a five-provider LLM cascade, accepts only values grounded in the source text, and ships with its own error audit (19 of 20 sampled rows flawed, which drove fixes). I also integrated NASA, USGS and IAU data into a tested Mars atlas. I could help build and validate data-to-hypothesis steps in your microbiome or multi-omics workflows: robust ingestion, grounding checks, reproducible tooling. I am a fast, careful Python engineer eager to learn systems biology.

*615 characters.*

## 4. Greg J Stephens

Your view of behaviour as a dynamical system, and tools like DISK for missing skeleton data, match how I work: turning noisy time series into reliable features. My datathon pipeline derived 160 behavioural features from event streams, validated forward in time with an automated leakage guard, and my drone paper fused range-sensor streams into occupancy maps and control. I would contribute reproducible tracking-to-features pipelines, missing-data handling and leakage-free evaluation, and I would work through your Physics of Behavior tutorials before starting. I offer solid Python and time-series ML.

*605 characters.*

## 5. Tomoki Fukai

Your models linking single-neuron learning to modern AI, such as simplicial Hopfield networks and few-shot temporal pattern learning, are the bridge I want to study. My background is applied ML: a champion fraud-ranking pipeline (LightGBM plus ResNet, 34 experiment runs), LoRA fine-tuning under tight compute, and a GPS-denied navigation paper with 60 controlled trials. I can contribute clean, tested simulation code, strong baselines to compare against your biological models, and rigorous evaluation, while learning computational neuroscience from your group.

*563 characters.*

## Before you submit

- Every claim must be true as written. Re-check: REACT 2026 result wording, the drone paper's status, and what you actually built on the scraper pipeline.
- Names of papers come from OIST pages and Google Scholar. Open at least one paper per faculty so you can discuss it if interviewed.
- The form asks for faculty in order of interest; keep this file's order.
