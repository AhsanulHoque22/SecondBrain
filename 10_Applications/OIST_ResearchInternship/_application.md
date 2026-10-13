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
> This was the first pass. The current order is in [[#10. Updated final order (2026-10-13)]]. Full roster: [[Faculty_Roster]].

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

**Faculty of Interest 1 to 5:** Yamada, Doya, Kitano, Stephens, Fukai (in that order; see [[#10. Updated final order (2026-10-13)]]).

**Core Fields (2 to 4), exact dropdown labels:**
1. Artificial intelligence
2. Machine learning
3. Deep learning
4. Computer sciences

**Minor Fields (up to 10), exact dropdown labels:**
1. Data science
2. Robotics
3. Neuroscience
4. Complex systems
5. Bioinformatics
6. Health sciences
7. Mathematics
8. Informatics
9. Engineering and applied sciences
10. Theoretical sciences

Why these: the faculty's own OIST tags are Yamada (artificial intelligence, computer sciences, machine learning), Doya (AI, deep learning, machine learning, neuroscience, robotics), Kitano (AI, bioinformatics, biology, machine learning, robotics), Stephens (data science, machine learning, biophysics), Fukai (neuroscience, AI, machine learning, physics). Core fields mirror the labels shared by most of the five. Minors cover each person's remaining tags plus your Livora healthcare work (Health sciences).

> [!note] Dropdown behavior
> The form shows a single dropdown per group. If it is a multi-select, add each entry one at a time (or Ctrl-click). If it only takes one value, pick Artificial intelligence for Core and Data science for Minor.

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

## 9. Deep dives on the top five

> [!info] How deep this goes
> "Read all papers" is not possible in one pass: Yamada alone has 100+ papers, Doya 270+ and Kitano 300+. I pulled each person's Google Scholar profile (newest 100 entries, 2023 to 2026 in detail), OIST profile and unit pages, then read what the titles, venues and unit pages say. I have **not** read full paper texts. Treat everything below as a map of the work. Open the 3 to 5 papers marked **READ** before writing statements. Full roster of all 95 faculty: [[Faculty_Roster]].

### 9.1 Makoto Yamada, Machine Learning and Data Science Unit
- **Profile:** Associate Professor, OIST. Also listed as Team Leader at RIKEN AIP and Associate Professor at Kyoto University. PhD Statistical Science (SOKENDAI, 2010), MS Colorado State (2005), BS Computer Science, University of Aizu (2003). Earlier: Tokyo Tech postdoc, NTT CS Labs, Yahoo Labs (2013-15), Kyoto assistant professor.
- **Metrics (Scholar):** 8,599 citations, h-index 43. Awards: Best Paper WSDM 2016, outstanding SPC awards WSDM 2019 and 2020, IEICE TC-IBISML award 2019.
- **Themes (from 100 listed papers):**
  1. *Optimal transport and Wasserstein distances*: tree-Wasserstein (fast 1-Wasserstein approximations, AISTATS 2024; supervised tree-Wasserstein, ICML 2021; unbalanced OT on a tree, NeurIPS 2020), keypoint-guided OT, OT kernels for neural architecture search (ICML 2021), many-to-many matching via sparsity-controlled OT (2025).
  2. *Feature selection and kernel statistics*: HSIC Lasso, Block HSIC Lasso (Bioinformatics 2019), kernel knockoffs, selective inference (AISTATS 2020, ICML 2021), FSNet (IJCNN 2023, 80 citations).
  3. *Graph ML*: GraphLIME (IEEE TKDE, about 790 citations), random features strengthen GNNs (SDM 2021, about 360), fairness-aware active learning for GNNs (ICLR 2024).
  4. *LLM safety and in-context learning*: jailbreak attacks representation analysis (EMNLP 2024, about 100 citations), verbalized confidence scores (arXiv 2024, about 105), data poisoning for in-context learning (NAACL 2025 Findings), text watermarks (2023), zero-shot anomaly detection with CLIP-style prompts (ICASSP 2026).
  5. *Optimization and decentralized/federated learning*: parameter-free clipped gradient descent (NeurIPS 2024), Byzantine-robust federated learning with delayed momentum (arXiv 2025, ICML 2026).
  6. *Brain-inspired vision*: PhiNets and PhiNet v2 (ICLR 2025, arXiv 2025), JEPA analysis (arXiv 2026).
  7. *Remote sensing and change detection* (see section 11): optimal transport for change detection on lidar point clouds (IGARSS 2023), implicit neural representation for change detection (WACV 2024).
  8. *Applied bio and medical imaging*: image-activated cell sorting (Nature Protocols 2019), 2D crystal quality filtering (npj Comput. Mater. 2019).
- **2025 to 2026 output:** ICLR 2025 (5 papers), NeurIPS 2025 (4 + 2 workshop), ICML 2026, EMNLP 2024, NeurIPS 2024 (3). Newest items (2026 arXiv): [Effects of width-dependent hyperparameters on ReLU loss landscape](https://arxiv.org/abs/2607.16720), [SiamJEPA](https://arxiv.org/abs/2607.04044).
- **Group:** staff Mohammad Sabokrou (trustworthy ML) and Yao-Hung Hubert Tsai (deep learning and foundation models), PhD and rotation students on optimal transport and distributed learning. Collaborators at CMU, Oxford, UCL. 8 A100 GPUs for interns.
- **Interns:** about 35 listed. Mostly PhD and Master's, but also undergraduates from Sharif University, IIT Delhi, Harvard, and Kharkiv. One alumnus now at the European Space Agency (postdoc Peter Naylor).
- **Why it fits:** your datathon is supervised tabular ML with feature-engineering and ensembling. His feature-selection work (HSIC Lasso family) and graph ML are the nearest research analogues.
- **READ first:** [GraphLIME](https://arxiv.org/abs/2001.06216) (high-impact, accessible), [Tree-Wasserstein distance](https://arxiv.org/abs/2206.12116) (approximating 1-Wasserstein with trees), PhiNets (ICLR 2025), the 2025 federated learning paper. Pick one that you could extend using your own data.

### 9.2 Kenji Doya, Neural Computation Unit
- **Profile:** Professor at OIST since 2011, Vice Provost for Research 2011-14. PhD, MS, BS University of Tokyo (Mathematical Engineering and Information Physics, 1984 to 1991). Earlier ATR Computational Neuroscience Labs (department head 2003-11), Salk Institute, UC San Diego.
- **Metrics (Scholar):** about 31,670 citations, h-index 69. Awards: Hebb Award 2018 (INNS), JSPS Prize 2007, MEXT Commendation 2012, INNS Fellow 2013, Tateishi Special Prize 2026. Co-editor in chief of *Neural Networks* 2008 to 2021.
- **Themes:**
  1. *Reinforcement learning theory and brain*: model-free vs structure-informed decision making (bioRxiv 2026), fictive learning in model-based RL (ICONIP 2025), RL pathways models (PLoS CB 2023), *Reinforcement Learning* textbook chapter (Academic Press 2025).
  2. *Intrinsic rewards and curiosity*: intrinsic rewards without harm from observational noise (Neural Comput 2024), information-theoretic combination of intrinsic rewards (IMOL 2025), and the **Science Advances 2026 curious robots paper** with Jun Tani's unit.
  3. *Free-energy and planning as inference*: habits and goals with variational Bayes (Nat Commun 2024), dually flat geometry of planning as inference (arXiv 2026), extended predictive coding as free-energy minimisation (arXiv 2026).
  4. *Evolution of rewards and social behavior*: evolution of fear and social rewards (GECCO 2026), social amplification for credit assignment (ALIFE 2025), evolution of rewards for food and motor action (2024).
  5. *Time series and wearables ML (new in 2025 to 2026)*: RNNs with missing wearable data (AAAI student abstract), transfer learning from clinical PSG to wearables (BIOSTEC 2026), pain localization (ACII 2026), CEBRA embeddings of biosignals.
  6. *Brain/MINDS 2.0 and data infrastructure*: marmoset connectivity resource (PLoS Biol 2023), MRI database (Sci Data 2023), graph-based in-memory workflow library (2026).
  7. *Applied ML breadth*: exoplanet mass estimation on incomplete datasets (arXiv 2024), insect micro-CT segmentation with deep learning (2023), numerical data imputation (arXiv 2023).
- **Unit funding projects:** Unified Theory of Prediction and Action (2023-28), Brain/MINDS 2.0 (2024-30), Fugaku Whole Brain Data Assimilation (2023-26), Optical Quantum Computing (2026-31).
- **Why it fits:** drone navigation as perception-planning-control, edge-model deployment, and your Space Apps work as a sequential-decision problem. His recent wearable and time-series work is a 2025 to 2026 direction that matches your sensor-data projects.
- **READ first:** [Habits and goals in synergy](https://arxiv.org/abs/2304.05008), the [curious robots preprint](https://arxiv.org/abs/2510.05013), [Intrinsic rewards without harm from observational noise](https://arxiv.org/abs/2405.07473), the exoplanet mass paper [arXiv 2410.06922](https://arxiv.org/abs/2410.06922) (space and incomplete data, a bridge to Space Apps).

### 9.3 Hiroaki Kitano, Integrated Open Systems Unit
- **Profile:** Adjunct Professor at OIST. PhD Kyoto University, BA International Christian University. Senior Executive VP and CTO of Sony Group (2022 to now), CEO Sony AI (2020 to now), President Sony Computer Science Laboratories (2012 to now), President Systems Biology Institute.
- **Metrics (Scholar):** about 63,500 citations, h-index 99. Awards: AAAI Fellow 2021, IJCAI Computers and Thought 1993, Nature Mid-Career Mentoring Award 2009.
- **Themes:**
  1. *Systems biology foundations*: Systems Biology (Science 2002, about 6,000 citations), Biological Robustness (2004), Systems Biology Graphical Notation (2009), mTOR map (2010).
  2. *Robotics and AI history*: RoboCup initiative (1997), small humanoid projects (QRIO, PINO), 2026 Nature paper on an autonomous robot outplaying elite table tennis players (Sony AI).
  3. *AI for scientific discovery*: Nobel Turing Challenge (npj Syst Biol Appl 2021), generative closed-loop AI for fundamental science (Frontiers in AI 2026, arXiv 2023), Indo-Japan scientific discovery engine perspective (2026), Hakken: predicting future discoveries to fill knowledge gaps (arXiv 2026).
  4. *AI ethics and safety*: International AI Safety Report 2025 and 2026, Fair human-centric image dataset (Nature 2025), Stockholm declaration on AI ethics (Nature 2024).
  5. *Health, microbiome and toxicology AI*: gut virome, COVID-19 drug targets, DTox deep neural network for toxicogenomics.
- **Caveat:** his leadership roles are mainly at Sony. The OIST unit's day-to-day research is run by staff and visiting collaborators (multi-omics automation lab, microbiome platform). Check the unit's members page on [its OIST site](https://www.oist.jp/research/research-units/obu) to see who actually supervises interns.
- **Why it fits:** your LLM pipeline with deterministic validation maps onto "automated data-to-claim" pipelines. The closed-loop AI paper is the conceptual home for that.
- **READ first:** [Nobel Turing Challenge](https://www.nature.com/articles/s41540-021-00189-3), [The future of fundamental science led by generative closed-loop AI](https://arxiv.org/abs/2307.07522), [Hakken (arXiv 2609.04494)](https://arxiv.org/abs/2609.04494).

### 9.4 Greg J Stephens, Biological Physics Theory Unit
- **Profile:** Adjunct Associate Professor at OIST (2012 to now), tenured Associate Professor at Vrije Universiteit Amsterdam. PhD Physics, University of Maryland. Postdoc at Princeton (Lewis-Sigler) and Los Alamos. APS Fellow 2022.
- **Metrics (Scholar):** about 5,500 citations, h-index 28, 54 listed articles.
- **Themes:**
  1. *Behavior as dynamical system*: maximally predictive states (Chaos 2023), Markovian dynamics of *C. elegans* behavior across scales (PNAS 2024), the continuous complexity of *C. elegans* behavior (Nature Physics 2020).
  2. *Social behavior in zebrafish*: dynamics of dominance (PRX Life 2024), the fine-grained zebrafish interaction dataset (Scientific Data 2026), decomposing predictive information in social dynamics (bioRxiv 2025).
  3. *ML for behavioral data*: Deep Imputation for Skeleton data (DISK) (Nature Methods 2026, 10 citations), reservoir computing for ergodic properties (arXiv 2026), markerless tracking of a honey bee colony (Nat Commun 2021).
  4. *Open teaching material*: [Physics of Behavior Tutorials](https://github.com/oist/Physics-of-Behavior-Tutorials) (GitHub), which is a concrete way to get started before applying.
- **Why it fits:** pose and skeleton time series plus imputation is close to your drone vision and sensor work, and DISK is a good "ML engineering for science" story. His unit takes 1 intern in each window.
- **READ first:** [Deep Imputation for Skeleton data](https://www.nature.com/articles/s41592-025-02893-y) (Nature Methods; led by the Bozek lab with Stephens and Pereira as authors, code at bozeklab/DISK), the tutorials repo, and the zebrafish dataset paper.

### 9.5 Tomoki Fukai, Neural Coding and Brain Computing Unit (replaces Wang as slot 5)
- **Profile:** Professor at OIST. BSc, MSc, PhD Physics, Waseda (1980 to 1985). Earlier Tokai, Tamagawa, RIKEN Brain Science Institute (team leader and group director 2004 to 2019), Tokyo adjunct.
- **Metrics (Scholar):** 7,671 citations, h-index 49.
- **Themes (more AI-flavored than the unit page suggests):**
  1. *Associative memory and sequence models*: Simplicial Hopfield networks (arXiv 2023, 45 citations), associative memory inspires in-context learning with an attention residual stream (arXiv 2024), memory-specific EI balance mitigating catastrophic forgetting (bioRxiv 2025).
  2. *Few-shot and self-supervised learning in neurons*: transient boosting of backpropagation for few-shot temporal pattern learning (PLOS CB 2025), self-supervised learning of sequence patterns in single neurons.
  3. *Generative and predictive models*: generative model of the hippocampal formation with local learning rules (NeurIPS 2023), predictive learning rules and replay (eLife 2025), unified neural representation for spatial and conceptual computation (PNAS 2025).
  4. *Methods*: convSeq for pattern detection in spike data (arXiv 2024), unsupervised detection of cell assemblies with GNNs, simulation-based inference (bioRxiv 2025).
- **Why it fits better than Wang for an AI career:** he publishes at NeurIPS and on arXiv in ML, he has 2 slots in each window, and his non-neuro papers (Hopfield, in-context learning, GNN cell assemblies) are directly AI. The neuroscience gap is smaller than the materials gap.
- **READ first:** [Simplicial Hopfield networks](https://arxiv.org/abs/2305.05179), the NeurIPS 2023 generative hippocampus paper, and the 2025 PNAS unified representation paper.

### 9.6 Yifan Wang, Nano-Mechanics unit (moved to backup)
- **Profile:** Assistant Professor at OIST since 2026. Stanford M.S. Petroleum Engineering (2016), M.S. and Ph.D. Mechanical Engineering (2022), Stanford Energy Postdoctoral Fellow 2023 to 2026. BS Chemical Engineering, Tsinghua (2013). Awards: Juan C. Simo Thesis Award 2022, ME Rising Stars 2020.
- **Findable work (with Wei Cai, Stanford):** [Stress-dependent activation entropy in thermally activated cross-slip of dislocations](https://arxiv.org/abs/2303.06589) (PNAS 2023), [Activation entropy and anomalous flow stress in copper](https://arxiv.org/abs/2504.21246), jog-dragging and vacancy emission in nickel (Acta Mater. 2026, Scripta Mater. 2025), saddle-point searches in bcc iron (Phys. Rev. Materials 2022).
- **Honest read:** his own papers are dislocation physics and molecular dynamics. Machine learning is a *method* in the internship project (MLIPs), not the core of his publications. For an AI career he is the weakest of the five.

## 10. Updated final order (2026-10-13)

| Slot | Faculty | Apr 2027 slots | Change |
|---|---|---|---|
| 1 | **Makoto Yamada** | 1 | Same |
| 2 | **Kenji Doya** | 1 | Same |
| 3 | **Hiroaki Kitano** | 1 | Same, with the hosting-scientist caveat |
| 4 | **Greg Stephens** | 1 | Same |
| 5 | **Tomoki Fukai** | 2 | Swapped in for Yifan Wang |

Why: after reading the publication lists, Fukai's output (NeurIPS 2023, in-context learning, Hopfield networks, GNNs) is more AI than I credited, and Wang's published work is mechanics, with ML only in the intern project. Wang, Froese and Chakraborty (Mars angle) are the backups.

## 11. Hooks to Space Apps (new evidence)

<a id="Hooks"></a>
| Faculty | Item | Link to Martian Map |
|---|---|---|
| Yamada | Optimal transport for change detection on lidar point clouds (IGARSS 2023), implicit neural representation for change detection (WACV 2024) | Terrain and hazard change over time from elevation data. Alumnus at ESA. |
| Doya | Exoplanet mass estimation with ML on incomplete datasets (arXiv 2410.06922), numerical data imputation | Data with gaps, space-science framing. |
| Stephens | Deep imputation for skeleton data (Nature Methods 2026) | Missing-data handling for rover-like time series. |
| Kitano | Closed-loop AI for science, Hakken | AI-assisted scientific hypothesis and route planning. |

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
- [OIST faculty directory](https://www.oist.jp/research/faculty-members)
- Google Scholar profiles read 2026-10-13: [Yamada](https://scholar.google.com/citations?user=1cKNu1gAAAAJ), [Doya](https://scholar.google.com/citations?user=SHufeXQAAAAJ), [Kitano](https://scholar.google.com/citations?user=027fc-oAAAAJ), [Stephens](https://scholar.google.com/citations?user=ymNE0hAAAAAJ), [Fukai](https://scholar.google.com/citations?user=iO7jHc4AAAAJ)
- [MLDS members and intern alumni](https://www.oist.jp/research/research-units/mlds/members)
- [MLDS summer intern call](https://oist.mlds.jp/join-us/)
