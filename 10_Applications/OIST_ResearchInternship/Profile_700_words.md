---
title: OIST Profile Statement (about 700 words)
tags:
  - applications
  - oist
date: 2026-10-13
---

# Profile statement (about 700 words)

> [[_application|← Faculty matching]] · [[Statements|700-character faculty statements]] · [[Faculty_Roster]]

Every claim below was checked against the repository code and docs on 2026-10-13, not the READMEs alone. The OIST faculty field itself caps at 700 **characters**, so this longer text is for a statement of purpose, a cover email, or any field that allows more.

I am an undergraduate computer scientist at the University of Chittagong who builds machine learning systems end to end and tests them the way a researcher would. Everything below comes from the code itself, not the summaries.

**Rigorous machine learning.** In the REACT 2026 Datathon I built a fraud-ranking model for 262,648 blind, forward-in-time transactions: 160 behavioural features from 13 raw columns, a dual-horizon LightGBM plus a tabular ResNet, and neighbour-score propagation. It reached 0.565 PR-AUC, 3.4 times the raw-column baseline, and finished as champion. The repository holds 34 Kaggle experiment kernels and a log of rejected ideas. The decision I am proudest of is a deletion: forward-looking window features gave my largest single gain (+0.024 PR-AUC), but they broke the strictly-past rule, so I removed them and added a test that fails the build if any feature touches the future. I track drift with population stability indices, and the whole pipeline is a single-seed, CPU-only, fifteen-minute script using no external data or pretrained models, so anyone can rerun it. I write lessons down so the reasoning outlives the run.

**Experimental robotics.** My IEEE-format paper studies GPS-denied quadrotor navigation in PyBullet. I implemented the occupancy grid, A* and RRT* planners, range-sensor perception and cascaded PID tracking, then ran 60 controlled trials across three obstacle densities. The honest result was that, at ten trials per condition, success rate and clearance showed no stable ranking between planners. Only A*'s roughly 30-fold latency advantage replicated, and I reported the rest as a limitation of statistical power, not as a finding.

**Language-model systems under constraints.** For Nascenia's Bengali medical-dialogue hackathon I fine-tuned Qwen with LoRA on Kaggle's free tier and discovered that a 200-token generation cap limited outputs to 31 percent of reference length, which capped achievable Token-F1 near 0.47 whatever the model. Fixing measured defects before tuning is a habit I trust. My scraper pipeline cascades five LLM providers, validates every extracted number against the source text, and ships with a written audit of its own errors: 19 of 20 sampled rows had a fault, which directed the next iteration. Atomic writes and resume-by-default batching mean a long run survives failure without silent loss.

**Production-scale engineering.** Livora, my healthcare platform (862 commits), spans 39 data models, 45 services and 100 migrations. It ingests DICOM, FHIR, HL7 and ASTM, encrypts national identifiers with AES-256-GCM, and wraps a patient-scoped retrieval assistant in input guards, output validators, an LLM judge and safety evaluation tests. It won the JnU AI and IT Fest Brainchild 2.0 and placed second at the ITBI Startup Pitch Fest.

**Systems depth.** I wrote a compiler from lexer to assembly, with semantic analysis, three-address code, constant folding and dead-code elimination, benchmarked on inputs up to 50,000 terms, and a multitasking operating system for the ESP32 on FreeRTOS. My NASA Space Apps project, Martian Map, joins NASA, USGS and IAU data into slope-constrained routing, rover panoramas and a terrain classifier trained on AI4Mars labels, backed by 182 automated tests and a public disclosure of where AI tools wrote code. In every project I leave behind tests, a written rationale and a reproducible command, because I want others to be able to challenge my results. Livora alone carries more than four hundred server test cases.

**Edge intelligence and hardware.** AgroEdge AI is a precision-agriculture stack I built from data pipeline to Raspberry Pi inference: schema-validated ingestion, irrigation-model training against a fixed validation set so successive versions are compared like for like, and a ThingSpeak-connected dashboard. Earlier I built ResCris, an ESP32 and LoRa emergency network that works without internet, which taught me to design for failure first.

**Communication and leadership.** I have taught what I build: I ran an AI training workshop for practising surgeons, pitched Livora to startup juries, and earned eight competition placings, including first place in robot soccer and a Bangabandhu Innovation Grant finalist spot. I write documentation as I work, which is why my repositories can be audited.

I work this way on purpose: assumptions are tested, negative results are recorded, and claims carry their sample sizes. I want a lab where that habit meets hard questions, and I would arrive ready to read widely, implement carefully and report honestly.

## Evidence map (where each claim lives)

| Claim | Where to verify |
|---|---|
| 262,648 blind transactions, 160 features, LightGBM + ResNet, neighbour propagation | `react-2026-datathon/README.md`, `kaggle_final/react_final.py` |
| Forward features gave +0.024 and were deleted; build-failing guard | `react-2026-datathon/docs/LESSONS.md`, `scripts/test_compliance.py` |
| 34 Kaggle experiment kernels | `react-2026-datathon/kaggle_*` (34 folders, each a full pipeline run with one changed idea); 14 numbered local scripts in `scripts/`; rejected ideas and score history in `STATUS.md` |
| 60 trials, A* vs RRT*, limitation on statistical power | `Drone_Project/paper/main.tex` abstract, `sim/results/sweep_results.csv` |
| 200-token cap, 31% of reference length, F1 ceiling 0.47 | `Nascenia_AI_Hackathon/TRAINING_NOTES.md` |
| 19 of 20 rows had a fault | `scraper-pipeline/Accuracy_Audit_Manual_Verification.txt` |
| 862 commits, 39 models, 45 services, 100 migrations, AES-256-GCM, RAG guards | `Healthcare_WebApp/server/` (models, services, migrations, tests) |
| Compiler passes and 50,000-term benchmark | `MiniCompiler/MiniCompiler/codegen.c`, `testcases/bench/results.txt` |
| 182 tests, AI4Mars classifier, AI-use disclosure | `Nasa-Space-Apps-Challenge-2026-Team-Protikriti/README.md`, `docs/AI_USE.md` |

## Things to fix or be ready for
- **CV vs paper:** the CV says the drone uses "only onboard depth-camera vision". The paper's abstract says ToF and LiDAR rangefinders with classical, non-learned sensing. Align the CV to the paper before sending.
- **Authorship:** several repos (Drone, Datathon, Martian Map, Livora) were built with Claude Code, and Martian Map's `docs/AI_USE.md` says AI wrote first drafts of most code. Be ready to explain what you designed, decided and verified.
- **Martian Map is a team project**, but every commit in the repo is yours. Name the team and say what each member did.
- **Hackathon score:** the Nascenia result was 0.524 against top teams at 0.85 to 0.90. The statement sells the debugging method, not the score.
- **Public repo hygiene:** AgroEdge AI has a committed `.venv`, and Drone_Project commits assistant history files and large meshes. Tidy before reviewers browse.
