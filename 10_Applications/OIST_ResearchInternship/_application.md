---
title: OIST Research Internship - Faculty Matching
tags:
  - applications
  - oist
organization: Okinawa Institute of Science and Technology (OIST)
role: Research Internship (4-6 months, hosted by a faculty unit)
status: drafting
date: 2026-10-06
---

# OIST Research Internship: Faculty Matching

> [[../_index|← Applications]] · [[../../04_Livora/README|Livora]] · [[../../00_Dashboard|Dashboard]]

Findings from matching Ahsanul's GitHub profile (24 repos, 18 public and 6 private, reviewed 2026-10-06) against OIST's [Research Internship faculty availability table](https://www.oist.jp/admissions/research-internship/ri-faculty-project-availability) and unit pages.

> [!warning] Rules from OIST's availability page
> - Do **not** contact faculty for approval before applying. Admissions runs through the online application only.
> - The table is a snapshot (read 2026-10-06). Slots change, so re-check before submitting.
> - Two start windows: **Oct 2026 to Mar 2027** and **Apr 2027 to Sep 2027**. Given today's date, Apr 2027 is the realistic one unless the Oct window is still open on the application portal.

## 1. Profile evidence used

| Strength | Repo | What it shows |
|---|---|---|
| Applied ML, rigorous evaluation | `react-2026-datathon` | Champion, 0.56548 PR-AUC, 3.4x baseline. Forward-in-time blind split, 160 engineered features, LightGBM + ResNet ensemble, neighbour-score propagation |
| Robotics, vision, control | `Drone_Project` | IEEE-format paper, 17-reference literature review, PyBullet perception, planning and control for GPS-denied quadrotor navigation |
| Edge ML, time series | `Agro_Edge_AI` | Irrigation models, fixed validation set, baseline vs v1.1 comparison scripts, Raspberry Pi deployment |
| Scientific data handling | `Nasa-Space-Apps-Challenge-2026-Team-Protikriti` (private) | Martian Map on NASA, USGS and IAU data, slope-constrained routing |
| LLM and AI systems | `scraper-pipeline` (private), `Healthcare_WebApp` (private) | Multi-provider LLM extraction with grounded validation, RAG health assistant |
| Embedded | `WaifOS` | ESP32 and FreeRTOS multitasking OS |

## 2. Recommended faculty, in order of interest

| # | Faculty | Unit | Slots (Oct 26 / Apr 27) | Why it matches |
|---|---|---|---|---|
| 1 | **Kenji Doya** | [Neural Computation Unit](https://www.oist.jp/research/research-units/ncu) | 1 / 1 | Reinforcement learning and brain-inspired AI, with robots used for data-efficient RL benchmarks. Closest overlap with the drone navigation work, `Agro_Edge_AI` and the embedded background. |
| 2 | **Makoto Yamada** | [Machine Learning and Data Science Unit](https://www.oist.jp/research/research-units/mlds) | 1 / 1 | Core ML algorithms: high-dimensional statistical modeling, kernel and deep models, graph neural networks, optimal transport. Targets top ML venues. The datathon is the direct evidence (feature design, ensembling, graph-style neighbour propagation). |
| 3 | **Hiroaki Kitano** | [Integrated Open Systems Unit](https://www.oist.jp/research/research-units/obu) | 1 / 1 | AI for scientific discovery, lab automation with AI and robotics (microbiome first), "AI Scientist" agenda. Matches the LLM pipelines, agentic systems and the healthcare and data-pipeline work. |
| 4 | **Tomoki Fukai** | [Neural Coding and Brain Computing Unit](https://www.oist.jp/research/research-units/ncbc) | 2 / 2 | Computational and theoretical neuroscience: neural data analysis, spike-based learning, statistical modeling. Two slots, so a safer pick. Neuroscience is a stretch topic for the profile, so frame it through ML and time-series skills. |
| 5 | **Amedeo Roberto Esposito** | [Information Theory, Probability and Statistics Unit](https://www.oist.jp/research/research-units/itps) | 1 / 2 | Information measures applied to ML, including generalisation error bounds of learning algorithms. A theory-leaning fit, included for the Apr 2027 slot count. Weakest match: needs a math-heavy case. |

### Backups if a slot disappears
- **Tom Froese**, Embodied Cognitive Science Unit: Apr 2027 only (2 max). Embodied systems and physiological time series, but wants a specific EEG or haptics background.
- **Greg Stephens**, Biological Physics Theory Unit (1 / 1): dynamical systems and animal-behavior analysis. Fits the time-series angle.
- **Jun Tani**, Cognitive Neurorobotics Unit: topically the best robotics match, but availability is **None** for both windows. Do not list.

> [!note] Why not others
> Quantum, materials, chemistry, genomics and ecology units were dropped as having no overlap with the repo history. Units with "None" availability (e.g. Tani, Pao Chan, Carlos Cid) cannot host in either window.

## 3. Filling in the form

**Faculty of Interest 1 to 5:** Doya, Yamada, Kitano, Fukai, Esposito (in that order).

**Core Fields (2 to 4):** pick the dropdown entries closest to:
1. Artificial Intelligence / Machine Learning
2. Robotics
3. Data Science / Computer Science

**Minor Fields (up to 10):** pick whichever of these exist in the dropdown:
- Computational Neuroscience
- Statistics / Probability
- Embedded Systems / Control
- Bioinformatics or Health Informatics
- Information Theory
- Mathematics (applied)
- Systems Biology

> [!caution] Check the dropdown labels
> The field names above are my best mapping. The form's actual option list was not visible to me, so match each item to the nearest label. OIST's research specialty categories include Artificial intelligence, Robotics, Neuroscience and Mathematics.

## 4. What the next documents should say
- **Lead with:** the datathon (methodology, blind forward split), then Drone_Project (paper and simulation), then Agro_Edge_AI.
- **Per-faculty framing:**
  - Doya: sequential decision-making and control from the drone pipeline.
  - Yamada: ranking and feature-engineering decisions, with ablations as evidence.
  - Kitano: LLM extraction pipeline with deterministic validation as a step toward automated experimentation.
- **Fix before submitting:**
  - The GitHub profile README says "Open to full-stack / AI engineering internship & new-grad roles", which reads wrong for a research application.
  - `Drone_Project` README still mentions `.claude/plans/` and "ask Claude".

## 5. Confidence and gaps
- Availability numbers come straight from OIST's table. Research descriptions come from OIST unit pages and search summaries, not full reads of each unit's publications.
- Not yet checked: each candidate's recent papers, application deadline and eligibility (the availability page lists neither), and the form's dropdown options.

## Sources
- [RI Faculty & Project Availability](https://www.oist.jp/admissions/research-internship/ri-faculty-project-availability)
- [OIST research units](https://www.oist.jp/research/research-units)
- [Neural Computation Unit](https://www.oist.jp/research/research-units/ncu)
- [Machine Learning and Data Science Unit](https://www.oist.jp/research/research-units/mlds)
- [Integrated Open Systems Unit](https://www.oist.jp/research/research-units/obu)
- [Neural Coding and Brain Computing Unit](https://www.oist.jp/research/research-units/ncbc)
- [Information Theory, Probability and Statistics Unit](https://www.oist.jp/research/research-units/itps)
