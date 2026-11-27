---
title: Graph Theory 9-Day Exam Plan
tags:
  - graph-theory
  - exam-plan
course: CSE 817
---

# Graph Theory: 9-Day Exam Plan

## Source key

| Key | File | What it is |
|---|---|---|
| W | Intro.-to-Graph-Theory.pdf | Wilson, Introduction to Graph Theory (5th ed). Concepts. `s` = solution given in book |
| VS | Graph_Theory_Complex_Networks.pdf | van Steen, Graph Theory and Complex Networks. Concepts |
| VS-Q | mainexer.pdf | van Steen problem set, Q1 to Q152 (chapters 2 to 6) |
| N | networks-2nd-ed...pdf | Newman, Networks (2nd ed). Required reading for random graphs and networks |
| N-ex | same as N | End-of-chapter exercises in Newman |
| PP | practice-problems.pdf | Outline: 87 problems in 14 sections, with hints |
| PPN | practice-problems-Network.pdf | Hints for sections 13 and 14 (problems 77 to 87) |
| NX | networkx-notes.pdf | Python lab notes. Run the examples to check theory |
| Q2018 | Graph Theory Question 2018.pdf | Past paper, used as the exam pattern |

## Exam shape (from Q2018)

- Two sections, A and B. Answer 3 questions from each section, 4 hours.
- Each section has 4 questions. Most parts are proofs, definitions and short theorem statements.
- Confirm whether this year's paper has the same format.

## How every section is built

Each section gets the same three items, in this order:

1. **Concept (book):** read the book section first.
2. **Book exercises:** solve the listed exercises from the same chapter.
3. **Outline + notes:** solve the PP problems, then check numerically with the NX notes where listed.

Then close the book and explain the section from memory. If you cannot, reread the concept item only.

## Overview

| Day | Sections | Outline problems | Focus |
|---|---|---|---|
| 1 | 1, 2 (part A) | PP 1 to 10 | Graph basics, degrees, handshake |
| 2 | 2 (part B), 3 | PP 11 to 21 | Distance, diameter, bipartite graphs |
| 3 | 4, 5, 6 | PP 22 to 34 | Matrices, digraphs, shortest and critical paths |
| 4 | 7, 8 | PP 35 to 48 | Trees, rooted trees, weighing and decision trees |
| 5 | 9, 10 | PP 49 to 60 | Euler, Hamilton, planar graphs |
| 6 | 11, 12 | PP 61 to 73 | Colouring, Hall, Menger, flows |
| 7 | 13, 14 | PP 74 to 87 | Spectra and random graphs |
| 8 | Revision | none new | Rebuild sections 1 to 7 from memory, then 2018 Section A under timed, no-notes conditions |
| 9 | Revision | none new | Rebuild sections 8 to 14 from memory, then 2018 Section B under timed, no-notes conditions |

Day 7 is the heaviest. If you slip, cut the stars first: problems marked with three stars (14, 16, 47, 53, 79, 86, 87) can be left as stretch.

---

## Day 1: Foundations

### Section 1: Modelling with graphs (PP 1 to 4)
- **Concept:** W 1.1 (definitions), W 1.4 (three puzzles). Idea: state graphs and BFS for shortest paths (PP background).
- **Book exercises:** W 1.47s (eight circles), 1.48s (gathering of five), 1.49s (four cubes).
- **Outline + notes:** PP 1 to 4. For PP 1, draw the allowable state graph and find both 7-crossing solutions. PP 4 is a directed state graph (water jugs).
- **Done when:** you can draw the PP 1 state graph and explain why a path solves it.

### Section 2: Degrees, paths and distance (PP 5 to 16), part A: PP 5 to 10
- **Concept:** W 1.1 (degree, handshake lemma), VS 2.1 (formalities), VS 2.3 (connectivity).
- **Book exercises:** W 1.11s (degree sequences), W 1.16s (subgraphs), VS-Q 4, 5, 6 (handshake, same-degree pigeonhole, party handshakes).
- **Outline + notes:** PP 5 (density), 6, 7, 8 (same-degree pigeonhole), 9 (n vertices, n edges), 10 (paths of length 2 and degree sum).
- **Done when:** you can prove PP 8(a) and PP 10(b) without hints.

---

## Day 2: Distance and bipartite graphs

### Section 2 (continued): PP 11 to 16
- **Concept:** W 2.1 (connectivity, distance, diameter).
- **Book exercises:** W 2.14s (König's lemma, infinite star), VS-Q 21, 22 (shortest path distance).
- **Outline + notes:** PP 11 (edge bound forces connectivity), 12 (Ramsey-type triangle argument), 13 (long paths), 14 (two longest paths share a vertex, stretch), 15 (diameter at most 2), 16 (diameter of complement, stretch). NX section 5 (distances): run the diameter checks for PP 15 and 16.
- **Done when:** you can state and prove the diameter bound in PP 15(a).

### Section 3: Bipartite graphs (PP 17 to 21)
- **Concept:** W 1.2 (bipartite and complete bipartite graphs), VS 2.1 (bipartite part).
- **Book exercises:** W 1.26s (regular and bipartite graphs in the table), W 1.27s (edge counts), VS-Q 7 (components bipartite), 8 (complement of bipartite), 40 (regular bipartite sides equal), 42 (maximum edges of bipartite graph), 49 (subgraph of bipartite is bipartite).
- **Outline:** PP 17 (condition on a and d), 18 (K3 and bipartite), 19 (n^2/4 edges), 20 (Mantel's theorem, not in books, use hints), 21 (odd cycles and bipartition).
- **Done when:** you can prove PP 19 and state the bipartite characterisation.

---

## Day 3: Matrices, digraphs and paths

### Section 4: Graphs and matrices (PP 22 to 27)
- **Concept:** VS 2.2 (graph representations), N 6.1 to 6.2 (adjacency matrix).
- **Book exercises:** W 1.20s (adjacency and incidence matrices), W 1.41s (digraph adjacency matrix), VS-Q 1 (adjacency matrices), 2 (two graphs), 3 (complements), N-ex 6.4 (A and the all-ones vector), 6.5 (undirected identities).
- **Outline:** PP 22 (walks counted by powers of A), 23 (bipartite block form), 24 (adjacency matrix properties), 25 (B_k walk counts), 26 (permutation matrices), 27 (incidence matrices).
- **Done when:** you can prove PP 22(a) by induction and explain PP 23.

### Section 5: Directed graphs and tournaments (PP 28 to 31)
- **Concept:** W 1.3 (digraphs), VS 3.1 (directed graphs), W 2.2 (Eulerian digraphs, strong connectivity).
- **Book exercises:** W 1.35s, 1.37s, 1.39s (digraph vertex and arc sets, handshake for digraphs), W 2.22s (Eulerian trail in tournament), W 2.35s (Hamiltonian cycle in tournament).
- **Outline + notes:** PP 28 (orientations), 29 (strong connectivity true or false), 30 (tournaments and A + A^T), 31 (transitive tournaments).
- **Also:** VS-Q 67 (orientations of K_n), 68 (out-degree sum), 79 (strong connectivity characterisation).
- **Done when:** you can prove PP 31 (transitive tournament) and explain why a tournament has a Hamiltonian path.

### Section 6: Scheduling, paths in directed networks (PP 32 to 34)
- **Concept:** W 2.4 (applications: shortest path, critical path, travelling salesman), VS 3.2 (weighted graphs).
- **Book exercises:** W 2.36s (shortest path algorithm), W 2.39s (latest times, critical path), W 2.42s (travelling salesman), VS-Q 60 (Dijkstra label sets), 61 (Dijkstra from v4).
- **Outline:** PP 32 (engine part, shortest path with states), 33 (fixed plus variable cost), 34 (exam-night schedule as critical path).
- **Done when:** you can run Dijkstra and critical path by hand on a small weighted digraph.

---

## Day 4: Trees and rooted trees

### Section 7: Trees (PP 35 to 41)
- **Concept:** W 3.1 (properties of trees), W 3.2 (counting trees, Cayley's formula), VS 5.1 to 5.3 (spanning trees).
- **Book exercises:** W 3.12s (labelled trees on five vertices), 3.14s (alkanes), 3.15s (Cayley's first proof), 3.18s (spanning trees of K_{2,s}), 3.20s (greedy minimum spanning tree), 3.25s (BFS and DFS on a tree). VS-Q 117 (n vertices, n-1 edges), 119 (unique path), 122 (trees are bipartite), 124 (connected iff spanning tree), 126 (two leaves).
- **Notes:** NX section 4 (trees and connectivity): check Cayley's formula for small n in Python.
- **Outline:** PP 35 (tree characterisation via degree sum), 36 (unique path), 37 (faulty induction, find the error), 38 (bridges), 39 (complete bipartite trees), 40 (Cayley), 41 (matrix-tree theorem, stretch).
- **Done when:** you can prove PP 35 and PP 36 and name the error in PP 37.

### Section 8: Rooted trees and decision trees (PP 42 to 48)
- **Concept:** VS 5.4 (sink trees and routing). Full binary trees and induction on height: 2018 A-1(b) pattern. Decision trees and weighing: not in the books. Use PP background and hints only.
- **Book exercises:** VS-Q 128 (odd vertices in a binary tree), 129 (terminal vertices), 134 (degree-3 trees), 136 (Dijkstra sink tree), 137 (edges of a sink tree).
- **Outline:** PP 42 (Fibonacci trees), 43 (B-trees), 44 (twelve coins, counting bound 3^w), 45 (four coins), 46 (four coins, all genuine case), 47 (eight coins, stretch), 48 (sorting four elements, comparison bound).
- **Done when:** you can prove the counting bound in PP 44 and 48 (k comparisons give at most 2^k outcomes).

---

## Day 5: Euler, Hamilton and planar graphs

### Section 9: Eulerian and Hamiltonian graphs (PP 49 to 53)
- **Concept:** W 2.2 (Eulerian), W 2.3 (Hamiltonian), VS 4.1 (Euler tours, Chinese postman), VS 4.2 (Hamilton cycles).
- **Book exercises:** W 2.15s (Eulerian or semi-Eulerian), 2.16s (table), 2.19s (odd vertices and trails), W 2.27s, 2.28s (Hamiltonian table), 2.33s (degree bound for Hamilton cycle). VS-Q 93 (Chinese postman with two odd vertices), 95 (Eulerian iff connected and even), 98 (Fleury's algorithm), 103 (K_n Eulerian), 106 (Hamilton cycle subset condition), 107 (degree bound), 112 (k-regular on 2k-1 vertices).
- **Outline:** PP 49 (Euler tour with even degrees), 50 (adjacency matrix and connectivity), 51 (Hamilton cycles in K_n, stretch), 52 (Dirac via extra vertex), 53 (diameter, girth, circumference, stretch).
- **2018 link:** B-1(a) (Euler tour and edge parity), A-2(d) (Hamiltonian K_5, K_{2,3}, octahedron, wheel W_5, Q_4).
- **Done when:** you can prove PP 49 and check the Hamiltonian status of K_{2,3} and the octahedron.

### Section 10: Planar graphs (PP 54 to 60)
- **Concept:** W 4.1 (planar graphs), W 4.2 (Euler's formula), W 4.3 (dual graphs), VS 2.4 (drawing graphs and planarity). N 6.9 (planar networks).
- **Book exercises:** W 4.13s (verify Euler's formula), 4.22s (dual of a graph), 4.26 (no plane graph with five mutually adjacent faces), 4.31 (bipartite dual has no odd cut). N-ex 6.9 (Kuratowski proof, K_{3,3} or K_5), 6.11 (planar Euler bound). VS-Q 55 (Euler formula proof), 56 (planar bound n >= 3), 57 (K_5 nonplanar), 58 (K_{3,3} nonplanar), 91 (planar graph has a vertex of degree at most 5).
- **Notes:** NX section 3 (planarity): run the planarity test on K_5 and K_{3,3}.
- **Outline:** PP 54 (planar bound with degrees), 55 (disconnected case), 56 (Euler bound with regions R), 57 (every region has degree at least 4), 58 (every region has degree at least 5), 59 (degree 5 or planar bound), 60 (at least two regions of degree at most 5).
- **2018 link:** B-2(c) (e <= 3n - 6 for planar graphs), B-3(a) (planarity via Euler), B-3(b) (draw W_5 and the octahedron as planar).
- **Done when:** you can prove e <= 3n - 6 from Euler's formula, and PP 58 and 60 without hints.

---

## Day 6: Colouring, Hall and flows

### Section 11: Colouring (PP 61 to 65)
- **Concept:** W 5.1 (vertex colouring), W 5.2 (chromatic polynomial), W 5.3 (colouring maps), W 5.5 (edge colouring, Vizing), VS 3.3 (colourings).
- **Book exercises:** W 5.12s, 5.16s (chromatic polynomials), 5.17s (map colouring), 5.20s (face colourings of Platonic solids), 5.23 (six-colour theorem for maps), 5.25s (chromatic index), 5.27s (chromatic index table), 5.28s (Vizing bounds for C_n, K_n, K_{r,s}), 5.31s (cubic Hamiltonian graphs have chromatic index 3). VS-Q 70 (bipartite iff chromatic number 2), 89 (time slots equal chromatic number), 90 (chromatic number at most max degree + 1), 92 (planar graph is 5-colourable).
- **Notes:** NX section 3 (colouring part): compute chromatic numbers for small graphs.
- **Outline:** PP 61 (planar with chromatic number 3), 62 (independence number bound), 63 (critical graphs), 64 (rectangles, stretch), 65 (art gallery, stretch).
- **2018 link:** A-4(a) (definitions of colouring, chromatic index, crossing number, genus), A-4(b) (Vizing bounds for C_n, K_n, K_{r,s}), A-4(c) (planar graph is 6-colourable, proof), B-2(b) (independence, clique and colouring of a given graph).
- **Done when:** you can state Vizing's bounds and prove planar 6-colourability.

### Section 12: Connectivity, matchings and flows (PP 66 to 73)
- **Concept:** W 6.1 (Hall's marriage theorem), W 6.2 (Menger's theorem), W 6.3 (network flows and max-flow min-cut, Ford-Fulkerson), VS 2.3 (connectivity), N 6.13 (independent paths and cut sets), N 8.7 (maximum flows and minimum cuts, read only).
- **Book exercises:** W 6.11s, 6.13s, 6.15s (Hall conditions and k-connectivity via Hall), W 6.18s (cuts in the network of Fig 6.16), W 6.22s (several sources and sinks). VS-Q 50 (kappa <= lambda <= delta), 51 (example with strict inequalities), 53 (Harary graph is k-connected). N-ex 6.10 (edge connectivity between A and B).
- **Outline:** PP 66 (disjoint paths, Menger-style), 67 (Hall's theorem applied to projects), 68 (bipartite matching bound), 69 (swap sides), 70 (perfect matching of K_{r,s}), 71 (Dirac theorem, stretch), 72 (cycles of degree 2), 73 (degree 3 connected graphs).
- **Bonus (not in outline):** 2018 A-2(b) asks you to extend an r x s Latin rectangle to a Latin square. That is a Hall's theorem argument, so use PP 67 and W 6.1.
- **2018 link:** A-3 (Menger and max-flow min-cut), B-3(c) (augmenting paths and residual capacity), B-4(a) (Ford-Fulkerson).
- **Done when:** you can state Menger's theorem and max-flow min-cut and run Ford-Fulkerson on a 6-node network.

---

## Day 7: Spectra and random graphs

### Section 13: Spectral graph theory (PP 74 to 79)
- **Concept:** N 6.14 (graph Laplacian). NX section 5 (spectra): run the eigenvalues of K_n, C_n and the Petersen graph. The Pan et al. spectral notes listed in PP are **not in this folder**.
- **Book exercises:** none in the provided books. Use N-ex 6.4 and 6.5 from Day 3.
- **Outline + hints:** PP 74 (closed walks and eigenvalues), 75 (spectra of K_n, K_{m,n}, C_n), 76 (bipartite spectrum symmetry), 77 (largest eigenvalue bounds, multiplicity), 78 (Laplacian quadratic form), 79 (algebraic connectivity, stretch). Hints for 77 to 79 are in PPN.
- **Done when:** you can find the spectrum of K_n from J - I and state that the Laplacian eigenvalue 0 has multiplicity equal to the number of components.

### Section 14: Random graphs and networks (PP 80 to 87)
- **Concept:** N 10.3 (degree distributions), N 11.1 to 11.7 (random graphs: mean degree, degree distribution, clustering, giant component, small components, path lengths). VS 7.1 to 7.4 (random networks, small worlds, scale-free). NX section 2 (random graphs): sample G(2000, 0.005) and compare with expectations.
- **Book exercises:** N-ex 11.1 (G(n,p) with mean degree c), 11.2 (mean degree and edges), 11.4 (large n), 11.5 (giant component), 11.6 (small component degrees). VS-Q 148 (vertices in an ER(n,p) graph), 150 (giant cluster of ER(2000, 0.015)).
- **Outline + hints:** PP 80 (expected edges and triangles), 81 (degree is approximately Poisson), 82 (clustering coefficient), 83 (expected number of short cycles), 84 (Erdos lower bound for Ramsey numbers), 85 (large bipartite subgraph by linearity), 86 (isolated vertices, second moment, stretch), 87 (giant component threshold, stretch). Hints for 80 to 87 are in PPN.
- **2018 link:** A-3(a) (expected number of K_k copies, probability of m edges, Poisson degree distribution), B-4(b) and (c) (phase transition and giant component size with mean degree c).
- **Done when:** you can compute the expected number of triangles in G(n, p) and state the phase transition at mean degree 1.

---

## Day 8: Revision, Section A

1. **Rebuild from memory:** for sections 1 to 7, write one-page recall sheets: definitions, key theorem, proof outline. Then check against the book.
2. **Timed paper:** 2018 Section A, answer 3 of 4 questions. No notes.
3. **Grade:** check against the concept items. Write down each weak result as a short list.
4. **Redo weak items:** reread the matching concept section and redo the outline problem with hints.

## Day 9: Revision, Section B

1. **Rebuild from memory:** sections 8 to 14 with recall sheets.
2. **Timed paper:** 2018 Section B, answer 3 of 4 questions. No notes.
3. **Grade and redo:** same as Day 8. Then stop and rest.

---

## Coverage check: 2018 paper to sections

| 2018 item | Topic | Section |
|---|---|---|
| A-1(a) | components, edges, inequality | 7 |
| A-1(b) | full binary tree induction | 8 |
| A-2(a) | walk, trail, vertex cover, orientable, weakly connected | 2, 5 |
| A-2(b) | Latin rectangle extension | 12 (bonus, not in outline) |
| A-2(c) | complement of K_{m,n}, Hamiltonian K_{m,n}, planar K_{m,n} | 3, 9, 10 |
| A-2(d) | Hamiltonian or semi-Hamiltonian: K_5, K_{2,3}, octahedron, W_5, Q_4 | 9 |
| A-3(a) | Erdos-Renyi expectations, Poisson degrees | 14 |
| A-3(b, c) | Menger's theorem, max-flow min-cut | 12 |
| A-4 | colouring, chromatic index, Vizing bounds, planar 6-colourable | 10, 11 |
| B-1 | Euler tour parity, subgraphs of K_{n,n}, degree sequence | 9, 3, 2 |
| B-2 | incidence vs adjacency, independence and clique, e <= 3n - 6 | 4, 11, 10 |
| B-3 | planarity via Euler, drawing W_5 and octahedron, augmenting paths | 10, 12 |
| B-4 | Ford-Fulkerson, phase transition, giant component | 12, 14 |

## If you fall behind

1. Keep the three-item structure for every section you do.
2. Cut stars first: skip problems marked three stars and read their hints.
3. Never skip sections 9 to 12 and 14. They carry most of the 2018 marks.
4. Do not start any new section after the first pass of Day 7. Use the rest of that day for recall.
