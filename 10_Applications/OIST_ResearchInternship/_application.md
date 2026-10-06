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

> [!important] Superseded
> This was the first pass. The AI-focused re-ranking in [[#8. AI-focused re-ranking (final)]] replaces it for the form.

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

## 6. Recent work of the five (read 2026-10-06)

Titles below come from OIST pages, arXiv, bioRxiv and journal pages. I read the unit pages directly. Paper-level detail comes from search results, so open each paper before citing it in a statement.

| Faculty | Recent work | Hook for Ahsanul |
|---|---|---|
| **Doya** | bioRxiv Nov 2025, [basal ganglia model with dopamine-modulated STDP reproducing RL](https://www.biorxiv.org/content/10.1101/2025.11.10.687760v1). arXiv 2507.09992, [Evolution of Fear and Social Rewards in Prey-Predator Relationship](https://arxiv.org/abs/2507.09992) (Kanagawa and Doya). arXiv 2304.05008, [Habits and goals in synergy](https://arxiv.org/pdf/2304.05008). Unit projects: Unified Theory of Prediction and Action (2023-28), Brain/MINDS 2.0. | RL agents in uncertain environments maps to the drone planner. Ask how a perception-to-control pipeline would be evaluated as an RL benchmark. |
| **Yamada** | Three ICLR 2025 papers incl. [tree-Wasserstein ground metric learning](https://openreview.net/profile?id=~Makoto_Yamada3), class hierarchy with fast OT, PhiNets. ICML 2026 [Byzantine-robust federated learning](https://www.oist.jp/news-center/news/2026/7/9/new-federated-learning-algorithm-enables-private-robust-and-fast-ai-development). Hosts MLSS 2027 Okinawa (1-12 Mar 2027). | Datathon: ranking, ensembling, neighbour propagation. Optimal transport and GNNs are the natural "next step" from the graph-like propagation. |
| **Kitano** | Nobel Turing Challenge (npj Systems Biology and Applications). [IJNTC 2025 workshop perspective](https://pmc.ncbi.nlm.nih.gov/articles/PMC13315574). Unit: lab automation with AI robotics, microbiome, multi-omics data analysis lab. | LLM extraction with grounded validation (scraper-pipeline) is a small "autonomous data-to-claim" pipeline. Kitano is also Sony CTO, so check how much unit time interns get. |
| **Fukai** | Nature Communications Apr 2025, [past and future memories during sleep](https://www.nature.com/articles/s41467-025-58860-w). eLife 2025, [predictive learning rules and cortical-like replay](https://elifesciences.org/articles/92712) (with Asabuki). eLife preprint, [simulation-based inference for hyperexcitability](https://elifesciences.org/reviewed-preprints/107045v1). | Predictive learning, spike-based models and neural-data inference. A real stretch: no neuroscience in the repos. Pitch ML and time-series skills. |
| **Esposito** | [Sibson alpha-mutual information](https://arxiv.org/abs/2405.08352), IEEE Trans. Information Theory 2025. Generalisation-error bounds via Renyi and f-divergences. Postdoc listing says theory-heavy. | Generalisation of learned models (blind forward split in the datathon). Weak fit. Needs a math-first statement. |

> [!warning] Unverified items
> Some claims came only from search snippets: Doya's 2026 titles on ResearchGate ("Transition from model-free to structure-informed decision making", "Curiosity-driven development of action and language in robots") and Yamada's 2026 arXiv items. Confirm authorship on the paper pages before mentioning them.

## 7. Mars-related work at OIST and Space Apps alignment

### What exists
OIST has **no planetary-science unit**. The Mars work I could confirm is indirect:

| Who | Unit | Slots (Oct 26 / Apr 27) | Mars-relevant work |
|---|---|---|---|
| **Pinaki Chakraborty** | [Fluid Mechanics Unit](https://www.oist.jp/research/research-units/fmu) | 2 / 2 | Led, with Tapan Sabuwala and Gustavo Gioia (Continuum Physics Unit), the 2018 *Physical Review Letters* study of **crater rays** (Editors' Suggestion): ball-drop sand experiments, simulations and a model that predicts ray patterns and meteorite size. [OIST release](https://www.oist.jp/news-center/press-releases/space-detectives-sandbox-craters-reveal-secrets-planetary-splash-marks). The unit also lists asteroid Itokawa size sorting (PRL 2017), Bennu and Ryugu shape work (2021), Enceladus (PNAS 2007). |
| **Gustavo Gioia** | Continuum Physics Unit | None / None | Co-author of the crater-rays study. Cannot host. |
| **Hiroko Miyahara** | [Solar-Terrestrial Environment and Climate Unit](https://www.oist.jp/research/research-units/stec) | 3 / 3 | Solar activity, cosmic particles and cloud properties. April 2026 study on a historical **solar proton event** using carbon-14 in buried trees. Intern topics: atmospheric data analysis, cloud simulations. No Mars paper found; the link is space weather and radiation. |

Two things I could not confirm and left out: an OIST researcher named Ryuho Kataoka (a search result suggested one, but his page was not found), and any OIST dust-devil or rover data work.

### How it aligns with Martian Map

Honest summary: alignment is **thematic, not methodological**. Martian Map is software and open-data integration. Chakraborty's group does physical experiments and simulation.

| Martian Map component | OIST link | Strength |
|---|---|---|
| Slope-constrained Marswalk routing (15 degree limit), 20 m and 32 m terrain | Chakraborty and Gioia granular mechanics (regolith, craters, asteroid surfaces). A student could validate or refine hazard models with physics. | Medium |
| Live REMS (Curiosity) and MEDA (Perseverance) weather, Mars-year chart | Chakraborty (weather, hurricane decay, atmospheric flows), Miyahara (atmospheric data analysis and cloud simulations) | Medium |
| Crater and landform layers from IAU and USGS data | Crater-rays model (an inverse problem: infer meteorite size from rays) | Medium |
| Radiation or space-environment for human exploration | Miyahara solar proton events | Weak, only if you add a radiation layer |
| Rover Street View stitching, mission replay | None | None |
| Safe-route planning as sequential decisions | Doya (RL, robots), Kitano (AI for science) | Medium |

### Recommendation
- Keep Doya, Yamada and Kitano as 1 to 3: they match the engineering evidence best.
- **Swap in Chakraborty (2 slots) for Esposito** if the Mars angle matters more to you than ML theory. Esposito is the weakest ML-theory fit. Chakraborty gives a real Mars-linked hook plus a Space Apps story.
- Fukai stays at 4. Miyahara (3 slots) is a reasonable alternative if you want the space-weather side.
- If you swap, order: Doya, Yamada, Kitano, Fukai, Chakraborty.
- Do not claim you will do Mars research with an ML lab. Say the Space Apps project is a data-integration build you want to push toward physics-based hazard modeling.

## 8. AI-focused re-ranking (final)

Career focus is AI, so I screened every unit tagged Artificial Intelligence, Machine Learning or Robotics on OIST's [specialty pages](https://www.oist.jp/research/specialty/artificial-intelligence), then re-read the full availability table for AI-adjacent units. Apr 2027 slots are used below.

### Candidates

| Faculty / unit | Apr 2027 slots | AI content | Fit |
|---|---|---|---|
| **Makoto Yamada**, [Machine Learning and Data Science](https://oist.mlds.jp/) | 1 | Pure ML: kernel and deep models, GNNs, optimal transport, ML for science. Output: NeurIPS 2025 (4 papers + 2 workshop), ICML 2026, ICLR 2025 (5 papers), NeurIPS 2024 (3), EMNLP 2024. Team at CMU, Oxford, UCL. | Very high |
| **Kenji Doya**, Neural Computation | 1 | RL and Bayesian inference, robots and RL benchmarks, embodied evolution of reward functions. Recent: Han, Doya, Li, Tani, Synergizing habits and goals with variational Bayes (Nat Commun 2024; [arXiv preprint](https://arxiv.org/pdf/2304.05008)); Tinker, Doya, Tani on intrinsic rewards and the free energy principle (Neural Comput 2024); co-author of the 2026 Science Advances curious-robots paper. | Very high |
| **Hiroaki Kitano**, Integrated Open Systems | 1 | AI for scientific discovery, AI robotics lab automation, multi-omics pipelines. | High, but check unit capacity |
| **Greg Stephens**, Biological Physics Theory | 1 | Deep learning on video and time series for animal behavior (zebrafish interaction dataset, 2026), dynamical systems, information theory. | High for applied ML and vision |
| **Yifan Wang**, Nano-Mechanics, Kinetics and Sustainable Manufacturing | 2 | Deep learning for machine-learning interatomic potentials; the table says Python proficiency required. | Medium: AI-heavy, materials domain |
| **Tomoki Fukai**, Neural Coding and Brain Computing | 2 | Neuro-AI, predictive learning, spiking models. | Medium: no neuroscience in repos |
| **Tom Froese**, Embodied Cognitive Science | 2 (Apr 2027 only) | Agent-based models and neural nets for embodied intelligence. Table says EEG, haptics and time-series background required. | Medium-low |
| **Kae Nemoto**, Quantum Architecture | 1 | Quantum machine learning and reservoir computing (Optica Quantum 2025, PRA 2025), BAQ workshop on biological, artificial and quantum intelligence. | Low: needs quantum background |
| **Amedeo Esposito**, Information Theory, Probability and Statistics | 2 | Generalisation theory, information measures. | Low: math-theory heavy |
| **Jun Tani**, Cognitive Neurorobotics | None | Closest to your drone work and led the 2026 curious-robots study, but cannot host. | Unavailable |

### Final order for the form
1. **Makoto Yamada**
2. **Kenji Doya**
3. **Hiroaki Kitano**
4. **Greg Stephens**
5. **Yifan Wang**

Backups if slots vanish: Fukai, Froese. Mars wildcard if you want that angle back: Chakraborty (swap in for Wang).

### Things this research turned up
- **Yamada's own summer intern program is for Master's and PhD students only** ("hard constraint"). Undergraduates go through the OIST Research Internship, which is what this form is. His page says to write his name in the application. Decide which track you qualify for before leaning on him.
- **His program expects ML-venue papers** and a CV plus research statement covering relevant coursework with grades, current research projects and preferred lab members. Prepare grades and a short ML research statement.
- **Math is a real filter** for Yamada: linear algebra, optimization, probability and statistics. Highlight them.
- **Stephens' fit is the sleeper**: your drone vision pipeline and the time-series sensor work both transfer to animal-behavior video analysis.
- **Correction to earlier note:** the curious-robots paper (Science Advances, 2026) was led by Theodore Tinker and Jun Tani, with Doya as co-author. Tani cannot host. The paper is on [arXiv](https://arxiv.org/pdf/2510.05013).
- **Still unverified:** Doya's 2026 "Transition from model-free to structure-informed decision making", and the 2026 arXiv items attributed to Yamada.

### Pitch angles
- **Yamada:** tabular ranking under a forward-in-time split, ensembling and neighbour propagation as a graph-flavoured method. Propose studying propagation on a learned graph with optimal-transport distances.
- **Doya:** perception-planning-control pipeline for GPS-denied drones as an RL environment. Propose a data-efficiency benchmark.
- **Kitano:** LLM extraction with deterministic grounding checks as a step toward autonomous data-to-claim pipelines.
- **Stephens:** video and sensor time series, feature design, evaluation without leakage.
- **Wang:** Python and deep learning skills applied to GNN potentials. Be honest that materials is new to you.

## Sources
- [RI Faculty & Project Availability](https://www.oist.jp/admissions/research-internship/ri-faculty-project-availability)
- [OIST research units](https://www.oist.jp/research/research-units)
- [Neural Computation Unit](https://www.oist.jp/research/research-units/ncu)
- [Machine Learning and Data Science Unit](https://www.oist.jp/research/research-units/mlds)
- [Integrated Open Systems Unit](https://www.oist.jp/research/research-units/obu)
- [Neural Coding and Brain Computing Unit](https://www.oist.jp/research/research-units/ncbc)
- [Information Theory, Probability and Statistics Unit](https://www.oist.jp/research/research-units/itps)
- [Fluid Mechanics Unit](https://www.oist.jp/research/research-units/fmu)
- [Crater rays press release](https://www.oist.jp/news-center/press-releases/space-detectives-sandbox-craters-reveal-secrets-planetary-splash-marks)
- [Solar-Terrestrial Environment and Climate Unit](https://www.oist.jp/research/research-units/stec)
- [OIST Artificial Intelligence specialty page](https://www.oist.jp/research/specialty/artificial-intelligence)
- [MLDS Summer Intern 2026 call](https://oist.mlds.jp/2025/08/29/oist-machine-learning-and-data-science-unit-summer-intern-2026/)
- [Neural Computation Unit publications](https://www.oist.jp/research/research-units/ncu/publications)
- [Embodied Cognitive Science Unit](https://www.oist.jp/research/research-units/ecsu)
- [Quantum Architecture Unit](https://www.oist.jp/research/research-units/qist)
- [Nano-Mechanics, Kinetics and Sustainable Manufacturing Unit](https://www.oist.jp/research/research-units/nanomks)
- [Curious robots news](https://www.oist.jp/news-center/news/2026/7/24/curious-robots-mimic-how-children-can-learn-understand-language)
