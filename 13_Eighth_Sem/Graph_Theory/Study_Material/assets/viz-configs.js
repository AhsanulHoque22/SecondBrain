/* Step-by-step data for every interactive figure in the Section pages.
   Each entry is read by viz.js. Edit the data here, not the renderer. */
window.VIZ_CONFIGS = (function () {

  /* ---------- Section 1: state graph of PP 1 (wolf, goat, cabbage) ---------- */
  var pp1Nodes = [
    { id: 'S1',  x: 50,  y: 200, label: 'S1',  sub: 'FWGC | nothing', subDy: 40 },
    { id: 'S10', x: 130, y: 200, label: 'S10', sub: 'WC | FG' },
    { id: 'S3',  x: 210, y: 200, label: 'S3',  sub: 'FWC | G' },
    { id: 'S9',  x: 290, y: 110, label: 'S9',  sub: 'C | FWG' },
    { id: 'S7',  x: 290, y: 290, label: 'S7',  sub: 'W | FGC' },
    { id: 'S2',  x: 370, y: 110, label: 'S2',  sub: 'FGC | W' },
    { id: 'S4',  x: 370, y: 290, label: 'S4',  sub: 'FWG | C' },
    { id: 'S8',  x: 450, y: 200, label: 'S8',  sub: 'G | FWC' },
    { id: 'S5',  x: 530, y: 200, label: 'S5',  sub: 'FG | WC' },
    { id: 'S6',  x: 610, y: 200, label: 'S6',  sub: 'nothing | FWGC' }
  ];
  var pp1Edges = [
    { id: 'A', a: 'S1',  b: 'S10' }, { id: 'B', a: 'S10', b: 'S3' },
    { id: 'C', a: 'S3',  b: 'S9' },  { id: 'D', a: 'S3',  b: 'S7' },
    { id: 'E', a: 'S9',  b: 'S2' },  { id: 'F', a: 'S7',  b: 'S4' },
    { id: 'G', a: 'S2',  b: 'S8' },  { id: 'H', a: 'S4',  b: 'S8' },
    { id: 'I', a: 'S8',  b: 'S5' },  { id: 'J', a: 'S5',  b: 'S6' }
  ];
  var allPP1 = pp1Edges.map(function (e) { return e.id; });

  // Build a step list that walks one path (edge ids) through the state graph.
  function walk(name, path, nodeSeq, texts) {
    var steps = [{
      show: [], hl: [], hn: { S1: 'start', S6: 'goal', S10: '' },
      text: texts[0]
    }];
    path.forEach(function (eid, k) {
      var hn = { S1: 'start', S6: 'goal' };
      hn[nodeSeq[k + 1]] = 'cur';
      steps.push({
        show: path.slice(0, k + 1), hl: [eid], hn: hn, text: texts[k + 1]
      });
    });
    return { kind: 'graph', label: name, w: 680, h: 340, nodes: pp1Nodes, edges: pp1Edges, steps: steps };
  }

  var sol1Path = ['A', 'B', 'D', 'F', 'H', 'I', 'J'];
  var sol1Nodes = ['S1', 'S10', 'S3', 'S7', 'S4', 'S8', 'S5', 'S6'];
  var sol1Texts = [
    'Start. The farmer, wolf, goat and cabbage are all on the first shore.',
    'Crossing 1: the farmer takes the <b>goat</b> across. The wolf and cabbage stay together on the first shore, which is safe.',
    'Crossing 2: the farmer rows back <b>alone</b>.',
    'Crossing 3: the farmer takes the <b>cabbage</b> across. The wolf is alone on the first shore, which is safe.',
    'Crossing 4: the farmer brings the <b>goat</b> back. The cabbage is alone on the second shore, which is safe.',
    'Crossing 5: the farmer takes the <b>wolf</b> across. The goat is alone on the first shore, which is safe.',
    'Crossing 6: the farmer rows back <b>alone</b>, leaving the wolf and cabbage on the second shore.',
    'Crossing 7: the farmer takes the <b>goat</b> across. Everything is on the second shore. Solved in 7 crossings.'
  ];

  var sol2Path = ['A', 'B', 'C', 'E', 'G', 'I', 'J'];
  var sol2Nodes = ['S1', 'S10', 'S3', 'S9', 'S2', 'S8', 'S5', 'S6'];
  var sol2Texts = [
    'Start. The farmer, wolf, goat and cabbage are all on the first shore.',
    'Crossing 1: the farmer takes the <b>goat</b> across.',
    'Crossing 2: the farmer rows back <b>alone</b>.',
    'Crossing 3: the farmer takes the <b>wolf</b> across. The cabbage is alone on the first shore, which is safe.',
    'Crossing 4: the farmer brings the <b>goat</b> back. The wolf is alone on the second shore, which is safe.',
    'Crossing 5: the farmer takes the <b>cabbage</b> across. The goat is alone on the first shore, which is safe.',
    'Crossing 6: the farmer rows back <b>alone</b>.',
    'Crossing 7: the farmer takes the <b>goat</b> across. Solved in 7 crossings. Its toll is 5 dollars, the same as solution 1.'
  ];

  /* PP 1 (b): the whole state graph, all ten edges */
  var pp1Graph = {
    kind: 'graph', label: 'State graph of PP 1', w: 680, h: 340,
    nodes: pp1Nodes, edges: pp1Edges,
    steps: [{ show: allPP1, hl: [], hn: { S1: 'start', S6: 'goal' },
      text: 'The ten allowable states are the vertices. The ten edges are the single trips. Use the buttons in the next two figures to walk the two solutions.' }]
  };

  /* ---------- Concept 1.4: breadth-first search on the same graph ---------- */
  var bfsDist = { S1: 0, S10: 1, S3: 2, S9: 3, S7: 3, S2: 4, S4: 4, S8: 5, S5: 6, S6: 7 };
  var bfsNodes = pp1Nodes.map(function (n) { return { id: n.id, x: n.x, y: n.y, label: n.label, sub: '' }; });
  var bfsTexts = [
    'Start at S1 and give it label 0.',
    'The only neighbour of S1 is S10, so S10 gets label 1.',
    'The only new neighbour of S10 is S3, so S3 gets label 2.',
    'S3 has two new neighbours, S9 and S7. Both get label 3.',
    'S9 gives S2 the label 4, and S7 gives S4 the label 4.',
    'S2 and S4 both lead to S8, which gets label 5.',
    'S8 gives S5 the label 6.',
    'S5 gives the goal S6 the label 7. The shortest path has 7 edges, so 7 crossings is the least.'
  ];
  var bfsSteps = [];
  for (var d = 0; d <= 7; d++) {
    (function (dd) {
      var show = [], hl = [], tag = {}, hn = {};
      pp1Edges.forEach(function (e) {
        var m = Math.max(bfsDist[e.a], bfsDist[e.b]);
        if (m <= dd) show.push(e.id);
        if (m === dd) hl.push(e.id);
      });
      pp1Nodes.forEach(function (n) {
        if (bfsDist[n.id] <= dd) tag[n.id] = 'label ' + bfsDist[n.id];
        if (bfsDist[n.id] === dd) hn[n.id] = 'cur';
      });
      bfsSteps.push({ show: show, hl: hl, tag: tag, hn: hn, text: bfsTexts[dd] });
    })(d);
  }
  var bfs = { kind: 'graph', label: 'Breadth-first search from S1', w: 680, h: 340, nodes: bfsNodes, edges: pp1Edges, steps: bfsSteps };

  /* ---------- Concept 1.1: simple graph, loop, multiple edges ---------- */
  var c11 = {
    kind: 'graph', label: 'Simple graph, loop and multiple edges', w: 300, h: 250,
    nodes: [
      { id: 'u', x: 150, y: 60, label: 'u' },
      { id: 'v', x: 70, y: 190, label: 'v' },
      { id: 'w', x: 230, y: 190, label: 'w' }
    ],
    edges: [
      { id: 'uv', a: 'u', b: 'v' }, { id: 'vw', a: 'v', b: 'w' }, { id: 'uw', a: 'u', b: 'w' },
      { id: 'lp', a: 'v', b: 'v', loop: true },
      { id: 'vw2', a: 'v', b: 'w', off: 34 }
    ],
    steps: [
      { show: ['uv', 'vw', 'uw'], hl: [], hn: {}, text: 'A <b>simple graph</b>: three vertices, one edge between each pair, no loops and no repeated edges.' },
      { show: ['uv', 'vw', 'uw', 'lp'], hl: ['lp'], hn: {}, text: 'Add a <b>loop</b>: an edge from v back to v. A simple graph does not allow loops, so this graph is no longer simple.' },
      { show: ['uv', 'vw', 'uw', 'lp', 'vw2'], hl: ['vw2'], hn: {}, text: 'Add a second edge between v and w. Two or more edges between the same pair are <b>multiple edges</b>.' }
    ]
  };

  /* ---------- Concept 1.3: arcs of a digraph ---------- */
  var c13 = {
    kind: 'graph', label: 'Arcs of a digraph', w: 320, h: 220, r: 20,
    nodes: [
      { id: 'X', x: 70, y: 130, label: 'X' },
      { id: 'Y', x: 250, y: 130, label: 'Y' }
    ],
    edges: [
      { id: 'xy', a: 'X', b: 'Y', dir: true },
      { id: 'yx', a: 'Y', b: 'X', dir: true, off: 40 }
    ],
    steps: [
      { show: ['xy'], hl: ['xy'], hn: {}, text: 'An <b>arc</b> has a direction. This is the arc from X to Y.' },
      { show: ['xy', 'yx'], hl: ['yx'], hn: {}, text: 'The arc from Y to X is a <b>different</b> arc. Arcs are one-way: a move that cannot be undone is a single arc.' }
    ]
  };

  /* ---------- Exercise 1.47: eight circles ---------- */
  var eightNodes = [
    { id: 'L',  x: 70,  y: 170, label: '', sub: 'L' },
    { id: 'TL', x: 170, y: 90,  label: '', sub: 'TL' },
    { id: 'TR', x: 330, y: 90,  label: '', sub: 'TR' },
    { id: 'R',  x: 430, y: 170, label: '', sub: 'R' },
    { id: 'ML', x: 210, y: 170, label: '', sub: 'ML' },
    { id: 'MR', x: 290, y: 170, label: '', sub: 'MR' },
    { id: 'BL', x: 170, y: 250, label: '', sub: 'BL' },
    { id: 'BR', x: 330, y: 250, label: '', sub: 'BR' }
  ];
  var eightEdges = [
    { id: 'e1', a: 'L', b: 'TL' }, { id: 'e2', a: 'L', b: 'BL' }, { id: 'e3', a: 'L', b: 'ML' },
    { id: 'e4', a: 'R', b: 'TR' }, { id: 'e5', a: 'R', b: 'BR' }, { id: 'e6', a: 'R', b: 'MR' },
    { id: 'e7', a: 'TL', b: 'TR' }, { id: 'e8', a: 'BL', b: 'BR' },
    { id: 'e9', a: 'TL', b: 'ML' }, { id: 'e10', a: 'TL', b: 'MR' },
    { id: 'e11', a: 'TR', b: 'ML' }, { id: 'e12', a: 'TR', b: 'MR' },
    { id: 'e13', a: 'BL', b: 'ML' }, { id: 'e14', a: 'BL', b: 'MR' },
    { id: 'e15', a: 'BR', b: 'ML' }, { id: 'e16', a: 'BR', b: 'MR' },
    { id: 'e17', a: 'ML', b: 'MR' }
  ];
  var allEight = eightEdges.map(function (e) { return e.id; });
  var placed = [];
  var eightSteps = [{ show: allEight, hl: [], hn: {}, label: {},
    text: 'Eight circles, drawn as a graph: two circles are joined when they touch. No letter may touch its alphabet neighbour. A and H are the easiest to place: each one can touch only one forbidden letter.' }];
  var eightOrder = [
    ['ML', 'A', 'A sits in the middle at ML. It cannot touch B, so B must go to a circle that is not joined to ML: only the outer right circle R is left.'],
    ['MR', 'H', 'H sits at MR. It cannot touch G, so G must go to a circle not joined to MR: the outer left circle L.'],
    ['R', 'B', 'B goes to R. R is not joined to A (at ML), so the rule holds for A.'],
    ['L', 'G', 'G goes to L. L is not joined to H (at MR), so the rule holds for H.'],
    ['TL', 'C', 'C goes to TL. C cannot touch B or D. TL is joined to L (G), ML (A) and MR (H), so C is safe.'],
    ['BR', 'F', 'F goes to BR. F cannot touch E or G. BR is joined to R (B), ML (A) and MR (H), so F is safe.'],
    ['TR', 'E', 'E goes to TR. E cannot touch D or F. TR is joined to R (B), TL (C), ML (A) and MR (H), so E is safe.'],
    ['BL', 'D', 'D goes to BL, the last circle. D cannot touch C or E. BL is joined to L (G), BR (F), ML (A) and MR (H). Solved: no two alphabet neighbours touch.']
  ];
  eightOrder.forEach(function (step) {
    placed.push(step);
    var lab = {}, hn = {};
    placed.forEach(function (p) { lab[p[0]] = p[1]; });
    hn[step[0]] = 'cur';
    eightSteps.push({ show: allEight, hl: [], hn: hn, label: lab, text: step[2] });
  });
  var eight = { kind: 'graph', label: 'Eight circles', w: 520, h: 300, nodes: eightNodes, edges: eightEdges, steps: eightSteps };

  /* ---------- Exercise 1.48: five people ---------- */
  var pentNodes = [
    { id: 'A', x: 150, y: 40,  label: 'A' }, { id: 'B', x: 255, y: 116, label: 'B' },
    { id: 'C', x: 215, y: 240, label: 'C' }, { id: 'D', x: 85,  y: 240, label: 'D' },
    { id: 'E', x: 45,  y: 116, label: 'E' }
  ];
  var pentEdges = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'DE', a: 'D', b: 'E' }, { id: 'EA', a: 'E', b: 'A' },
    { id: 'AC', a: 'A', b: 'C', dash: true }, { id: 'AD', a: 'A', b: 'D', dash: true },
    { id: 'BD', a: 'B', b: 'D', dash: true }, { id: 'BE', a: 'B', b: 'E', dash: true },
    { id: 'CE', a: 'C', b: 'E', dash: true }
  ];
  var solid = ['AB', 'BC', 'CD', 'DE', 'EA'];
  var dotted = ['AC', 'AD', 'BD', 'BE', 'CE'];
  var pent = {
    kind: 'graph', label: 'Five people in a circle', w: 300, h: 290,
    nodes: pentNodes, edges: pentEdges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Five people as five points. Each pair gets a colour: <b>solid</b> if they know each other, <b>dotted</b> if they are strangers.' },
      { show: solid, hl: solid, hn: {}, text: 'Put the five in a circle. Each person knows the two neighbours beside them: the solid edges form a 5-cycle.' },
      { show: solid.concat(dotted), hl: dotted, hn: {}, text: 'Every other pair is a stranger: the dotted edges form the star. Each person has two solid and two dotted edges.' },
      { show: solid.concat(dotted), hl: ['AB', 'BC', 'AC'], hn: { A: 'cur', B: 'cur', C: 'cur' },
        text: 'Test the triple A, B, C. A knows B and B knows C, but A and C are strangers. So it is neither a solid triangle nor a dotted triangle. Every triple of the five has this mix, so the gathering works.' }
    ]
  };

  /* ---------- Exercise 1.49: four cubes, a stacking that works ---------- */
  var cubeNodes = [
    { id: 'R', x: 70,  y: 70,  label: 'R' }, { id: 'B', x: 230, y: 70,  label: 'B' },
    { id: 'G', x: 70,  y: 200, label: 'G' }, { id: 'Y', x: 230, y: 200, label: 'Y' }
  ];
  var cubeEdges = [
    { id: 'e1', a: 'R', b: 'B', off: -30, group: 'g1' }, { id: 'e2', a: 'R', b: 'B', off: 30, group: 'g1' },
    { id: 'e3', a: 'G', b: 'Y', off: 30, group: 'g1' },  { id: 'e4', a: 'G', b: 'Y', off: -30, group: 'g1' },
    { id: 'e5', a: 'G', b: 'R', off: -30, group: 'g2' }, { id: 'e6', a: 'G', b: 'R', off: 30, group: 'g2' },
    { id: 'e7', a: 'Y', b: 'B', off: 30, group: 'g2' },  { id: 'e8', a: 'Y', b: 'B', off: -30, group: 'g2' }
  ];
  var cubeTexts = [
    'Each cube has three pairs of opposite faces. H1 takes one pair per cube for front and back, H2 takes a different pair for left and right. Start with cube 1 front and back: R and B.',
    'Cube 1, front and back: R and B. Draw it as one edge of H1.',
    'Cube 2, front and back: B and R. Now R and B each have degree 2 in H1.',
    'Cube 3, front and back: G and Y.',
    'Cube 4, front and back: G and Y. H1 is two double edges. Every colour has degree 2, so H1 is 2-regular.',
    'Now H2 with cube 1, left and right: G and R. It is a different edge from H1, so the two graphs share no edge.',
    'Cube 2, left and right: R and G.',
    'Cube 3, left and right: Y and B.',
    'Cube 4, left and right: Y and B. H2 is also two double edges, also 2-regular. The stack works: H1 gives front and back, H2 gives left and right.'
  ];
  var cubeSteps = [];
  var cubeShown = [];
  var cubeIds = ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8'];
  cubeTexts.forEach(function (t, k) {
    var hl = k === 0 ? [] : [cubeIds[k - 1]];
    if (k > 0) cubeShown.push(cubeIds[k - 1]);
    var step = { show: cubeShown.slice(), hl: hl, hn: {}, text: t };
    if (k === 4) step.deg = ['e1', 'e2', 'e3', 'e4'];
    if (k === 8) step.deg = ['e5', 'e6', 'e7', 'e8'];
    cubeSteps.push(step);
  });
  var cubes = { kind: 'graph', label: 'Cube graph H1 and H2', w: 300, h: 260, nodes: cubeNodes, edges: cubeEdges, steps: cubeSteps };

  /* ---------- Exercise 1.50: why the cubes of Fig 1.62 fail ---------- */
  var caseNodes = [
    { id: 'R', x: 70,  y: 70,  label: 'R' }, { id: 'B', x: 250, y: 70,  label: 'B' },
    { id: 'G', x: 70,  y: 200, label: 'G' }, { id: 'Y', x: 250, y: 200, label: 'Y' }
  ];
  var caseEdges = [
    { id: 'c1YR', a: 'R', b: 'Y', off: -26 }, { id: 'c2RY', a: 'R', b: 'Y', off: 26 },
    { id: 'c1GB', a: 'G', b: 'B', off: -26 }, { id: 'c2BG', a: 'G', b: 'B', off: 26 },
    { id: 'c1GR', a: 'G', b: 'R', off: -34 }, { id: 'c2GR', a: 'G', b: 'R' }, { id: 'c3RG', a: 'G', b: 'R', off: 34 },
    { id: 'c3YB', a: 'Y', b: 'B' }, { id: 'c4YG', a: 'Y', b: 'G' }, { id: 'c4BR', a: 'B', b: 'R' }
  ];
  var caseSteps = [
    { show: [], hl: [], hn: {}, cand: [], text: 'Cubes 3 and 4 have the same colour top and bottom (Y and Y, B and B). So only their side pairs can be used, and each of these cubes gives one edge to H1 and one to H2. There are four ways to split them. Try each one.' },
    { show: ['c3RG', 'c4YG'], hl: ['c3RG', 'c4YG'], hn: {}, deg: ['c3RG', 'c4YG'], text: '<b>Case 1.</b> H1 takes R and G from cube 3, and Y and G from cube 4. G now has degree 2, which is full.' },
    { show: ['c3RG', 'c4YG'], hl: ['c3RG', 'c4YG'], cand: ['c1YR', 'c2RY'], hn: { Y: 'bad' }, deg: ['c3RG', 'c4YG', 'c1YR', 'c2RY'], text: 'Cubes 1 and 2 must avoid G. The only edges left are Y and R (cube 1) and R and Y (cube 2). Y would reach degree 3. <b>Case 1 fails.</b>' },
    { show: ['c3RG', 'c4BR'], hl: ['c3RG', 'c4BR'], hn: {}, deg: ['c3RG', 'c4BR'], text: '<b>Case 2.</b> H1 takes R and G from cube 3, and B and R from cube 4. R is now full.' },
    { show: ['c3RG', 'c4BR', 'c1GB', 'c2BG'], hl: ['c3RG', 'c4BR'], cand: ['c1GB', 'c2BG'], hn: { B: 'bad' }, deg: ['c3RG', 'c4BR', 'c1GB', 'c2BG'], text: 'Cubes 1 and 2 must avoid R. Only G and B (cube 1) and B and G (cube 2) are left. B would reach degree 3. <b>Case 2 fails.</b>' },
    { show: ['c3YB', 'c4YG'], hl: ['c3YB', 'c4YG'], hn: {}, deg: ['c3YB', 'c4YG'], text: '<b>Case 3.</b> H1 takes Y and B from cube 3, and Y and G from cube 4. Y is now full.' },
    { show: ['c3YB', 'c4YG', 'c1GR', 'c2GR'], hl: ['c3YB', 'c4YG'], cand: ['c1GR', 'c2GR'], hn: { G: 'bad' }, deg: ['c3YB', 'c4YG', 'c1GR', 'c2GR'], text: 'Cubes 1 and 2 must avoid Y. Every edge they can still give touches G. In this example G reaches degree 3. <b>Case 3 fails.</b>' },
    { show: ['c3YB', 'c4BR'], hl: ['c3YB', 'c4BR'], hn: {}, deg: ['c3YB', 'c4BR'], text: '<b>Case 4.</b> H1 takes Y and B from cube 3, and B and R from cube 4. B is now full.' },
    { show: ['c3YB', 'c4BR', 'c1YR', 'c2GR'], hl: ['c3YB', 'c4BR'], cand: ['c1YR', 'c2GR'], hn: { R: 'bad' }, deg: ['c3YB', 'c4BR', 'c1YR', 'c2GR'], text: 'Cubes 1 and 2 must avoid B. Every edge they can still give touches R. In this example R reaches degree 3. <b>Case 4 fails.</b>' },
    { show: [], hl: [], hn: {}, text: 'All four cases fail. H1 can never be 2-regular, so the cubes of Fig 1.62 have <b>no stacking</b>. H2 is whatever edges remain, so checking H1 is enough.' }
  ];
  var caseAnalysis = { kind: 'graph', label: 'Case analysis for Fig 1.62', w: 320, h: 260, nodes: caseNodes, edges: caseEdges, steps: caseSteps };

  /* ---------- PP 2: jealous husbands (boat with two seats) ---------- */
  var pp2 = {
    kind: 'boat', label: 'Jealous husbands, five crossings',
    states: [
      { L: ['H1', 'H2', 'W1', 'W2'], R: [], boat: 'L' },
      { L: ['H2', 'W2'], R: ['H1', 'W1'], boat: 'R' },
      { L: ['H1', 'H2', 'W2'], R: ['W1'], boat: 'L' },
      { L: ['W2'], R: ['H1', 'H2', 'W1'], boat: 'R' },
      { L: ['H2', 'W2'], R: ['H1', 'W1'], boat: 'L' },
      { L: [], R: ['H1', 'H2', 'W1', 'W2'], boat: 'R' }
    ],
    texts: [
      'Start. Everyone is on the first shore, and the boat is there too.',
      'Crossing 1: H1 and W1 go across together. H1 is with his own wife, so the rule holds.',
      'Crossing 2: H1 rows back alone.',
      'Crossing 3: H1 and H2 go across. W1 is on the second shore with H2, but H1 is there too, so the rule holds.',
      'Crossing 4: H2 rows back alone.',
      'Crossing 5: H2 and W2 go across together. Everyone is on the second shore. Solved in five crossings.'
    ]
  };

  /* ---------- PP 3: three jealous wives (boat with two seats), 11 crossings ---------- */
  var pp3 = {
    kind: 'boat', label: 'Three jealous wives, eleven crossings',
    states: [
      { L: ['H1', 'H2', 'H3', 'W1', 'W2', 'W3'], R: [], boat: 'L' },
      { L: ['H3', 'W1', 'W2', 'W3'], R: ['H1', 'H2'], boat: 'R' },
      { L: ['H1', 'H3', 'W1', 'W2', 'W3'], R: ['H2'], boat: 'L' },
      { L: ['W1', 'W2', 'W3'], R: ['H1', 'H2', 'H3'], boat: 'R' },
      { L: ['H1', 'W1', 'W2', 'W3'], R: ['H2', 'H3'], boat: 'L' },
      { L: ['H1', 'W1'], R: ['H2', 'H3', 'W2', 'W3'], boat: 'R' },
      { L: ['H1', 'H2', 'W1', 'W2'], R: ['H3', 'W3'], boat: 'L' },
      { L: ['H1', 'H2'], R: ['H3', 'W1', 'W2', 'W3'], boat: 'R' },
      { L: ['H1', 'H2', 'H3'], R: ['W1', 'W2', 'W3'], boat: 'L' },
      { L: ['H3'], R: ['H1', 'H2', 'W1', 'W2', 'W3'], boat: 'R' },
      { L: ['H1', 'H3'], R: ['H2', 'W1', 'W2', 'W3'], boat: 'L' },
      { L: [], R: ['H1', 'H2', 'H3', 'W1', 'W2', 'W3'], boat: 'R' }
    ],
    texts: [
      'Start. All six are on the first shore.',
      'Crossing 1: H1 and H2 go across.',
      'Crossing 2: H1 rows back.',
      'Crossing 3: H1 and H3 go across.',
      'Crossing 4: H1 rows back.',
      'Crossing 5: W2 and W3 go across. H2 and H3 wait on the second shore with their own wives, so the rule holds.',
      'Crossing 6: H2 and W2 come back.',
      'Crossing 7: W1 and W2 go across.',
      'Crossing 8: H3 rows back.',
      'Crossing 9: H1 and H2 go across.',
      'Crossing 10: H1 rows back.',
      'Crossing 11: H1 and H3 go across. Everyone is on the second shore. Solved in eleven crossings, the least possible.'
    ]
  };

  /* ---------- PP 4: water jugs ---------- */
  var pp4 = {
    kind: 'jugs', label: 'Water jugs', caps: [3, 5],
    states: [[0, 0], [3, 0], [0, 3], [3, 3], [1, 5]],
    texts: [
      'Start. Both jugs are empty: state (0, 0).',
      'Fill the 3-gallon jug to the top: state (3, 0).',
      'Pour the 3-gallon jug into the 5-gallon jug. The 5-gallon jug takes all 3 gallons: state (0, 3).',
      'Fill the 3-gallon jug again: state (3, 3).',
      'Pour from the 3-gallon jug into the 5-gallon jug. It has room for 2 more (3 + 2 = 5), so 1 gallon stays behind: state (1, 5). Done.'
    ]
  };

  /* ================= Section 2: degrees, paths and distance ================= */

  /* handshake: add the edges one by one, watch the degrees and the running sum */
  var hexNodes = [
    { id: '1', x: 200, y: 40, label: '1' }, { id: '2', x: 295, y: 95, label: '2' },
    { id: '3', x: 295, y: 205, label: '3' }, { id: '4', x: 200, y: 260, label: '4' },
    { id: '5', x: 105, y: 205, label: '5' }, { id: '6', x: 105, y: 95, label: '6' }
  ];
  var hexEdges = [
    { id: 'a', a: '1', b: '2' }, { id: 'b', a: '2', b: '3' }, { id: 'c', a: '3', b: '4' },
    { id: 'd', a: '4', b: '5' }, { id: 'e', a: '5', b: '6' }, { id: 'f', a: '6', b: '1' },
    { id: 'g', a: '1', b: '4' }, { id: 'h', a: '2', b: '5' }
  ];
  var hexIds = hexEdges.map(function (e) { return e.id; });
  var hsteps = [];
  for (var k = 0; k <= hexIds.length; k++) {
    (function (kk) {
      var shown = hexIds.slice(0, kk);
      hsteps.push({
        show: shown, hl: kk ? [hexIds[kk - 1]] : [], hn: {}, deg: shown,
        text: kk === 0
          ? 'No edges yet: every degree is 0, and the sum of degrees is 0.'
          : 'Edge ' + kk + ' joins two vertices, so it adds 1 to each of their degrees. Sum of degrees after ' + kk + ' edges: <b>' + (2 * kk) + '</b>. Each edge is counted twice, so the sum is always twice the number of edges.'
      });
    })(k);
  }
  var hand = { kind: 'graph', label: 'Handshake lemma, edge by edge', w: 400, h: 300, nodes: hexNodes, edges: hexEdges, steps: hsteps };

  /* distance from A by BFS, and the eccentricity of A */
  var dNodes = [
    { id: 'A', x: 50, y: 150, label: 'A' }, { id: 'B', x: 150, y: 150, label: 'B' },
    { id: 'C', x: 250, y: 150, label: 'C' }, { id: 'D', x: 350, y: 150, label: 'D' },
    { id: 'E', x: 150, y: 50, label: 'E' }, { id: 'F', x: 250, y: 250, label: 'F' }
  ];
  var dEdges = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'BE', a: 'B', b: 'E' }, { id: 'CF', a: 'C', b: 'F' }, { id: 'DF', a: 'D', b: 'F' }
  ];
  var dDist = { A: 0, B: 1, E: 2, C: 2, D: 3, F: 3 };
  var dTexts = [
    'Start at A. Its distance from itself is 0.',
    'The neighbours of A are reached in 1 step: B is at distance 1.',
    'From B we reach C and E in 2 steps. Distance 2 for both.',
    'From C and F we reach D in 3 steps. Distance 3 for D and F.',
    'Nothing is left. The largest distance from A is 3, so the <b>eccentricity</b> of A is 3.'
  ];
  var dsteps = [];
  for (var d2 = 0; d2 <= 3; d2++) {
    (function (dd) {
      var show = [], hl = [], tag = {}, hn = {};
      dEdges.forEach(function (e) {
        var m = Math.max(dDist[e.a], dDist[e.b]);
        if (m <= dd) show.push(e.id);
        if (m === dd) hl.push(e.id);
      });
      dNodes.forEach(function (n) {
        if (dDist[n.id] <= dd) tag[n.id] = 'distance ' + dDist[n.id];
        if (dDist[n.id] === dd) hn[n.id] = 'cur';
      });
      dsteps.push({ show: show, hl: hl, tag: tag, hn: hn, text: dTexts[dd] });
    })(d2);
  }
  dsteps.push({ show: dEdges.map(function (e) { return e.id; }), hl: [], tag: { A: 'eccentricity 3' }, hn: { A: 'start' },
    text: dTexts[4] });
  var dist = { kind: 'graph', label: 'Distances from A', w: 400, h: 300, nodes: dNodes, edges: dEdges, steps: dsteps };

  /* PP 15: the circulant graph C7(1,2): every vertex has degree 4, and any two vertices are at distance at most 2 */
  var heptNodes = [];
  for (var i7 = 0; i7 < 7; i7++) {
    var ang = -Math.PI / 2 + 2 * Math.PI * i7 / 7;
    heptNodes.push({ id: String(i7), x: Math.round(200 + 120 * Math.cos(ang)), y: Math.round(160 + 120 * Math.sin(ang)), label: String(i7) });
  }
  var heptEdges = [], heptAll = [];
  for (var j7 = 0; j7 < 7; j7++) {
    heptEdges.push({ id: 'e' + j7, a: String(j7), b: String((j7 + 1) % 7) });
    heptEdges.push({ id: 'f' + j7, a: String(j7), b: String((j7 + 2) % 7) });
  }
  heptEdges.forEach(function (e) { heptAll.push(e.id); });
  var pp15 = {
    kind: 'graph', label: 'Circulant graph on seven vertices', w: 400, h: 330, nodes: heptNodes, edges: heptEdges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Seven vertices. Each vertex is joined to the two vertices on either side of it on the circle, and to the two vertices after those. Every vertex has degree 4, which is at least (7 - 1) / 2 = 3.' },
      { show: heptAll, hl: ['e0', 'e6', 'f0', 'f5'], hn: { 0: 'cur' }, text: 'Vertex 0 has four neighbours: 1, 2, 5 and 6.' },
      { show: heptAll, hl: [], hn: { 0: 'start', 3: 'goal' }, text: 'Take 0 and 3. They are not adjacent, so their distance is at least 2. The claim is that it is exactly 2.' },
      { show: heptAll, hl: ['e0', 'f1'], hn: { 0: 'start', 3: 'goal', 1: 'cur' }, text: 'Vertex 1 is a neighbour of both 0 and 3, so the path 0 to 1 to 3 has length 2. The degree bound forces a common neighbour for every non-adjacent pair, so the diameter is at most 2.' }
    ]
  };

  /* Concept 2.4: a graph's maximum possible edges and the sum of degrees for a few families */
  /* ================= Chapter 0 exercises (Wilson) ================= */
  function stepsFrom(edges, texts, degFinal) {
    var ids = edges.map(function (e) { return e.id; });
    var out = [{ show: [], hl: [], hn: {}, deg: [], text: texts[0] }];
    ids.forEach(function (id, k) {
      out.push({ show: ids.slice(0, k + 1), hl: [id], hn: {}, deg: ids.slice(0, k + 1), text: texts[k + 1] });
    });
    return out;
  }

  /* 0.1 (i): Fig 0.3, degrees of P, Q, R, S, T */
  var f03Nodes = [
    { id: 'P', x: 60, y: 60, label: 'P' }, { id: 'Q', x: 240, y: 60, label: 'Q' },
    { id: 'R', x: 340, y: 150, label: 'R' }, { id: 'S', x: 240, y: 240, label: 'S' },
    { id: 'T', x: 60, y: 240, label: 'T' }
  ];
  var f03Edges = [
    { id: 'PQ', a: 'P', b: 'Q' }, { id: 'PT', a: 'P', b: 'T' }, { id: 'PS', a: 'P', b: 'S' },
    { id: 'QS', a: 'Q', b: 'S' }, { id: 'QT', a: 'Q', b: 'T' }, { id: 'QR', a: 'Q', b: 'R' },
    { id: 'ST', a: 'S', b: 'T' }, { id: 'SR', a: 'S', b: 'R' }
  ];
  var ex01i = { kind: 'graph', label: 'Fig 0.3', w: 400, h: 300, nodes: f03Nodes, edges: f03Edges,
    steps: stepsFrom(f03Edges, [
      'Fig 0.3: 5 vertices and 8 edges once all are drawn. Watch the degrees build up. Start with no edges.',
      'Edge PQ: P and Q each gain 1.',
      'Edge PT: P has degree 2 now.',
      'Edge PS: P has degree 3, as the book says. S gains 1.',
      'Edge QS: Q and S gain 1.',
      'Edge QT: Q has degree 3 so far.',
      'Edge QR: Q has degree 4, as the book says. R gains 1.',
      'Edge ST: S and T gain 1.',
      'Edge SR: S and R gain 1. Final degrees: P 3, Q 4, R 2, S 4, T 3. Sum 16 = 2 times 8 edges.'
    ]).map(function (s, k) { if (k === 8) s.deg = f03Edges.map(function (e) { return e.id; }); return s; }) };

  /* 0.1 (ii): Fig 0.14, a tree on six vertices with five edges */
  var f14Nodes = [
    { id: 'A', x: 60, y: 40, label: 'A' }, { id: 'B', x: 140, y: 40, label: 'B' }, { id: 'C', x: 220, y: 40, label: 'C' },
    { id: 'D', x: 100, y: 160, label: 'D' }, { id: 'E', x: 300, y: 160, label: 'E' }, { id: 'F', x: 160, y: 250, label: 'F' }
  ];
  var f14Edges = [
    { id: 'AD', a: 'A', b: 'D' }, { id: 'BD', a: 'B', b: 'D' }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'CE', a: 'C', b: 'E' }, { id: 'CF', a: 'C', b: 'F' }
  ];
  var ex01ii = { kind: 'graph', label: 'Fig 0.14, a tree', w: 360, h: 290, nodes: f14Nodes, edges: f14Edges,
    steps: stepsFrom(f14Edges, [
      'Fig 0.14: six vertices, and the tree has five edges (one fewer than the vertices).',
      'Edge AD: A and D are both ends.',
      'Edge BD: D now has two edges.',
      'Edge CD: D has degree 3.',
      'Edge CE: C has degree 2 so far.',
      'Edge CF: C has degree 3. Final degrees: A 1, B 1, C 3, D 3, E 1, F 1. Sum 10 = 2 times 5 edges.'
    ]).map(function (s, k) { if (k === 5) s.deg = f14Edges.map(function (e) { return e.id; }); return s; }) };

  /* 0.2: road system, Fig 0.15 */
  var f15Nodes = [
    { id: 'P', x: 60, y: 60, label: 'P' }, { id: 'Q', x: 200, y: 40, label: 'Q' }, { id: 'R', x: 340, y: 60, label: 'R' },
    { id: 'S', x: 120, y: 220, label: 'S' }, { id: 'T', x: 280, y: 220, label: 'T' }
  ];
  var f15Edges = [
    { id: 'PQ', a: 'P', b: 'Q' }, { id: 'QR', a: 'Q', b: 'R' }, { id: 'RT', a: 'R', b: 'T' },
    { id: 'TS', a: 'T', b: 'S' }, { id: 'SP', a: 'S', b: 'P' }, { id: 'QS', a: 'Q', b: 'S' }, { id: 'QT', a: 'Q', b: 'T' }
  ];
  var ex02 = { kind: 'graph', label: 'Fig 0.15, road system', w: 400, h: 290, nodes: f15Nodes, edges: f15Edges,
    steps: stepsFrom(f15Edges, [
      'Fig 0.15: junctions are vertices, roads are edges. Start with no roads drawn.',
      'Outer road PQ.',
      'Outer road QR.',
      'Outer road RT.',
      'Outer road TS.',
      'Outer road SP. The outer loop is now complete.',
      'Inner road QS.',
      'Inner road QT. Final: 5 vertices, 7 edges. Degrees P 2, Q 4, R 2, S 3, T 3. Sum 14 = 2 times 7.'
    ]).map(function (s, k) { if (k === 7) s.deg = f15Edges.map(function (e) { return e.id; }); return s; }) };

  /* 0.3: carbon skeletons of C4H10 (butane and isobutane); H atoms are the sub labels */
  var butNodes = [
    { id: 'C1', x: 60, y: 130, label: 'C', sub: 'CH3' }, { id: 'C2', x: 160, y: 130, label: 'C', sub: 'CH2' },
    { id: 'C3', x: 260, y: 130, label: 'C', sub: 'CH2' }, { id: 'C4', x: 360, y: 130, label: 'C', sub: 'CH3' }
  ];
  var butEdges = [
    { id: 'a', a: 'C1', b: 'C2' }, { id: 'b', a: 'C2', b: 'C3' }, { id: 'c', a: 'C3', b: 'C4' }
  ];
  var ex03a = { kind: 'graph', label: 'Butane skeleton', w: 420, h: 220, nodes: butNodes, edges: butEdges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'n-butane (C4H10): the four carbons form a path, and each carbon also carries hydrogens. The hydrogens are the leaves of the full tree.' },
      { show: ['a'], hl: ['a'], hn: {}, text: 'C1 to C2.' },
      { show: ['a', 'b'], hl: ['b'], hn: {}, text: 'C2 to C3.' },
      { show: ['a', 'b', 'c'], hl: ['c'], hn: {}, text: 'C3 to C4. The carbon skeleton is a tree with 4 vertices and 3 edges. C1 and C4 have 3 hydrogens each, C2 and C3 have 2.' }
    ] };

  var isoNodes = [
    { id: 'C0', x: 210, y: 120, label: 'C', sub: 'CH' }, { id: 'C1', x: 80, y: 60, label: 'C', sub: 'CH3' },
    { id: 'C2', x: 340, y: 60, label: 'C', sub: 'CH3' }, { id: 'C3', x: 210, y: 220, label: 'C', sub: 'CH3' }
  ];
  var isoEdges = [
    { id: 'x', a: 'C0', b: 'C1' }, { id: 'y', a: 'C0', b: 'C2' }, { id: 'z', a: 'C0', b: 'C3' }
  ];
  var ex03b = { kind: 'graph', label: 'Isobutane skeleton', w: 420, h: 280, nodes: isoNodes, edges: isoEdges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Isobutane (the other C4H10): a central carbon joined to three carbons, which gives a tree with a degree 3 vertex.' },
      { show: ['x'], hl: ['x'], hn: {}, text: 'The central carbon to the first outer carbon.' },
      { show: ['x', 'y'], hl: ['y'], hn: {}, text: 'The central carbon to the second outer carbon.' },
      { show: ['x', 'y', 'z'], hl: ['z'], hn: {}, text: 'The central carbon to the third outer carbon. Four carbons, three edges, one vertex of degree 3. This is a different tree from butane.' }
    ] };

  /* 0.4: family tree, Fig 0.17 */
  var famNodes = [
    { id: 'John', x: 210, y: 30, label: 'John' }, { id: 'Joe', x: 60, y: 110, label: 'Joe' },
    { id: 'Jean', x: 150, y: 110, label: 'Jean' }, { id: 'Jane', x: 240, y: 110, label: 'Jane' },
    { id: 'Jill', x: 340, y: 110, label: 'Jill' }, { id: 'Jenny', x: 60, y: 200, label: 'Jenny' },
    { id: 'Kenny', x: 150, y: 200, label: 'Kenny' }, { id: 'Bill', x: 300, y: 200, label: 'Bill' },
    { id: 'Ben', x: 380, y: 200, label: 'Ben' }
  ];
  var famEdges = [
    { id: 'JJoe', a: 'John', b: 'Joe' }, { id: 'JJean', a: 'John', b: 'Jean' }, { id: 'JJane', a: 'John', b: 'Jane' },
    { id: 'JJill', a: 'John', b: 'Jill' }, { id: 'JoeJenny', a: 'Joe', b: 'Jenny' }, { id: 'JeanKenny', a: 'Jean', b: 'Kenny' },
    { id: 'JillBill', a: 'Jill', b: 'Bill' }, { id: 'JillBen', a: 'Jill', b: 'Ben' }
  ];
  var ex04 = { kind: 'graph', label: 'Family tree', w: 440, h: 250, nodes: famNodes, edges: famEdges,
    steps: stepsFrom(famEdges, [
      'Fig 0.17: each person is a vertex and each parent-child link is an edge. The result is a tree: connected, with no cycles.',
      'John to Joe.', 'John to Jean.', 'John to Jane.', 'John to Jill.',
      'Joe to Jenny.', 'Jean to Kenny.', 'Jill to Bill.', 'Jill to Ben. Nine vertices, eight edges. The family tree is a tree.'
    ]) };

  /* 0.5: digraph of who likes whom */
  var likeNodes = [
    { id: 'John', x: 60, y: 60, label: 'John' }, { id: 'Joe', x: 60, y: 240, label: 'Joe' },
    { id: 'Jean', x: 220, y: 60, label: 'Jean' }, { id: 'Joan', x: 220, y: 240, label: 'Joan' },
    { id: 'Jane', x: 380, y: 150, label: 'Jane' }
  ];
  var likeEdges = [
    { id: 'jJoan', a: 'John', b: 'Joan', dir: true }, { id: 'jJean', a: 'John', b: 'Jean', dir: true },
    { id: 'jJane', a: 'John', b: 'Jane', dir: true }, { id: 'eJane', a: 'Joe', b: 'Jane', dir: true },
    { id: 'eJoan', a: 'Joe', b: 'Joan', dir: true }, { id: 'ljJoan', a: 'Jean', b: 'Joan', dir: true, off: 26 },
    { id: 'ljJean', a: 'Joan', b: 'Jean', dir: true, off: 26 }
  ];
  var ex05 = { kind: 'graph', label: 'Who likes whom', w: 440, h: 290, nodes: likeNodes, edges: likeEdges,
    steps: stepsFrom(likeEdges, [
      'Each arrow is an arc: "likes" goes from the person who likes to the person liked. Start with no arcs.',
      'John likes Joan.', 'John likes Jean.', 'John likes Jane.', 'Joe likes Jane.', 'Joe likes Joan.',
      'Jean likes Joan.', 'Joan likes Jean. Both arcs are present, so Jean and Joan like each other. Seven arcs in all.'
    ]) };

  /* 0.6: digraph of predators and prey */
  var preyNodes = [
    { id: 'snakes', x: 60, y: 60, label: 'snakes', sub: '' }, { id: 'frogs', x: 200, y: 60, label: 'frogs', sub: '' },
    { id: 'birds', x: 60, y: 230, label: 'birds', sub: '' }, { id: 'spiders', x: 200, y: 230, label: 'spiders', sub: '' },
    { id: 'insects', x: 340, y: 150, label: 'insects', sub: '' }, { id: 'snails', x: 340, y: 40, label: 'snails', sub: '' }
  ];
  var preyEdges = [
    { id: 'sf', a: 'snakes', b: 'frogs', dir: true }, { id: 'bs', a: 'birds', b: 'spiders', dir: true },
    { id: 'bi', a: 'birds', b: 'insects', dir: true }, { id: 'si', a: 'spiders', b: 'insects', dir: true },
    { id: 'fn', a: 'frogs', b: 'snails', dir: true }, { id: 'fs', a: 'frogs', b: 'spiders', dir: true },
    { id: 'fi', a: 'frogs', b: 'insects', dir: true }
  ];
  var ex06 = { kind: 'graph', label: 'Predators and prey', w: 420, h: 290, nodes: preyNodes, edges: preyEdges,
    steps: stepsFrom(preyEdges, [
      'Each arc goes from the predator to its prey. Start with no arcs.',
      'Snakes eat frogs.', 'Birds eat spiders.', 'Birds eat insects.', 'Spiders eat insects.',
      'Frogs eat snails.', 'Frogs eat spiders.', 'Frogs eat insects. Seven arcs, six vertices.'
    ]) };

  return {
    'ex01i': ex01i, 'ex01ii': ex01ii, 'ex02': ex02, 'ex03a': ex03a, 'ex03b': ex03b,
    'ex04': ex04, 'ex05': ex05, 'ex06': ex06,
  
    'c11': c11, 'c13': c13, 'bfs': bfs,
    's2-hand': hand, 's2-dist': dist, 's2-pp15': pp15,
    'pp1-graph': pp1Graph, 'pp1-sol1': walk('Solution 1 of PP 1', sol1Path, sol1Nodes, sol1Texts),
    'pp1-sol2': walk('Solution 2 of PP 1', sol2Path, sol2Nodes, sol2Texts),
    'eight': eight, 'pent': pent, 'cubes': cubes, 'case150': caseAnalysis,
    'pp2': pp2, 'pp3': pp3, 'pp4': pp4
  };
})();

/* ================= New-term examples (added for sections 1 and 2) ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  function allIds(edges) { return edges.map(function (e) { return e.id; }); }

  /* walk, path, cycle */
  var wN = [
    { id: 'A', x: 60, y: 120, label: 'A' }, { id: 'B', x: 180, y: 40, label: 'B' },
    { id: 'C', x: 300, y: 120, label: 'C' }, { id: 'D', x: 180, y: 210, label: 'D' }
  ];
  var wE = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' },
    { id: 'CD', a: 'C', b: 'D' }, { id: 'DA', a: 'D', b: 'A' }
  ];
  C.walkdemo = { kind: 'graph', label: 'Walk, path and cycle', w: 360, h: 260, nodes: wN, edges: wE, steps: [
    { show: [], hl: [], hn: {}, text: 'Example graph: four vertices A, B, C, D. A <b>walk</b> moves along edges one after another. Start with no edges highlighted.' },
    { show: ['AB'], hl: ['AB'], hn: { A: 'start' }, text: 'Walk step 1: go from A to B.' },
    { show: ['AB', 'BC'], hl: ['BC'], hn: { C: 'cur' }, text: 'Walk step 2: go from B to C.' },
    { show: ['AB', 'BC', 'CD', 'DA', 'AB'], hl: ['AB'], hn: {}, text: 'A walk may repeat. This walk goes A, B, C, D, A, B. The edge AB is used twice.' },
    { show: ['AB', 'BC', 'CD'], hl: ['CD'], hn: {}, text: 'A <b>path</b> never repeats a vertex. The path A, B, C, D visits each vertex once.' },
    { show: ['AB', 'BC', 'CD', 'DA'], hl: ['DA'], hn: {}, text: 'A <b>cycle</b> is a closed path. It is A, B, C, D, A. It starts and ends at A, and no other vertex repeats.' }
  ] };

  /* Eulerian walk on a bowtie (all degrees even) */
  var eN = [
    { id: 'Cn', x: 180, y: 130, label: 'C' }, { id: 'L1', x: 100, y: 60, label: 'L1' }, { id: 'L2', x: 100, y: 200, label: 'L2' },
    { id: 'R1', x: 260, y: 60, label: 'R1' }, { id: 'R2', x: 260, y: 200, label: 'R2' }
  ];
  var eE = [
    { id: 'e1', a: 'Cn', b: 'L1' }, { id: 'e2', a: 'L1', b: 'L2' }, { id: 'e3', a: 'L2', b: 'Cn' },
    { id: 'e4', a: 'Cn', b: 'R1' }, { id: 'e5', a: 'R1', b: 'R2' }, { id: 'e6', a: 'R2', b: 'Cn' }
  ];
  C.euler = { kind: 'graph', label: 'Eulerian walk', w: 360, h: 260, nodes: eN, edges: eE, steps: [
    { show: [], hl: [], hn: { Cn: 'start' }, text: 'Every vertex here has even degree. The walk must use each edge once and end where it started. The walk starts at C.' },
    { show: ['e1'], hl: ['e1'], hn: {}, text: 'Use edge C to L1.' },
    { show: ['e1', 'e2'], hl: ['e2'], hn: {}, text: 'Use edge L1 to L2.' },
    { show: ['e1', 'e2', 'e3'], hl: ['e3'], hn: {}, text: 'Use edge L2 to C. We are back at C.' },
    { show: ['e1', 'e2', 'e3', 'e4'], hl: ['e4'], hn: {}, text: 'Use edge C to R1.' },
    { show: ['e1', 'e2', 'e3', 'e4', 'e5'], hl: ['e5'], hn: {}, text: 'Use edge R1 to R2.' },
    { show: allIds(eE), hl: ['e6'], hn: { Cn: 'goal' }, text: 'Use edge R2 to C. Every edge was used once, and the walk ends at C. The walk is Eulerian.' }
  ] };

  /* Hamiltonian cycle on a five-vertex cycle */
  var hN = [];
  var hLabels = ['A', 'B', 'C', 'D', 'E'];
  var hPos = [[150, 40], [255, 116], [215, 240], [85, 240], [45, 116]];
  hLabels.forEach(function (l, i) { hN.push({ id: l, x: hPos[i][0], y: hPos[i][1], label: l }); });
  var hE = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'DE', a: 'D', b: 'E' }, { id: 'EA', a: 'E', b: 'A' }
  ];
  C.hamil = { kind: 'graph', label: 'Hamiltonian cycle', w: 300, h: 290, nodes: hN, edges: hE, steps: [
    { show: [], hl: [], hn: {}, text: 'Five vertices. A <b>Hamiltonian cycle</b> visits every vertex once and returns to the start.' },
    { show: ['AB', 'BC', 'CD', 'DE'], hl: ['DE'], hn: { A: 'start', E: 'cur' }, text: 'A path A, B, C, D, E visits every vertex. But it does not return to A, so it is not a cycle.' },
    { show: allIds(hE), hl: ['EA'], hn: { A: 'start', E: 'goal' }, text: 'Add the edge E to A. Now the walk is a cycle. It visits every vertex once, so it is Hamiltonian.' }
  ] };

  /* connected and disconnected */
  var cN = [
    { id: 'a', x: 70, y: 70, label: 'a' }, { id: 'b', x: 170, y: 70, label: 'b' }, { id: 'c', x: 120, y: 160, label: 'c' },
    { id: 'd', x: 260, y: 210, label: 'd' }, { id: 'e', x: 340, y: 110, label: 'e' }
  ];
  var cE = [
    { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'ca', a: 'c', b: 'a' }, { id: 'de', a: 'd', b: 'e' }
  ];
  C.connected = { kind: 'graph', label: 'Connected and disconnected', w: 380, h: 260, nodes: cN, edges: cE, steps: [
    { show: [], hl: [], hn: {}, text: 'Two pieces. The first piece is a, b and c. The second piece is d and e. Start with no edges.' },
    { show: ['ab', 'bc', 'ca'], hl: ['ca'], hn: {}, text: 'Inside the first piece, every pair is joined by a path. The first piece is connected.' },
    { show: ['ab', 'bc', 'ca', 'de'], hl: ['de'], hn: {}, text: 'The second piece is joined separately. No path joins a to d. So the whole graph is <b>disconnected</b>.' }
  ] };

  /* planar: K4 drawn with no crossings */
  var pN = [
    { id: 'A', x: 200, y: 40, label: 'A' }, { id: 'B', x: 80, y: 220, label: 'B' },
    { id: 'C', x: 320, y: 220, label: 'C' }, { id: 'D', x: 200, y: 150, label: 'D' }
  ];
  var pE = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CA', a: 'C', b: 'A' },
    { id: 'DA', a: 'D', b: 'A' }, { id: 'DB', a: 'D', b: 'B' }, { id: 'DC', a: 'D', b: 'C' }
  ];
  C.planar = { kind: 'graph', label: 'K4 drawn without crossings', w: 400, h: 270, nodes: pN, edges: pE, steps: [
    { show: ['AB', 'BC', 'CA'], hl: ['AB', 'BC', 'CA'], hn: {}, text: 'Draw the outer triangle first.' },
    { show: allIds(pE), hl: ['DA', 'DB', 'DC'], hn: { D: 'cur' }, text: 'Put D inside the triangle and join it to A, B and C. No two edges cross. So this graph is <b>planar</b>.' }
  ] };

  /* colouring: two colours on a path with four vertices */
  var kN = [
    { id: '1', x: 60, y: 130, label: '1' }, { id: '2', x: 160, y: 130, label: '2' },
    { id: '3', x: 260, y: 130, label: '3' }, { id: '4', x: 360, y: 130, label: '4' }
  ];
  var kE = [ { id: 'a', a: '1', b: '2' }, { id: 'b', a: '2', b: '3' }, { id: 'c', a: '3', b: '4' } ];
  C.colour = { kind: 'graph', label: 'Colouring a path', w: 420, h: 220, nodes: kN, edges: kE, steps: [
    { show: allIds(kE), hl: [], hn: {}, text: 'Colouring: give each vertex a colour. No edge may join two vertices of the same colour. Here are four vertices in a row.' },
    { show: allIds(kE), hl: [], hn: { '1': 'c1' }, text: 'Vertex 1 gets the first colour (green).' },
    { show: allIds(kE), hl: [], hn: { '1': 'c1', '2': 'c2' }, text: 'Vertex 2 is next to vertex 1, so it gets the second colour (blue).' },
    { show: allIds(kE), hl: [], hn: { '1': 'c1', '2': 'c2', '3': 'c1' }, text: 'Vertex 3 is next to vertex 2. It can go back to the first colour.' },
    { show: allIds(kE), hl: [], hn: { '1': 'c1', '2': 'c2', '3': 'c1', '4': 'c2' }, text: 'Vertex 4 gets the second colour. Every edge joins two colours that differ, so the colouring is correct.' }
  ] };

  /* neighbours, end vertex and isolated vertex */
  var nN = [
    { id: 'v', x: 200, y: 130, label: 'v' }, { id: 'a', x: 90, y: 60, label: 'a' },
    { id: 'b', x: 310, y: 60, label: 'b' }, { id: 'c', x: 200, y: 250, label: 'c' },
    { id: 'i', x: 360, y: 230, label: 'i' }
  ];
  var nE = [ { id: 'va', a: 'v', b: 'a' }, { id: 'vb', a: 'v', b: 'b' }, { id: 'vc', a: 'v', b: 'c' } ];
  C.nbrs = { kind: 'graph', label: 'Neighbours, end vertex and isolated vertex', w: 400, h: 290, nodes: nN, edges: nE, steps: [
    { show: allIds(nE), hl: [], hn: { v: 'cur' }, deg: allIds(nE), text: 'The vertex v is in the centre. Its <b>neighbours</b> are the vertices joined to it by an edge.' },
    { show: allIds(nE), hl: ['va', 'vb', 'vc'], hn: { v: 'cur', a: 'start', b: 'start', c: 'start' }, deg: allIds(nE), text: 'The neighbours of v are a, b and c. So deg(v) = 3.' },
    { show: allIds(nE), hl: ['vc'], hn: { c: 'goal' }, deg: allIds(nE), text: 'c has only one edge. It is an <b>end vertex</b>, with degree 1.' },
    { show: allIds(nE), hl: [], hn: { i: 'bad' }, deg: allIds(nE), text: 'i has no edges at all. It is an <b>isolated vertex</b>, with degree 0.' }
  ] };

  /* complement: G is a path on four vertices; its complement is drawn dashed */
  var mN = [
    { id: '1', x: 60, y: 60, label: '1' }, { id: '2', x: 240, y: 60, label: '2' },
    { id: '3', x: 240, y: 220, label: '3' }, { id: '4', x: 60, y: 220, label: '4' }
  ];
  var mE = [
    { id: '12', a: '1', b: '2' }, { id: '23', a: '2', b: '3' }, { id: '34', a: '3', b: '4' },
    { id: '13', a: '1', b: '3', dash: true }, { id: '24', a: '2', b: '4', dash: true }, { id: '14', a: '1', b: '4', dash: true }
  ];
  C.complement = { kind: 'graph', label: 'A graph and its complement', w: 300, h: 290, nodes: mN, edges: mE, steps: [
    { show: ['12', '23', '34'], hl: ['12', '23', '34'], hn: {}, text: 'Graph G: four vertices and three solid edges.' },
    { show: ['12', '23', '34', '13', '24', '14'], hl: ['13', '24', '14'], hn: {}, text: 'The <b>complement</b> of G is drawn with dashed edges. It has the same vertices, and an edge exactly where G has none. Together, G and its complement make all 6 pairs of K4.' }
  ] };

  /* triangle inequality with a walk through v */
  var tN = [
    { id: 'u', x: 60, y: 200, label: 'u' }, { id: 'v', x: 200, y: 60, label: 'v' }, { id: 'w', x: 340, y: 200, label: 'w' }
  ];
  var tE = [ { id: 'uv', a: 'u', b: 'v' }, { id: 'vw', a: 'v', b: 'w' }, { id: 'uw', a: 'u', b: 'w' } ];
  C.tri = { kind: 'graph', label: 'Triangle inequality', w: 400, h: 260, nodes: tN, edges: tE, steps: [
    { show: ['uv', 'vw'], hl: ['uv', 'vw'], hn: {}, text: 'Walk from u to v to w. Its length is dist(u,v) + dist(v,w), which is 2 here.' },
    { show: allIds(tE), hl: ['uw'], hn: {}, text: 'The direct path from u to w has length 1. The shortest path is never longer than the walk. So dist(u,w) is at most 2.' }
  ] };

  /* pigeonhole: one person with five pairs, coloured solid or dotted */
  var gN = [{ id: 'v', x: 200, y: 150, label: 'v' }];
  var gE = [];
  var ang = [-90, -18, 54, 126, 198];
  ['p1', 'p2', 'p3', 'p4', 'p5'].forEach(function (p, i) {
    var r = ang[i] * Math.PI / 180;
    gN.push({ id: p, x: Math.round(200 + 120 * Math.cos(r)), y: Math.round(150 + 120 * Math.sin(r)), label: p });
    gE.push({ id: 'e' + i, a: 'v', b: p, dash: i >= 3 });
  });
  C.pigeon = { kind: 'graph', label: 'Pigeonhole in the party', w: 400, h: 300, nodes: gN, edges: gE, steps: [
    { show: ['e0', 'e1', 'e2', 'e3', 'e4'], hl: [], hn: { v: 'cur' }, deg: ['e0', 'e1', 'e2', 'e3', 'e4'], text: 'One person, v, has five pairs. Each pair is coloured solid (they know each other) or dotted (they do not). There are only two colours.' },
    { show: ['e0', 'e1', 'e2', 'e3', 'e4'], hl: ['e0', 'e1', 'e2'], hn: { v: 'cur' }, text: 'Pigeonhole: five pairs go into two colours. So at least three pairs share a colour. Here three solid edges share the solid colour.' }
  ] };

  /* opposite faces of one cube, drawn as pairs */
  var oN = [
    { id: 'R', x: 60, y: 90, label: 'R' }, { id: 'B', x: 220, y: 90, label: 'B' },
    { id: 'G', x: 60, y: 210, label: 'G' }, { id: 'Y', x: 220, y: 210, label: 'Y' }
  ];
  var oE = [ { id: 'rb', a: 'R', b: 'B' }, { id: 'gr', a: 'G', b: 'R' }, { id: 'yy', a: 'Y', b: 'Y', loop: true } ];
  C.oppairs = { kind: 'graph', label: 'Opposite faces of cube 1', w: 300, h: 270, nodes: oN, edges: oE, steps: [
    { show: ['rb'], hl: ['rb'], hn: {}, text: 'Cube 1 has three pairs of opposite faces. The first pair is R and B. Draw it as an edge.' },
    { show: ['rb', 'gr'], hl: ['gr'], hn: {}, text: 'The second pair is G and R.' },
    { show: ['rb', 'gr', 'yy'], hl: ['yy'], hn: {}, text: 'The third pair is Y and Y. Both top and bottom are Y. A loop shows a pair with the same colour.' }
  ] };
})();

/* ================= Eulerian examples: C3, C5 and K5 (doubt in Section 1) ================= */
(function () {
  var C = window.VIZ_CONFIGS;

  /* walk through a list of vertices, one edge at a time; edges given as [a, b, id] */
  function walkSteps(order, edges, texts, nodeIds) {
    var steps = [{ show: [], hl: [], hn: { start: 'start' }, text: texts[0] }];
    var shown = [];
    for (var k = 0; k < order.length - 1; k++) {
      var a = order[k], b = order[k + 1];
      var found = edges.filter(function (e) {
        return (e.a === a && e.b === b) || (e.a === b && e.b === a);
      })[0];
      shown = shown.concat([found.id]);
      var hn = {}; hn[order[0]] = 'start'; hn[b] = (k === order.length - 2) ? 'goal' : 'cur';
      steps.push({ show: shown.slice(), hl: [found.id], hn: hn, text: texts[k + 1] });
    }
    return steps;
  }

  /* C3: triangle */
  var c3N = [{ id: '1', x: 200, y: 50, label: '1' }, { id: '2', x: 80, y: 220, label: '2' }, { id: '3', x: 320, y: 220, label: '3' }];
  var c3E = [{ id: 'a', a: '1', b: '2' }, { id: 'b', a: '2', b: '3' }, { id: 'c', a: '3', b: '1' }];
  C['eul-c3'] = { kind: 'graph', label: 'Triangle C3 is Eulerian', w: 400, h: 270, nodes: c3N, edges: c3E,
    steps: walkSteps(['1', '2', '3', '1'], c3E, [
      'Triangle C3. Every vertex has degree 2, which is even. Start at vertex 1.',
      'Walk along edge 1 to 2.',
      'Walk along edge 2 to 3.',
      'Walk along edge 3 to 1. Every edge was used once, and the walk ends at 1. So C3 is Eulerian.'
    ]) };

  /* C5: five-cycle */
  var pos5 = [[200, 40], [305, 116], [265, 240], [135, 240], [95, 116]];
  var c5N = pos5.map(function (p, i) { return { id: String(i + 1), x: p[0], y: p[1], label: String(i + 1) }; });
  var c5E = [{ id: 'a', a: '1', b: '2' }, { id: 'b', a: '2', b: '3' }, { id: 'c', a: '3', b: '4' }, { id: 'd', a: '4', b: '5' }, { id: 'e', a: '5', b: '1' }];
  C['eul-c5'] = { kind: 'graph', label: 'Five-cycle C5 is Eulerian', w: 400, h: 290, nodes: c5N, edges: c5E,
    steps: walkSteps(['1', '2', '3', '4', '5', '1'], c5E, [
      'Five-cycle C5. Every vertex has degree 2, which is even. Start at vertex 1.',
      'Walk along edge 1 to 2.',
      'Walk along edge 2 to 3.',
      'Walk along edge 3 to 4.',
      'Walk along edge 4 to 5.',
      'Walk along edge 5 back to 1. Every edge was used once, and the walk ends at 1. So C5 is Eulerian.'
    ]) };

  /* K5: complete graph on five vertices, every vertex has degree 4 */
  var k5N = pos5.map(function (p, i) { return { id: String(i + 1), x: p[0], y: p[1], label: String(i + 1) }; });
  var pairs = [];
  for (var i = 1; i <= 5; i++) for (var j = i + 1; j <= 5; j++) pairs.push([String(i), String(j)]);
  var k5E = pairs.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var order5 = ['1', '2', '3', '4', '5', '1', '3', '5', '2', '4', '1'];
  var texts5 = [
    'K5: five vertices, and every pair of vertices is joined. Each vertex has degree 4, which is even. Start at vertex 1.',
    'Walk 1 to 2 along the outer cycle.',
    'Walk 2 to 3 along the outer cycle.',
    'Walk 3 to 4 along the outer cycle.',
    'Walk 4 to 5 along the outer cycle.',
    'Walk 5 to 1, which closes the outer cycle.',
    'Now use the diagonals. Walk 1 to 3.',
    'Walk 3 to 5.',
    'Walk 5 to 2.',
    'Walk 2 to 4.',
    'Walk 4 to 1. All 10 edges were used exactly once. The walk ends at 1, so K5 is Eulerian.'
  ];
  var steps5 = walkSteps(order5, k5E, texts5);
  C['eul-k5'] = { kind: 'graph', label: 'Complete graph K5 is Eulerian', w: 400, h: 290, nodes: k5N, edges: k5E, steps: steps5 };
})();

/* ================= Spanning tree example (doubt in Section 1) ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var spN = [
    { id: 'A', x: 60, y: 60, label: 'A' }, { id: 'B', x: 220, y: 60, label: 'B' },
    { id: 'C', x: 220, y: 200, label: 'C' }, { id: 'D', x: 60, y: 200, label: 'D' },
    { id: 'E', x: 350, y: 130, label: 'E' }
  ];
  var spE = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'DA', a: 'D', b: 'A' }, { id: 'AC', a: 'A', b: 'C' }, { id: 'CE', a: 'C', b: 'E' }
  ];
  C.spanning = { kind: 'graph', label: 'Spanning tree example', w: 420, h: 280, nodes: spN, edges: spE, steps: [
    { show: ['AB', 'BC', 'CD', 'DA', 'AC', 'CE'], hl: ['AB', 'BC', 'AC'], hn: {},
      text: 'A connected graph with 5 vertices and 6 edges. It has cycles, for example A, B, C, A. Highlighted: the triangle A, B, C.' },
    { show: ['AB', 'BC', 'CD', 'DA', 'CE'], hl: [], cand: ['AC'], hn: {},
      text: 'Remove the diagonal AC. The 4-cycle A, B, C, D, A is still there.' },
    { show: ['AB', 'BC', 'DA', 'CE'], hl: [], cand: ['AC', 'CD'], hn: {},
      text: 'Remove the edge CD. No cycle is left. The 4 edges AB, BC, DA and CE join all 5 vertices. This is a spanning tree with 5 - 1 = 4 edges.' }
  ] };
})();

/* ================= PP 1 notation: what F, W, G and C mean ================= */
(function () {
  window.VIZ_CONFIGS['pp1-notation'] = { kind: 'boat', label: 'PP 1 notation', states: [
    { L: ['F', 'W', 'G', 'C'], R: [], boat: 'L' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'R' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'L' }
  ], texts: [
    'Start. The state FWGC | nothing means: F, W, G and C are all on the first bank. The second bank is empty ("nothing").',
    'Farmer takes the goat across. The state is WC | FG: W and C stay on the first bank, and F and G are on the second bank.',
    'The farmer rows back alone. The state is WC | FG with the boat on the first bank. A state records who is on each bank, and where the boat is.'
  ] };
})();

/* ================= Party of six: the R(3,3) = 6 argument (concept 1.5) ================= */
(function () {
  var pN = [
    { id: 'v', x: 200, y: 50, label: 'v' }, { id: 'z', x: 30, y: 110, label: 'z' }, { id: 'u', x: 370, y: 110, label: 'u' },
    { id: 'w', x: 70, y: 220, label: 'w' }, { id: 'x', x: 200, y: 250, label: 'x' }, { id: 'y', x: 330, y: 220, label: 'y' }
  ];
  var pE = [
    { id: 'vw', a: 'v', b: 'w' }, { id: 'vx', a: 'v', b: 'x' }, { id: 'vy', a: 'v', b: 'y' },
    { id: 'vz', a: 'v', b: 'z', dash: true }, { id: 'vu', a: 'v', b: 'u', dash: true },
    { id: 'wx', a: 'w', b: 'x' }, { id: 'wy', a: 'w', b: 'y' }, { id: 'xy', a: 'x', b: 'y' }
  ];
  var base = ['vw', 'vx', 'vy', 'vz', 'vu'];
  window.VIZ_CONFIGS['party6'] = { kind: 'graph', label: 'Party of six: the triangle argument', w: 400, h: 300, nodes: pN, edges: pE, steps: [
    { show: base, hl: ['vw', 'vx', 'vy'], hn: { v: 'cur' }, deg: base,
      text: 'Person v has five pairs. Each pair is solid (know each other) or dotted (strangers). Pigeonhole: at least three pairs share a colour. <a class="doubt-cite" href="#doubt-pigeonhole-three" data-tip="Pigeonhole: why at least three pairs share a colour?" aria-label="Doubt 5: why at least three pairs share a colour">D5</a> Here w, x and y are joined to v by solid edges.' },
    { show: base.concat(['wx', 'wy', 'xy']), hl: [], cand: ['wx', 'wy', 'xy'], hn: { v: 'cur', w: 'start', x: 'start', y: 'start' },
      text: 'Now look at the three pairs among w, x and y. Each of these pairs is either solid or dotted.' },
    { show: base.concat(['wx']), hl: ['vw', 'vx', 'wx'], hn: { v: 'cur', w: 'start', x: 'start' },
      text: 'Case A: suppose w and x know each other (solid). Then v, w and x all know each other. That is a solid triangle.' },
    { show: base.concat(['wx', 'wy', 'xy']), hl: ['wx', 'wy', 'xy'], dotted: ['wx', 'wy', 'xy'], hn: { w: 'bad', x: 'bad', y: 'bad' },
      text: 'Case B: suppose none of the pairs among w, x and y are solid. Then w, x and y are all strangers to each other. That is a dotted triangle.' }
  ] };
})();

/* ================= Principles of concept 1.5: one picture each ================= */
(function () {
  var C = window.VIZ_CONFIGS;

  /* Pigeonhole: five pairs go into two colour boxes, so one box holds three */
  var bN = [
    { id: 'S', x: 110, y: 230, label: 'solid', sub: 'box 1' }, { id: 'D', x: 290, y: 230, label: 'dotted', sub: 'box 2' }
  ];
  var pairsP = ['p1', 'p2', 'p3', 'p4', 'p5'];
  pairsP.forEach(function (p, i) { bN.push({ id: p, x: 50 + i * 75, y: 60, label: p.toUpperCase() === p ? p : p.replace('p', 'pair '), sub: '' }); });
  var pE = [
    { id: 'a1', a: 'p1', b: 'S' }, { id: 'a2', a: 'p2', b: 'D' }, { id: 'a3', a: 'p3', b: 'S' },
    { id: 'a4', a: 'p4', b: 'D' }, { id: 'a5', a: 'p5', b: 'S' }
  ];
  var pid = pE.map(function (e) { return e.id; });
  C['pig-boxes'] = { kind: 'graph', label: 'Pigeonhole with five pairs and two colours', w: 420, h: 290, r: 22, nodes: bN, edges: pE, steps: [
    { show: [], hl: [], hn: {}, text: 'Five pairs, labelled pair 1 to pair 5. There are only two colours, so there are two boxes: solid and dotted.' },
    { show: ['a1', 'a2'], hl: ['a1', 'a2'], hn: {}, text: 'Put pair 1 into the solid box. Put pair 2 into the dotted box.' },
    { show: ['a1', 'a2', 'a3', 'a4'], hl: ['a3', 'a4'], hn: {}, text: 'Put pair 3 into the solid box, and pair 4 into the dotted box. Each box now has two pairs.' },
    { show: pid, hl: ['a5'], hn: { S: 'bad' }, text: 'Pair 5 must go into one of the two boxes. Now one box holds three pairs. Pigeonhole: more objects than boxes forces a box to hold two or more.' }
  ] };

  /* Colouring edges: two kinds of relation shown by solid and dotted edges */
  var mN = [
    { id: 'A', x: 80, y: 80, label: 'Ann' }, { id: 'B', x: 320, y: 80, label: 'Bob' },
    { id: 'C', x: 80, y: 220, label: 'Cat' }, { id: 'D', x: 320, y: 220, label: 'Dan' }
  ];
  var mE = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C', dash: true }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'AD', a: 'A', b: 'D', dash: true }
  ];
  C['colour-edges'] = { kind: 'graph', label: 'Colouring edges for two kinds of relation', w: 400, h: 290, nodes: mN, edges: mE, steps: [
    { show: [], hl: [], hn: {}, text: 'Four people. Two kinds of relation: solid edges mean they know each other, and dotted edges mean they do not.' },
    { show: ['AB', 'CD'], hl: ['AB', 'CD'], hn: {}, text: 'Solid edges: Ann knows Bob, and Cat knows Dan.' },
    { show: ['AB', 'CD', 'BC', 'AD'], hl: ['BC', 'AD'], hn: {}, text: 'Dotted edges: Bob and Cat are strangers, and Ann and Dan are strangers.' },
    { show: ['AB', 'CD', 'BC', 'AD'], hl: [], hn: {}, text: 'Each pair now has one colour. Counting solid and dotted edges is then a count of one kind of relation.' }
  ] };

  /* Place the most constrained items first */
  var oN = [
    { id: 'X', x: 70, y: 150, label: 'X', sub: '1 choice' }, { id: 'Y', x: 170, y: 150, label: 'Y', sub: '2 choices' },
    { id: 'Z', x: 270, y: 150, label: 'Z', sub: '3 choices' }, { id: 'W', x: 360, y: 150, label: 'W', sub: '4 choices' }
  ];
  C['order-first'] = { kind: 'graph', label: 'Most constrained first', w: 420, h: 240, nodes: oN, edges: [], steps: [
    { show: [], hl: [], hn: {}, text: 'Four items. Each has a different number of allowed places: X has 1, Y has 2, Z has 3 and W has 4.' },
    { show: [], hl: [], hn: { X: 'start' }, text: 'Place the item with the fewest choices first: X. It has only one place, so nothing else is decided by a guess.' },
    { show: [], hl: [], hn: { X: 'start', Y: 'cur' }, text: 'Next, Y has two choices, and one is already used by X. So Y has only one real choice left.' },
    { show: [], hl: [], hn: { X: 'start', Y: 'start', Z: 'cur' }, text: 'Then Z, and last W. Each step has the fewest options left, so the search stays small.' }
  ] };
})();

/* ================= Doubt: what "two circles are joined when they touch" means ================= */
(function () {
  var tN = [
    { id: 'X', x: 80, y: 130, label: 'X' }, { id: 'Y', x: 200, y: 130, label: 'Y' }, { id: 'Z', x: 320, y: 130, label: 'Z' }
  ];
  var tE = [ { id: 'XY', a: 'X', b: 'Y' } ];
  window.VIZ_CONFIGS['touch'] = { kind: 'graph', label: 'Touching circles are joined', w: 400, h: 220, nodes: tN, edges: tE, steps: [
    { show: [], hl: [], hn: {}, text: 'Three circles, X, Y and Z. Two circles touch when a line joins them. Each touching pair becomes one edge.' },
    { show: ['XY'], hl: ['XY'], hn: {}, text: 'X and Y touch, so X and Y are joined by an edge. The edge is one line in the graph.' },
    { show: ['XY'], hl: [], hn: { Z: 'bad' }, text: 'Y and Z do not touch, so Y and Z are not joined. Z has no edge.' }
  ] };
})();

/* ================= Doubt D4: an example of breaking the eight-circles rule ================= */
(function () {
  var base = {
    nodes: [
      { id: 'L', x: 70, y: 170, label: '' }, { id: 'TL', x: 170, y: 90, label: '' }, { id: 'TR', x: 330, y: 90, label: '' },
      { id: 'R', x: 430, y: 170, label: '' }, { id: 'ML', x: 210, y: 170, label: '' }, { id: 'MR', x: 290, y: 170, label: '' },
      { id: 'BL', x: 170, y: 250, label: '' }, { id: 'BR', x: 330, y: 250, label: '' }
    ],
    edges: [
      { id: 'e1', a: 'L', b: 'TL' }, { id: 'e2', a: 'L', b: 'BL' }, { id: 'e3', a: 'L', b: 'ML' },
      { id: 'e4', a: 'R', b: 'TR' }, { id: 'e5', a: 'R', b: 'BR' }, { id: 'e6', a: 'R', b: 'MR' },
      { id: 'e7', a: 'TL', b: 'TR' }, { id: 'e8', a: 'BL', b: 'BR' }, { id: 'e9', a: 'TL', b: 'ML' },
      { id: 'e10', a: 'TL', b: 'MR' }, { id: 'e11', a: 'TR', b: 'ML' }, { id: 'e12', a: 'TR', b: 'MR' },
      { id: 'e13', a: 'BL', b: 'ML' }, { id: 'e14', a: 'BL', b: 'MR' }, { id: 'e15', a: 'BR', b: 'ML' },
      { id: 'e16', a: 'BR', b: 'MR' }, { id: 'e17', a: 'ML', b: 'MR' }
    ]
  };
  var all = base.edges.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['violate'] = { kind: 'graph', label: 'A breaking placement', w: 520, h: 300, nodes: base.nodes, edges: base.edges, steps: [
    { show: all, hl: [], hn: {}, label: {}, text: 'The rule: two touching circles must not hold letters that are neighbours in the alphabet. Here is a placement that breaks it.' },
    { show: all, hl: [], hn: { ML: 'cur' }, label: { ML: 'A' }, text: 'Put A in the middle circle ML.' },
    { show: all, hl: [], hn: { ML: 'start', MR: 'cur' }, label: { ML: 'A', MR: 'B' }, text: 'Put B in the circle MR. ML and MR touch, because the edge e17 joins them.' },
    { show: all, hl: ['e17'], hn: { ML: 'bad', MR: 'bad' }, label: { ML: 'A', MR: 'B' }, text: 'Violation: A and B touch, and B is the next letter after A in the alphabet. This breaks the rule.' },
    { show: all, hl: [], hn: { MR: 'goal' }, label: { ML: 'A', MR: 'H' }, text: 'A valid choice: put H in MR instead. H is not next to A in the alphabet, so the rule holds.' }
  ] };
})();

/* ================= Problem 3 (cubes): the stack as a picture ================= */
(function () {
  var cubes = [
    { front: 'R', back: 'B', left: 'G', right: 'R' },
    { front: 'B', back: 'R', left: 'R', right: 'G' },
    { front: 'Y', back: 'G', left: 'Y', right: 'B' },
    { front: 'G', back: 'Y', left: 'B', right: 'Y' }
  ];
  var texts = [
    'Four cubes, one on top of another, make a 4 by 1 stack. Each cube shows four sides: front, back, left and right. The aim: each side of the stack shows R, B, G and Y. Press Next step to add cube 1.',
    'Cube 1 shows R on the front, B on the back, G on the left, and R on the right.',
    'Cube 2 shows B on the front, R on the back, R on the left, and G on the right.',
    'Cube 3 shows Y on the front, G on the back, Y on the left, and B on the right.',
    'Cube 4 shows G on the front, Y on the back, B on the left, and Y on the right.',
    'Check each side of the stack. Front: R, B, Y, G. Back: B, R, G, Y. Left: G, R, Y, B. Right: R, G, B, Y. Every side shows all four colours, so the stack works.'
  ];
  window.VIZ_CONFIGS['cubes-stack'] = { kind: 'stack', label: 'Four cubes stacked', cubes: cubes, sideOk: true, texts: texts, steps: texts };
})();

/* ================= Four-cube method from the book (Fig 1.56 cubes): steps 2 to 5 ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var colClass = { R: 'colR', B: 'colB', G: 'colG', Y: 'colY' };
  var BN = [
    { id: 'R', x: 60, y: 60, label: 'R' }, { id: 'B', x: 240, y: 60, label: 'B' },
    { id: 'G', x: 60, y: 220, label: 'G' }, { id: 'Y', x: 240, y: 220, label: 'Y' }
  ];
  var hn = { R: 'colR', B: 'colB', G: 'colG', Y: 'colY' };
  var BE = [
    { id: 'c1LR', a: 'R', b: 'G', label: '1 left-right', group: 'g2' },
    { id: 'c1FB', a: 'Y', b: 'B', label: '1 front-back', off: -30, group: 'g1' },
    { id: 'c1TB', a: 'R', b: 'R', loop: true, label: '1 top-bottom: unused', dash: true },
    { id: 'c2TB', a: 'R', b: 'Y', label: '2 top-bottom: unused', dash: true },
    { id: 'c2LR', a: 'R', b: 'B', label: '2 left-right', off: -30, group: 'g2' },
    { id: 'c2FB', a: 'Y', b: 'G', label: '2 front-back', off: -30, group: 'g1' },
    { id: 'c3LR', a: 'B', b: 'R', label: '3 left-right', off: 30, group: 'g1' },
    { id: 'c3FB', a: 'B', b: 'Y', label: '3 front-back', group: 'g2' },
    { id: 'c3TB', a: 'G', b: 'G', loop: true, label: '3 top-bottom: unused', dash: true },
    { id: 'c4TB', a: 'B', b: 'Y', label: '4 top-bottom: unused', off: 30, dash: true },
    { id: 'c4LR', a: 'G', b: 'R', label: '4 left-right', off: 30, group: 'g1' },
    { id: 'c4FB', a: 'Y', b: 'G', label: '4 front-back', off: 30, group: 'g2' }
  ];
  function cubeIds(k) { return BE.filter(function (e) { return e.id.indexOf('c' + k) === 0; }).map(function (e) { return e.id; }); }
  function nodeHn() { return hn; }

  /* step 2: one graph per cube */
  var s2 = [{ show: [], hl: [], hn: nodeHn(), text: 'Each cube gives its own graph on the four colours. A pair of opposite faces becomes an edge between their two colours. Two faces of the same colour become a loop.' }];
  s2.push({ show: cubeIds(1), hl: cubeIds(1), hn: nodeHn(), text: 'Cube 1: top R and bottom R, so the top-bottom pair is a loop at R (not used). Left R and right G give the edge RG. Front Y and back B give the edge YB.' });
  s2.push({ show: cubeIds(2), hl: cubeIds(2), hn: nodeHn(), text: 'Cube 2: top R and bottom Y give the edge RY (top-bottom, not used). Left R and right B give the edge RB. Front Y and back G give the edge YG.' });
  s2.push({ show: cubeIds(3), hl: cubeIds(3), hn: nodeHn(), text: 'Cube 3: top G and bottom G give a loop at G (not used). Left B and right R give the edge BR. Front B and back Y give the edge BY.' });
  s2.push({ show: cubeIds(4), hl: cubeIds(4), hn: nodeHn(), text: 'Cube 4: top B and bottom Y give the edge BY (top-bottom, not used). Left G and right R give the edge GR. Front Y and back G give the edge YG.' });
  C['book-cube-graphs'] = { kind: 'graph', label: 'One graph per cube (book method, step 2)', w: 300, h: 290, nodes: BN, edges: BE, steps: s2 };

  /* step 3: superimpose the four graphs; each edge keeps its cube number */
  var s3 = [{ show: [], hl: [], hn: nodeHn(), text: 'Put all four graphs on the same four colour points. Each edge keeps the number of its cube, so you can always tell which cube it came from.' }];
  var acc = [];
  [1, 2, 3, 4].forEach(function (k) {
    acc = acc.concat(cubeIds(k));
    s3.push({ show: acc.slice(), hl: cubeIds(k), hn: nodeHn(), text: 'Add cube ' + k + ' to the picture. Two edges can join the same two colours (for example the edges RB from cubes 2 and 3), and both are kept.' });
  });
  s3.push({ show: acc.slice(), hl: [], hn: nodeHn(), text: 'This is the superimposed graph. A stacking needs two subgraphs, H1 and H2, that use these edges (step 4).' });
  C['book-superimposed'] = { kind: 'graph', label: 'Superimposed graph (book method, step 3)', w: 300, h: 290, nodes: BN, edges: BE, steps: s3 };

  /* step 4: H1 (front and back) and H2 (left and right) */
  var all = BE.map(function (e) { return e.id; });
  var h1 = ['c1FB', 'c2FB', 'c3LR', 'c4LR'];
  var h2 = ['c1LR', 'c2LR', 'c3FB', 'c4FB'];
  var s4 = [{ show: [], hl: [], hn: nodeHn(), text: 'H1 holds the front and back pair of each cube. H2 holds the left and right pair. Each subgraph takes one edge from each cube, the two share no edge, and every colour has degree 2.' }];
  var shown = [];
  h1.forEach(function (id, k) {
    shown = shown.concat([id]);
    s4.push({ show: shown.slice(), hl: [id], hn: nodeHn(), text: 'H1, step ' + (k + 1) + ': take the front and back pair of cube ' + (k + 1) + ' (edge ' + BE.filter(function (e) { return e.id === id; })[0].label + ').' });
  });
  s4.push({ show: shown.slice(), hl: [], deg: shown.slice(), hn: nodeHn(), text: 'H1 is a closed loop R, B, Y, G, R. Each colour touches exactly two edges of H1, so H1 is regular of degree 2.' });
  h2.forEach(function (id, k) {
    shown = shown.concat([id]);
    s4.push({ show: shown.slice(), hl: [id], hn: nodeHn(), text: 'H2, step ' + (k + 1) + ': take the left and right pair of cube ' + (k + 1) + ' (edge ' + BE.filter(function (e) { return e.id === id; })[0].label + ').' });
  });
  s4.push({ show: shown.slice(), hl: [], deg: h2.concat([]), hn: nodeHn(), text: 'H2 is also a closed loop. It shares no edge with H1, so the stacking works. The grey dashed edges are the top-bottom pairs, which are hidden in the stack.' });
  C['book-h1-h2'] = { kind: 'graph', label: 'H1 and H2 (book method, step 4)', w: 300, h: 290, nodes: BN, edges: BE, steps: s4 };

  /* step 5: read the stacking */
  C['book-stack'] = { kind: 'stack', label: 'The stacking (book method, step 5)', sideOk: true,
    cubes: [
      { front: 'Y', back: 'B', left: 'R', right: 'G' },
      { front: 'G', back: 'Y', left: 'B', right: 'R' },
      { front: 'B', back: 'R', left: 'Y', right: 'B' },
      { front: 'R', back: 'G', left: 'G', right: 'Y' }
    ],
    texts: [
      'Each cube is put in place with its front-back pair from H1 and its left-right pair from H2. Press Next step to add cube 1.',
      'Cube 1: front Y, back B (H1 pair YB); left R, right G (H2 pair RG).',
      'Cube 2: front G, back Y (H1 pair GY); left B, right R (H2 pair BR).',
      'Cube 3: front B, back R (H1 pair BR); left Y, right B (H2 pair YB).',
      'Cube 4: front R, back G (H1 pair RG); left G, right Y (H2 pair GY).',
      'Check. Front: Y, G, B, R. Back: B, Y, R, G. Left: R, B, Y, G. Right: G, R, B, Y. Every side shows all four colours.'
    ],
    steps: [0, 1, 2, 3, 4, 5] };
})();

/* ================= Step 4 with the solution conditions shown one by one ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var BN = [
    { id: 'R', x: 60, y: 60, label: 'R' }, { id: 'B', x: 240, y: 60, label: 'B' },
    { id: 'G', x: 60, y: 220, label: 'G' }, { id: 'Y', x: 240, y: 220, label: 'Y' }
  ];
  var hn = { R: 'colR', B: 'colB', G: 'colG', Y: 'colY' };
  var BE = C['book-superimposed'].edges;
  var all = BE.map(function (e) { return e.id; });
  var h1 = ['c1FB', 'c2FB', 'c3LR', 'c4LR'];
  var h2 = ['c1LR', 'c2LR', 'c3FB', 'c4FB'];
  function lab(id) { return BE.filter(function (e) { return e.id === id; })[0].label; }
  var steps = [{ show: [], hl: [], hn: hn, text: 'We need two subgraphs, H1 and H2. Check the four conditions as the figure builds them: (1) each subgraph contains all four vertices, (2) each subgraph has exactly one edge from each cube, (3) H1 and H2 share no edge, (4) every vertex has degree 2 in each subgraph.' }];
  var shown = [];
  h1.forEach(function (id, k) {
    shown = shown.concat([id]);
    steps.push({ show: shown.slice(), hl: [id], hn: hn, text: 'H1: take the front-back pair of cube ' + (k + 1) + ' (edge ' + lab(id) + '). This is the only edge from cube ' + (k + 1) + ' in H1 so far.' });
  });
  steps.push({ show: shown.slice(), hl: [], hn: hn, deg: shown.slice(), text: 'H1 check. (1) All four vertices R, B, Y, G are on the loop. (2) It has one edge from each cube: cubes 1, 2, 3 and 4. (4) Every vertex has degree 2. So H1 satisfies the conditions.' });
  h2.forEach(function (id, k) {
    shown = shown.concat([id]);
    steps.push({ show: shown.slice(), hl: [id], hn: hn, text: 'H2: take the left-right pair of cube ' + (k + 1) + ' (edge ' + lab(id) + '). This edge is not one of H1\'s edges, so condition (3) still holds.' });
  });
  steps.push({ show: shown.slice(), hl: [], hn: hn, deg: h2.slice(), text: 'H2 check. (1) All four vertices are on the loop. (2) One edge from each cube. (4) Every vertex has degree 2. So H2 satisfies the conditions.' });
  steps.push({ show: all.filter(function (id) { return h1.indexOf(id) >= 0 || h2.indexOf(id) >= 0; }), hl: [], hn: hn, text: 'Condition (3): H1 and H2 are edge-disjoint. The eight edges are all different, so no edge is in both. The solution exists.' });
  C['book-h1-h2'] = { kind: 'graph', label: 'H1 and H2 with the conditions checked', w: 300, h: 290, nodes: BN, edges: BE, steps: steps };
})();

/* ================= Step 4 as two separate figures: H1 alone, then H2 alone ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var base = C['book-superimposed'];
  var BN = base.nodes, BE = base.edges;
  var hn = { R: 'colR', B: 'colB', G: 'colG', Y: 'colY' };
  function lab(id) { return BE.filter(function (e) { return e.id === id; })[0].label; }
  function build(ids, name, intro, tails) {
    var steps = [{ show: [], hl: [], hn: hn, text: intro }];
    var shown = [];
    ids.forEach(function (id, k) {
      shown = shown.concat([id]);
      steps.push({ show: shown.slice(), hl: [id], hn: hn, text: name + ', step ' + (k + 1) + ': take the edge ' + lab(id) + '. It is the only edge from cube ' + (k + 1) + ' in ' + name + '.' });
    });
    tails.forEach(function (t) {
      steps.push({ show: shown.slice(), hl: [], hn: hn, deg: t.deg ? shown.slice() : undefined, text: t.text });
    });
    return { kind: 'graph', label: name + ' alone', w: 300, h: 290, nodes: BN, edges: BE, steps: steps };
  }
  C['book-h1'] = build(['c1FB', 'c2FB', 'c3LR', 'c4LR'], 'H1',
    'H1 holds the front-back pair of each cube. Only H1\'s edges are drawn here. Build H1 one cube at a time.',
    [{ deg: true, text: 'H1 check. (1) All four vertices R, B, Y and G are on the loop. (2) It has one edge from each cube: cubes 1, 2, 3 and 4. (4) Every vertex has degree 2. So H1 is a valid subgraph.' }]);
  C['book-h2'] = build(['c1LR', 'c2LR', 'c3FB', 'c4FB'], 'H2',
    'H2 holds the left-right pair of each cube. Only H2\'s edges are drawn here. Build H2 one cube at a time.',
    [{ deg: true, text: 'H2 check. (1) All four vertices are on the loop. (2) One edge from each cube. (4) Every vertex has degree 2. So H2 is a valid subgraph.' },
     { deg: false, text: 'Condition (3): H1 and H2 share no edge. H1 uses the front-back edges YB, YG, RB and GR. H2 uses the left-right edges RG, RB, BY and YG as its own edges, so the two lists are different edges with the same colours. The solution exists.' }]);
})();

/* ================= Split H1 and H2 for exercises 1.49 and 1.50 ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  function onlyGroup(src, group, label) {
    var base = C[src];
    var edges = base.edges.filter(function (e) { return e.group === group; });
    var ids = edges.map(function (e) { return e.id; });
    var steps = base.steps.map(function (st) {
      return Object.assign({}, st, {
        show: st.show.filter(function (id) { return ids.indexOf(id) >= 0; }),
        hl: st.hl.filter(function (id) { return ids.indexOf(id) >= 0; }),
        deg: st.deg ? st.deg.filter(function (id) { return ids.indexOf(id) >= 0; }) : undefined
      });
    });
    return { kind: 'graph', label: label, w: base.w, h: base.h, nodes: base.nodes, edges: base.edges, steps: steps };
  }
  C['cubes-h1'] = onlyGroup('cubes', 'g1', 'Exercise 1.49: H1 alone');
  C['cubes-h2'] = onlyGroup('cubes', 'g2', 'Exercise 1.49: H2 alone');

  var P = C['case150'];
  var nodes = P.nodes;
  var h2steps = [
    { show: [], hl: [], hn: {}, text: 'H2 is the other side pair of each cube. In each case of exercise 1.50, cubes 3 and 4 give H2 the edges that H1 did not take.' },
    { show: ['c3YB', 'c4BR'], hl: ['c3YB', 'c4BR'], hn: {}, text: 'Case 1: H1 took R and G (cube 3) and Y and G (cube 4). So H2 takes Y and B (cube 3) and B and R (cube 4).' },
    { show: ['c3YB', 'c4YG'], hl: ['c3YB', 'c4YG'], hn: {}, text: 'Case 2: H1 took R and G (cube 3) and B and R (cube 4). So H2 takes Y and B (cube 3) and Y and G (cube 4).' },
    { show: ['c3RG', 'c4BR'], hl: ['c3RG', 'c4BR'], hn: {}, text: 'Case 3: H1 took Y and B (cube 3) and Y and G (cube 4). So H2 takes R and G (cube 3) and B and R (cube 4).' },
    { show: ['c3RG', 'c4YG'], hl: ['c3RG', 'c4YG'], hn: {}, text: 'Case 4: H1 took Y and B (cube 3) and B and R (cube 4). So H2 takes R and G (cube 3) and Y and G (cube 4).' },
    { show: [], hl: [], hn: {}, text: 'Each H2 also needs one edge from cubes 1 and 2, and every vertex of degree 2. Because H1 already fails in every case, no stacking exists. The H2 cases are shown for completeness.' }
  ];
  C['case150-h2'] = { kind: 'graph', label: 'Exercise 1.50: H2 for each case', w: P.w, h: P.h, nodes: nodes, edges: P.edges, steps: h2steps };
  C['case150'] = Object.assign({}, P, { label: 'Exercise 1.50: H1 cases' });
})();

/* ================= PP 1 full walk-through: allowable states and the whole solution ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  C['pp1-states'] = { kind: 'boat', label: 'PP 1: the allowable states', states: [
    { L: ['W', 'G'], R: ['F', 'C'], boat: 'R' },
    { L: ['F', 'W', 'G', 'C'], R: [], boat: 'L' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'R' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'L' },
    { L: ['G'], R: ['F', 'W', 'C'], boat: 'R' },
    { L: ['F', 'G', 'W'], R: ['C'], boat: 'L' },
    { L: ['G', 'C'], R: ['F', 'W'], boat: 'R' },
    { L: ['W'], R: ['F', 'G', 'C'], boat: 'R' },
    { L: ['C'], R: ['F', 'W', 'G'], boat: 'R' },
    { L: ['F', 'C'], R: ['W', 'G'], boat: 'L' },
    { L: ['F', 'W', 'C'], R: ['G'], boat: 'L' },
    { L: [], R: ['F', 'W', 'G', 'C'], boat: 'R' }
  ], texts: [
    'Not allowed: the wolf and goat are on the first bank with no farmer. The wolf would eat the goat, so this state is removed.',
    'Allowed: the start. Everything is on the first bank.',
    'Allowed: the goat is with the farmer on the second bank. The wolf and cabbage are alone on the first bank, which is safe.',
    'Allowed: the farmer is back on the first bank. The wolf and cabbage are there with him.',
    'Allowed: the goat is alone on the first bank. That is safe, because there is no wolf or cabbage with it.',
    'Allowed: the farmer is on the first bank with the wolf and the goat. Only the cabbage is on the second bank.',
    'Allowed: the goat and the cabbage are on the first bank with no farmer. That is not safe, so this state is removed.',
    'Allowed: only the wolf is on the first bank, with no farmer. Safe.',
    'Allowed: only the cabbage is on the first bank. Safe.',
    'Allowed: the farmer and the cabbage are on the first bank, with the wolf and goat on the second bank.',
    'Allowed: the farmer, the wolf and the cabbage are on the first bank. The goat is alone on the second bank. Safe.',
    'Allowed: the goal. Everything is on the second bank.'
  ] };

  var sol = [
    { L: ['F', 'W', 'G', 'C'], R: [], boat: 'L' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'R' },
    { L: ['F', 'W', 'C'], R: ['G'], boat: 'L' },
    { L: ['W'], R: ['F', 'G', 'C'], boat: 'R' },
    { L: ['F', 'W', 'G'], R: ['C'], boat: 'L' },
    { L: ['G'], R: ['F', 'W', 'C'], boat: 'R' },
    { L: ['F', 'G'], R: ['W', 'C'], boat: 'L' },
    { L: [], R: ['F', 'W', 'G', 'C'], boat: 'R' }
  ];
  C['pp1-notation'] = { kind: 'boat', label: 'PP 1: solution 1, crossing by crossing', states: sol, texts: [
    'Start: F, W, G and C are on the first bank. The boat is on the first bank with the farmer.',
    'Crossing 1: the farmer takes the goat across. Left: W and C. Right: F and G. The wolf and cabbage are safe without the farmer.',
    'Crossing 2: the farmer rows back alone. Left: F, W and C. Right: G.',
    'Crossing 3: the farmer takes the cabbage across. Left: W. Right: F, G and C. The wolf is alone, which is safe.',
    'Crossing 4: the farmer brings the goat back. Left: F, W and G. Right: C.',
    'Crossing 5: the farmer takes the wolf across. Left: G. Right: F, W and C. The goat is alone, which is safe.',
    'Crossing 6: the farmer rows back alone. Left: F and G. Right: W and C.',
    'Crossing 7: the farmer takes the goat across. Everything is on the second bank. Solved in seven crossings.'
  ] };
})();

/* ================= PP 1: allowable states, corrected list ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  C['pp1-states'] = { kind: 'boat', label: 'PP 1: the allowable states', states: [
    { L: ['W', 'G'], R: ['F', 'C'], boat: 'R' },
    { L: ['F', 'W', 'G', 'C'], R: [], boat: 'L' },
    { L: ['F', 'G', 'C'], R: ['W'], boat: 'L' },
    { L: ['F', 'W', 'C'], R: ['G'], boat: 'L' },
    { L: ['F', 'W', 'G'], R: ['C'], boat: 'L' },
    { L: ['F', 'G'], R: ['W', 'C'], boat: 'L' },
    { L: [], R: ['F', 'W', 'G', 'C'], boat: 'R' },
    { L: ['W'], R: ['F', 'G', 'C'], boat: 'R' },
    { L: ['G'], R: ['F', 'W', 'C'], boat: 'R' },
    { L: ['C'], R: ['F', 'W', 'G'], boat: 'R' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'R' }
  ], texts: [
    'Not allowed. The farmer is on the second bank. The wolf and goat are alone on the first bank, so the wolf would eat the goat.',
    'Allowed (1 of 10): the start. Everything is on the first bank with the farmer.',
    'Allowed (2 of 10): the farmer, goat and cabbage are together. The wolf is alone on the second bank, which is safe.',
    'Allowed (3 of 10): the farmer, wolf and cabbage are together. The goat is alone on the second bank, which is safe.',
    'Allowed (4 of 10): the farmer, wolf and goat are together. The cabbage is alone on the second bank, which is safe.',
    'Allowed (5 of 10): the farmer and goat are on the first bank. The wolf and cabbage are together on the second bank, which is safe.',
    'Allowed (6 of 10): the goal. Everything is on the second bank with the farmer.',
    'Allowed (7 of 10): the wolf is alone on the first bank, with the farmer on the second bank. Safe.',
    'Allowed (8 of 10): the goat is alone on the first bank. Safe.',
    'Allowed (9 of 10): the cabbage is alone on the first bank. Safe.',
    'Allowed (10 of 10): the wolf and cabbage are on the first bank with no farmer. Safe, because the wolf and cabbage are not a forbidden pair.',
    'Summary: of all the ways to split the four items, ten states are allowed. The others leave the wolf with the goat, or the goat with the cabbage, with no farmer.'
  ] };
})();


/* ================= PP 2 and PP 3 state graphs (generated) ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  C["pp2-graph"] = {"kind": "graph", "label": "PP 2: state graph (jealous husbands)", "w": 860, "h": 360, "r": 12, "nodes": [{"id": "S0", "x": 60, "y": 180, "label": "S0"}, {"id": "S1", "x": 183, "y": 63, "label": "S1"}, {"id": "S2", "x": 183, "y": 110, "label": "S2"}, {"id": "S3", "x": 183, "y": 157, "label": "S3"}, {"id": "S4", "x": 183, "y": 203, "label": "S4"}, {"id": "S5", "x": 183, "y": 250, "label": "S5"}, {"id": "S6", "x": 183, "y": 297, "label": "S6"}, {"id": "S7", "x": 307, "y": 110, "label": "S7"}, {"id": "S8", "x": 307, "y": 250, "label": "S8"}, {"id": "S9", "x": 430, "y": 110, "label": "S9"}, {"id": "S10", "x": 430, "y": 250, "label": "S10"}, {"id": "S11", "x": 553, "y": 87, "label": "S11"}, {"id": "S12", "x": 553, "y": 180, "label": "S12"}, {"id": "S13", "x": 553, "y": 273, "label": "S13"}, {"id": "S14", "x": 677, "y": 180, "label": "S14"}, {"id": "S15", "x": 800, "y": 87, "label": "S15"}, {"id": "S16", "x": 800, "y": 180, "label": "S16"}, {"id": "S17", "x": 800, "y": 273, "label": "S17"}], "edges": [{"id": "e0", "a": "S0", "b": "S1"}, {"id": "e1", "a": "S0", "b": "S2"}, {"id": "e2", "a": "S0", "b": "S3"}, {"id": "e3", "a": "S0", "b": "S4"}, {"id": "e4", "a": "S0", "b": "S5"}, {"id": "e5", "a": "S0", "b": "S6"}, {"id": "e6", "a": "S4", "b": "S7"}, {"id": "e7", "a": "S5", "b": "S8"}, {"id": "e8", "a": "S6", "b": "S8"}, {"id": "e9", "a": "S6", "b": "S7"}, {"id": "e10", "a": "S7", "b": "S9"}, {"id": "e11", "a": "S8", "b": "S10"}, {"id": "e12", "a": "S9", "b": "S11"}, {"id": "e13", "a": "S9", "b": "S12"}, {"id": "e14", "a": "S10", "b": "S13"}, {"id": "e15", "a": "S10", "b": "S12"}, {"id": "e16", "a": "S11", "b": "S14"}, {"id": "e17", "a": "S12", "b": "S14"}, {"id": "e18", "a": "S13", "b": "S14"}, {"id": "e19", "a": "S14", "b": "S15"}, {"id": "e20", "a": "S14", "b": "S16"}, {"id": "e21", "a": "S14", "b": "S17"}], "steps": [{"show": [], "hl": [], "hn": {"S0": "start", "S14": "goal"}, "text": "The state graph. Each vertex S0 to S17 is an allowed state. Each edge is one legal boat trip. Start at S0 and reach the goal S14. The path below is a shortest path."}, {"show": ["e3"], "hl": ["e3"], "hn": {"S0": "start", "S14": "goal", "S4": "cur"}, "text": "Crossing 1. first bank: H2 W2 | second bank: H1 W1 | boat on the second bank."}, {"show": ["e3", "e6"], "hl": ["e6"], "hn": {"S0": "start", "S14": "goal", "S7": "cur"}, "text": "Crossing 2. first bank: H1 H2 W2 | second bank: W1 | boat on the first bank."}, {"show": ["e3", "e6", "e10"], "hl": ["e10"], "hn": {"S0": "start", "S14": "goal", "S9": "cur"}, "text": "Crossing 3. first bank: W2 | second bank: H1 H2 W1 | boat on the second bank."}, {"show": ["e3", "e6", "e10", "e12"], "hl": ["e12"], "hn": {"S0": "start", "S14": "goal", "S11": "cur"}, "text": "Crossing 4. first bank: H2 W2 | second bank: H1 W1 | boat on the first bank."}, {"show": ["e3", "e6", "e10", "e12", "e16"], "hl": ["e16"], "hn": {"S0": "start", "S14": "cur"}, "text": "Crossing 5. first bank: (nothing) | second bank: H1 H2 W1 W2 | boat on the second bank."}, {"show": ["e3", "e6", "e10", "e12", "e16"], "hl": [], "hn": {"S14": "goal"}, "text": "Goal reached in 5 crossings. This is the shortest path, because breadth-first search finds the fewest moves."}]};
  C["pp3-graph"] = {"kind": "graph", "label": "PP 3: state graph (three jealous wives)", "w": 960, "h": 420, "r": 12, "nodes": [{"id": "S0", "x": 60, "y": 210, "label": "S0"}, {"id": "S1", "x": 130, "y": 59, "label": "S1"}, {"id": "S2", "x": 130, "y": 97, "label": "S2"}, {"id": "S3", "x": 130, "y": 134, "label": "S3"}, {"id": "S4", "x": 130, "y": 172, "label": "S4"}, {"id": "S5", "x": 130, "y": 210, "label": "S5"}, {"id": "S6", "x": 130, "y": 248, "label": "S6"}, {"id": "S7", "x": 130, "y": 286, "label": "S7"}, {"id": "S8", "x": 130, "y": 323, "label": "S8"}, {"id": "S9", "x": 130, "y": 361, "label": "S9"}, {"id": "S10", "x": 200, "y": 97, "label": "S10"}, {"id": "S11", "x": 200, "y": 210, "label": "S11"}, {"id": "S12", "x": 200, "y": 323, "label": "S12"}, {"id": "S13", "x": 270, "y": 210, "label": "S13"}, {"id": "S14", "x": 340, "y": 97, "label": "S14"}, {"id": "S15", "x": 340, "y": 210, "label": "S15"}, {"id": "S16", "x": 340, "y": 323, "label": "S16"}, {"id": "S17", "x": 410, "y": 97, "label": "S17"}, {"id": "S18", "x": 410, "y": 210, "label": "S18"}, {"id": "S19", "x": 410, "y": 323, "label": "S19"}, {"id": "S20", "x": 480, "y": 97, "label": "S20"}, {"id": "S21", "x": 480, "y": 210, "label": "S21"}, {"id": "S22", "x": 480, "y": 323, "label": "S22"}, {"id": "S23", "x": 550, "y": 97, "label": "S23"}, {"id": "S24", "x": 550, "y": 210, "label": "S24"}, {"id": "S25", "x": 550, "y": 323, "label": "S25"}, {"id": "S26", "x": 620, "y": 210, "label": "S26"}, {"id": "S27", "x": 690, "y": 97, "label": "S27"}, {"id": "S28", "x": 690, "y": 210, "label": "S28"}, {"id": "S29", "x": 690, "y": 323, "label": "S29"}, {"id": "S30", "x": 760, "y": 68, "label": "S30"}, {"id": "S31", "x": 760, "y": 125, "label": "S31"}, {"id": "S32", "x": 760, "y": 182, "label": "S32"}, {"id": "S33", "x": 760, "y": 238, "label": "S33"}, {"id": "S34", "x": 760, "y": 295, "label": "S34"}, {"id": "S35", "x": 760, "y": 352, "label": "S35"}, {"id": "S36", "x": 830, "y": 210, "label": "S36"}, {"id": "S37", "x": 900, "y": 97, "label": "S37"}, {"id": "S38", "x": 900, "y": 210, "label": "S38"}, {"id": "S39", "x": 900, "y": 323, "label": "S39"}], "edges": [{"id": "e0", "a": "S0", "b": "S1"}, {"id": "e1", "a": "S0", "b": "S2"}, {"id": "e2", "a": "S0", "b": "S3"}, {"id": "e3", "a": "S0", "b": "S4"}, {"id": "e4", "a": "S0", "b": "S5"}, {"id": "e5", "a": "S0", "b": "S6"}, {"id": "e6", "a": "S0", "b": "S7"}, {"id": "e7", "a": "S0", "b": "S8"}, {"id": "e8", "a": "S0", "b": "S9"}, {"id": "e9", "a": "S4", "b": "S10"}, {"id": "e10", "a": "S4", "b": "S11"}, {"id": "e11", "a": "S5", "b": "S12"}, {"id": "e12", "a": "S5", "b": "S11"}, {"id": "e13", "a": "S6", "b": "S11"}, {"id": "e14", "a": "S7", "b": "S12"}, {"id": "e15", "a": "S7", "b": "S10"}, {"id": "e16", "a": "S8", "b": "S10"}, {"id": "e17", "a": "S9", "b": "S12"}, {"id": "e18", "a": "S10", "b": "S13"}, {"id": "e19", "a": "S11", "b": "S13"}, {"id": "e20", "a": "S12", "b": "S13"}, {"id": "e21", "a": "S13", "b": "S14"}, {"id": "e22", "a": "S13", "b": "S15"}, {"id": "e23", "a": "S13", "b": "S16"}, {"id": "e24", "a": "S14", "b": "S17"}, {"id": "e25", "a": "S15", "b": "S18"}, {"id": "e26", "a": "S16", "b": "S19"}, {"id": "e27", "a": "S17", "b": "S20"}, {"id": "e28", "a": "S17", "b": "S21"}, {"id": "e29", "a": "S18", "b": "S20"}, {"id": "e30", "a": "S18", "b": "S22"}, {"id": "e31", "a": "S19", "b": "S21"}, {"id": "e32", "a": "S19", "b": "S22"}, {"id": "e33", "a": "S20", "b": "S23"}, {"id": "e34", "a": "S21", "b": "S24"}, {"id": "e35", "a": "S22", "b": "S25"}, {"id": "e36", "a": "S23", "b": "S26"}, {"id": "e37", "a": "S24", "b": "S26"}, {"id": "e38", "a": "S25", "b": "S26"}, {"id": "e39", "a": "S26", "b": "S27"}, {"id": "e40", "a": "S26", "b": "S28"}, {"id": "e41", "a": "S26", "b": "S29"}, {"id": "e42", "a": "S27", "b": "S30"}, {"id": "e43", "a": "S27", "b": "S31"}, {"id": "e44", "a": "S27", "b": "S32"}, {"id": "e45", "a": "S28", "b": "S33"}, {"id": "e46", "a": "S28", "b": "S31"}, {"id": "e47", "a": "S28", "b": "S34"}, {"id": "e48", "a": "S29", "b": "S33"}, {"id": "e49", "a": "S29", "b": "S30"}, {"id": "e50", "a": "S29", "b": "S35"}, {"id": "e51", "a": "S30", "b": "S36"}, {"id": "e52", "a": "S31", "b": "S36"}, {"id": "e53", "a": "S32", "b": "S36"}, {"id": "e54", "a": "S33", "b": "S36"}, {"id": "e55", "a": "S34", "b": "S36"}, {"id": "e56", "a": "S35", "b": "S36"}, {"id": "e57", "a": "S36", "b": "S37"}, {"id": "e58", "a": "S36", "b": "S38"}, {"id": "e59", "a": "S36", "b": "S39"}], "steps": [{"show": [], "hl": [], "hn": {"S0": "start", "S36": "goal"}, "text": "The state graph. Each vertex S0 to S39 is an allowed state. Each edge is one legal boat trip. Start at S0 and reach the goal S36. The path below is a shortest path."}, {"show": ["e3"], "hl": ["e3"], "hn": {"S0": "start", "S36": "goal", "S4": "cur"}, "text": "Crossing 1. first bank: H3 W1 W2 W3 | second bank: H1 H2 | boat on the second bank."}, {"show": ["e3", "e9"], "hl": ["e9"], "hn": {"S0": "start", "S36": "goal", "S10": "cur"}, "text": "Crossing 2. first bank: H1 H3 W1 W2 W3 | second bank: H2 | boat on the first bank."}, {"show": ["e3", "e9", "e18"], "hl": ["e18"], "hn": {"S0": "start", "S36": "goal", "S13": "cur"}, "text": "Crossing 3. first bank: W1 W2 W3 | second bank: H1 H2 H3 | boat on the second bank."}, {"show": ["e3", "e9", "e18", "e21"], "hl": ["e21"], "hn": {"S0": "start", "S36": "goal", "S14": "cur"}, "text": "Crossing 4. first bank: H1 W1 W2 W3 | second bank: H2 H3 | boat on the first bank."}, {"show": ["e3", "e9", "e18", "e21", "e24"], "hl": ["e24"], "hn": {"S0": "start", "S36": "goal", "S17": "cur"}, "text": "Crossing 5. first bank: H1 W1 | second bank: H2 H3 W2 W3 | boat on the second bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27"], "hl": ["e27"], "hn": {"S0": "start", "S36": "goal", "S20": "cur"}, "text": "Crossing 6. first bank: H1 H2 W1 W2 | second bank: H3 W3 | boat on the first bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33"], "hl": ["e33"], "hn": {"S0": "start", "S36": "goal", "S23": "cur"}, "text": "Crossing 7. first bank: H1 H2 | second bank: H3 W1 W2 W3 | boat on the second bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33", "e36"], "hl": ["e36"], "hn": {"S0": "start", "S36": "goal", "S26": "cur"}, "text": "Crossing 8. first bank: H1 H2 H3 | second bank: W1 W2 W3 | boat on the first bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33", "e36", "e39"], "hl": ["e39"], "hn": {"S0": "start", "S36": "goal", "S27": "cur"}, "text": "Crossing 9. first bank: H3 | second bank: H1 H2 W1 W2 W3 | boat on the second bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33", "e36", "e39", "e42"], "hl": ["e42"], "hn": {"S0": "start", "S36": "goal", "S30": "cur"}, "text": "Crossing 10. first bank: H1 H3 | second bank: H2 W1 W2 W3 | boat on the first bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33", "e36", "e39", "e42", "e51"], "hl": ["e51"], "hn": {"S0": "start", "S36": "cur"}, "text": "Crossing 11. first bank: (nothing) | second bank: H1 H2 H3 W1 W2 W3 | boat on the second bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33", "e36", "e39", "e42", "e51"], "hl": [], "hn": {"S36": "goal"}, "text": "Goal reached in 11 crossings. This is the shortest path, because breadth-first search finds the fewest moves."}]};
})();

/* PP 4 state graph (generated) */
(function () { window.VIZ_CONFIGS['pp4-graph'] = {"kind": "graph", "label": "PP 4: state graph (water jugs)", "w": 900, "h": 380, "r": 14, "nodes": [{"id": "S0", "x": 60, "y": 190, "label": "0,0", "sub": ""}, {"id": "S1", "x": 171, "y": 115, "label": "0,5", "sub": ""}, {"id": "S2", "x": 171, "y": 265, "label": "3,0", "sub": ""}, {"id": "S3", "x": 283, "y": 90, "label": "0,3", "sub": ""}, {"id": "S4", "x": 283, "y": 190, "label": "3,2", "sub": ""}, {"id": "S5", "x": 283, "y": 290, "label": "3,5", "sub": ""}, {"id": "S6", "x": 394, "y": 115, "label": "0,2", "sub": ""}, {"id": "S7", "x": 394, "y": 265, "label": "3,3", "sub": ""}, {"id": "S8", "x": 506, "y": 115, "label": "1,5", "sub": ""}, {"id": "S9", "x": 506, "y": 265, "label": "2,0", "sub": ""}, {"id": "S10", "x": 617, "y": 115, "label": "1,0", "sub": ""}, {"id": "S11", "x": 617, "y": 265, "label": "2,5", "sub": ""}, {"id": "S12", "x": 729, "y": 115, "label": "0,1", "sub": ""}, {"id": "S13", "x": 729, "y": 265, "label": "3,4", "sub": ""}, {"id": "S14", "x": 840, "y": 115, "label": "0,4", "sub": ""}, {"id": "S15", "x": 840, "y": 265, "label": "3,1", "sub": ""}], "edges": [{"id": "a0", "a": "S0", "b": "S2", "dir": true}, {"id": "a1", "a": "S0", "b": "S1", "dir": true}, {"id": "a2", "a": "S2", "b": "S5", "dir": true}, {"id": "a3", "a": "S2", "b": "S0", "dir": true}, {"id": "a4", "a": "S2", "b": "S3", "dir": true}, {"id": "a5", "a": "S1", "b": "S5", "dir": true}, {"id": "a6", "a": "S1", "b": "S0", "dir": true}, {"id": "a7", "a": "S1", "b": "S4", "dir": true}, {"id": "a8", "a": "S5", "b": "S1", "dir": true}, {"id": "a9", "a": "S5", "b": "S2", "dir": true}, {"id": "a10", "a": "S3", "b": "S7", "dir": true}, {"id": "a11", "a": "S3", "b": "S1", "dir": true}, {"id": "a12", "a": "S3", "b": "S0", "dir": true}, {"id": "a13", "a": "S3", "b": "S2", "dir": true}, {"id": "a14", "a": "S4", "b": "S5", "dir": true}, {"id": "a15", "a": "S4", "b": "S6", "dir": true}, {"id": "a16", "a": "S4", "b": "S2", "dir": true}, {"id": "a17", "a": "S4", "b": "S1", "dir": true}, {"id": "a18", "a": "S7", "b": "S5", "dir": true}, {"id": "a19", "a": "S7", "b": "S3", "dir": true}, {"id": "a20", "a": "S7", "b": "S2", "dir": true}, {"id": "a21", "a": "S7", "b": "S8", "dir": true}, {"id": "a22", "a": "S6", "b": "S4", "dir": true}, {"id": "a23", "a": "S6", "b": "S1", "dir": true}, {"id": "a24", "a": "S6", "b": "S0", "dir": true}, {"id": "a25", "a": "S6", "b": "S9", "dir": true}, {"id": "a26", "a": "S8", "b": "S5", "dir": true}, {"id": "a27", "a": "S8", "b": "S1", "dir": true}, {"id": "a28", "a": "S8", "b": "S10", "dir": true}, {"id": "a29", "a": "S8", "b": "S7", "dir": true}, {"id": "a30", "a": "S9", "b": "S2", "dir": true}, {"id": "a31", "a": "S9", "b": "S11", "dir": true}, {"id": "a32", "a": "S9", "b": "S0", "dir": true}, {"id": "a33", "a": "S9", "b": "S6", "dir": true}, {"id": "a34", "a": "S10", "b": "S2", "dir": true}, {"id": "a35", "a": "S10", "b": "S8", "dir": true}, {"id": "a36", "a": "S10", "b": "S0", "dir": true}, {"id": "a37", "a": "S10", "b": "S12", "dir": true}, {"id": "a38", "a": "S11", "b": "S5", "dir": true}, {"id": "a39", "a": "S11", "b": "S1", "dir": true}, {"id": "a40", "a": "S11", "b": "S9", "dir": true}, {"id": "a41", "a": "S11", "b": "S13", "dir": true}, {"id": "a42", "a": "S12", "b": "S15", "dir": true}, {"id": "a43", "a": "S12", "b": "S1", "dir": true}, {"id": "a44", "a": "S12", "b": "S0", "dir": true}, {"id": "a45", "a": "S12", "b": "S10", "dir": true}, {"id": "a46", "a": "S13", "b": "S5", "dir": true}, {"id": "a47", "a": "S13", "b": "S14", "dir": true}, {"id": "a48", "a": "S13", "b": "S2", "dir": true}, {"id": "a49", "a": "S13", "b": "S11", "dir": true}, {"id": "a50", "a": "S15", "b": "S5", "dir": true}, {"id": "a51", "a": "S15", "b": "S12", "dir": true}, {"id": "a52", "a": "S15", "b": "S2", "dir": true}, {"id": "a53", "a": "S15", "b": "S14", "dir": true}, {"id": "a54", "a": "S14", "b": "S13", "dir": true}, {"id": "a55", "a": "S14", "b": "S1", "dir": true}, {"id": "a56", "a": "S14", "b": "S0", "dir": true}, {"id": "a57", "a": "S14", "b": "S15", "dir": true}], "steps": [{"show": [], "hl": [], "hn": {"S0": "start", "S8": "goal"}, "text": "The state graph. A state is (a, b): a gallons in the 3-gallon jug and b gallons in the 5-gallon jug. Each arc is one allowed action. The start is (0, 0). The goal is any state with 1 gallon in the 3-gallon jug, such as (1, 5)."}, {"show": ["a0"], "hl": ["a0"], "hn": {"S0": "start", "S2": "cur"}, "text": "Step 1: fill 3. Now the 3-gallon jug has 3 and the 5-gallon jug has 0."}, {"show": ["a0", "a4"], "hl": ["a4"], "hn": {"S0": "start", "S3": "cur"}, "text": "Step 2: pour 3 into 5. Now the 3-gallon jug has 0 and the 5-gallon jug has 3."}, {"show": ["a0", "a4", "a10"], "hl": ["a10"], "hn": {"S0": "start", "S7": "cur"}, "text": "Step 3: fill 3. Now the 3-gallon jug has 3 and the 5-gallon jug has 3."}, {"show": ["a0", "a4", "a10", "a21"], "hl": ["a21"], "hn": {"S0": "start", "S8": "cur"}, "text": "Step 4: pour 3 into 5. Now the 3-gallon jug has 1 and the 5-gallon jug has 5."}, {"show": ["a0", "a4", "a10", "a21"], "hl": [], "hn": {"S8": "goal"}, "text": "Goal: (1, 5). The 3-gallon jug holds exactly 1 gallon. The path has 4 arcs, and breadth-first search gives the shortest path."}]}; })();

/* ================= Chapter 1 theory figures (not covered in Sections 1 and 2) ================= */
(function () {
  var C = window.VIZ_CONFIGS;

  C['th-iso'] = { kind: 'graph', label: 'Isomorphism: two paths with different labels', w: 640, h: 220, r: 16,
    nodes: [
      { id: 'a', x: 50, y: 90, label: 'a' }, { id: 'b', x: 150, y: 90, label: 'b' },
      { id: 'c', x: 250, y: 90, label: 'c' }, { id: 'd', x: 350, y: 90, label: 'd' },
      { id: 'A', x: 380, y: 90, label: 'A' }, { id: 'B', x: 480, y: 90, label: 'B' },
      { id: 'C', x: 580, y: 90, label: 'C' }, { id: 'D', x: 680, y: 90, label: 'D' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' },
      { id: 'AC', a: 'A', b: 'C' }, { id: 'CB', a: 'C', b: 'B' }, { id: 'BD', a: 'B', b: 'D' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'Two graphs with 4 vertices each. The labels are different, but the shape may be the same.' },
      { show: ['ab', 'bc', 'cd'], hl: [], hn: {}, text: 'Left graph: a path a, b, c, d. Its edges are ab, bc and cd.' },
      { show: ['AC', 'CB', 'BD'], hl: [], hn: {}, text: 'Right graph: a path A, C, B, D. Its edges are AC, CB and BD.' },
      { show: ['AC', 'CB', 'BD', 'ab', 'bc', 'cd'], hl: ['ab', 'bc', 'cd'], hn: {}, tag: { a: 'a to A', b: 'b to C', c: 'c to B', d: 'd to D', A: '', C: '', B: '', D: '' }, text: 'Pair the vertices: a with A, b with C, c with B, d with D. Each edge of the left graph now matches an edge of the right graph: ab with AC, bc with CB, cd with BD.' },
      { show: ['AC', 'CB', 'BD', 'ab', 'bc', 'cd'], hl: [], hn: {}, text: 'The pairing keeps adjacency, so the two graphs are <b>isomorphic</b>. Labels do not matter, only which vertices are joined.' }
    ]
  };

  C['th-comp'] = { kind: 'graph', label: 'Components of a disconnected graph', w: 640, h: 220, r: 16,
    nodes: [
      { id: 'p', x: 90, y: 60, label: 'p' }, { id: 'q', x: 40, y: 150, label: 'q' }, { id: 'r', x: 140, y: 150, label: 'r' },
      { id: 's', x: 300, y: 80, label: 's' }, { id: 't', x: 380, y: 80, label: 't' },
      { id: 'u', x: 530, y: 110, label: 'u' }
    ],
    edges: [
      { id: 'pq', a: 'p', b: 'q' }, { id: 'qr', a: 'q', b: 'r' }, { id: 'pr', a: 'p', b: 'r' },
      { id: 'st', a: 's', b: 't' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'A graph G with three pieces. There is no path between pieces.' },
      { show: ['pq', 'qr', 'pr'], hl: ['pq', 'qr', 'pr'], hn: { p: 'c1', q: 'c1', r: 'c1' }, text: 'Piece 1: a triangle. Every two of p, q, r are joined, so this piece is <b>connected</b>.' },
      { show: ['pq', 'qr', 'pr', 'st'], hl: ['st'], hn: { p: 'c1', q: 'c1', r: 'c1', s: 'c2', t: 'c2' }, text: 'Piece 2: the edge st. It is connected too, and it is a separate piece from the triangle.' },
      { show: ['pq', 'qr', 'pr', 'st'], hl: [], hn: { p: 'c1', q: 'c1', r: 'c1', s: 'c2', t: 'c2', u: 'c2' }, text: 'Piece 3: the single vertex u. A single vertex is also connected, so it is a piece of its own.' },
      { show: ['pq', 'qr', 'pr', 'st'], hl: [], hn: { p: 'c1', q: 'c1', r: 'c1', s: 'c2', t: 'c2', u: 'c2' }, text: 'Each connected piece is a <b>component</b>. G has three components.' }
    ]
  };

  C['th-del'] = { kind: 'graph', label: 'Deleting an edge and deleting a vertex', w: 640, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 60, y: 40, label: 'a' }, { id: 'b', x: 200, y: 40, label: 'b' },
      { id: 'c', x: 200, y: 180, label: 'c' }, { id: 'd', x: 60, y: 180, label: 'd' },
      { id: 'a2', x: 360, y: 40, label: 'a' }, { id: 'b2', x: 500, y: 40, label: 'b' },
      { id: 'c2', x: 500, y: 180, label: 'c' }, { id: 'd2', x: 360, y: 180, label: 'd' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' }, { id: 'da', a: 'd', b: 'a' },
      { id: 'ac', a: 'a', b: 'c' },
      { id: 'ab2', a: 'a2', b: 'b2' }, { id: 'bc2', a: 'b2', b: 'c2' }, { id: 'cd2', a: 'c2', b: 'd2' }, { id: 'da2', a: 'd2', b: 'a2' }
    ],
    steps: [
      { show: ['ab', 'bc', 'cd', 'da', 'ac'], hl: [], hn: {}, text: 'The graph G on vertices a, b, c, d. Its edges are ab, bc, cd, da and ac.' },
      { show: ['ab', 'bc', 'cd', 'da'], hl: [], hn: {}, text: '<b>G - ac</b>: delete the edge ac only. All four vertices stay. The result has 4 edges.' },
      { show: ['ab2', 'bc2', 'cd2', 'da2'], hl: [], hn: {}, text: 'Right: the graph G - ac. It has the same four vertices and the four edges that remain.' }
    ]
  };

  C['th-con'] = { kind: 'graph', label: 'Contracting an edge', w: 640, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 60, y: 40, label: 'a' }, { id: 'b', x: 200, y: 40, label: 'b' },
      { id: 'c', x: 200, y: 180, label: 'c' }, { id: 'd', x: 60, y: 180, label: 'd' },
      { id: 'x', x: 460, y: 110, label: 'a=c', sub: 'from a and c' }, { id: 'b2', x: 340, y: 40, label: 'b' }, { id: 'd2', x: 340, y: 180, label: 'd' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' }, { id: 'da', a: 'd', b: 'a' },
      { id: 'ac', a: 'a', b: 'c' },
      { id: 'xb1', a: 'b2', b: 'x' }, { id: 'xb2', a: 'b2', b: 'x', off: 14 }, { id: 'xd1', a: 'd2', b: 'x' }, { id: 'xd2', a: 'd2', b: 'x', off: 14 }
    ],
    steps: [
      { show: ['ab', 'bc', 'cd', 'da', 'ac'], hl: ['ac'], hn: {}, text: 'Left: G. The edge ac joins a and c. We contract it.' },
      { show: ['xb1', 'xb2', 'xd1', 'xd2'], hl: [], hn: {}, text: 'Right: G \\ ac. The edge ac is removed, and its ends a and c become one vertex, shown as a=c.' },
      { show: ['xb1', 'xb2', 'xd1', 'xd2'], hl: ['xb1', 'xb2'], hn: {}, text: 'The edges ab and bc both join b to the new vertex, so they become <b>multiple edges</b>. The same happens for cd and da.' }
    ]
  };

  C['th-mat'] = { kind: 'graph', label: 'Labelled edges for the matrices', w: 360, h: 240, r: 16,
    nodes: [
      { id: '1', x: 70, y: 60, label: '1' }, { id: '2', x: 220, y: 60, label: '2' },
      { id: '3', x: 140, y: 180, label: '3' }, { id: '4', x: 300, y: 180, label: '4' }
    ],
    edges: [
      { id: 'e1', a: '1', b: '2', label: 'e1' }, { id: 'e2', a: '2', b: '3', label: 'e2' },
      { id: 'e3', a: '3', b: '1', label: 'e3' }, { id: 'e4', a: '3', b: '4', label: 'e4' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'Number the vertices 1, 2, 3, 4 and name the edges e1, e2, e3, e4.' },
      { show: ['e1', 'e2', 'e3', 'e4'], hl: [], hn: {}, text: 'The adjacency matrix counts edges between vertex pairs. The incidence matrix marks which vertex is on which edge. Both are written below.' }
    ]
  };

  C['th-bip'] = { kind: 'graph', label: 'Complete bipartite graph K(2,3)', w: 420, h: 300, r: 16,
    nodes: [
      { id: 'a1', x: 90, y: 90, label: 'a1' }, { id: 'a2', x: 90, y: 220, label: 'a2' },
      { id: 'b1', x: 330, y: 50, label: 'b1' }, { id: 'b2', x: 330, y: 150, label: 'b2' }, { id: 'b3', x: 330, y: 250, label: 'b3' }
    ],
    edges: [
      { id: 'a1b1', a: 'a1', b: 'b1' }, { id: 'a1b2', a: 'a1', b: 'b2' }, { id: 'a1b3', a: 'a1', b: 'b3' },
      { id: 'a2b1', a: 'a2', b: 'b1' }, { id: 'a2b2', a: 'a2', b: 'b2' }, { id: 'a2b3', a: 'a2', b: 'b3' }
    ],
    steps: [
      { show: [], hl: [], hn: { a1: 'c1', a2: 'c1', b1: 'c2', b2: 'c2', b3: 'c2' }, text: 'Two sets: A = {a1, a2} in green and B = {b1, b2, b3} in blue. Every edge must join A to B.' },
      { show: ['a1b1', 'a1b2', 'a1b3'], hl: ['a1b1', 'a1b2', 'a1b3'], hn: { a1: 'c1', a2: 'c1', b1: 'c2', b2: 'c2', b3: 'c2' }, text: 'a1 is joined to every vertex of B. That gives 3 edges.' },
      { show: ['a1b1', 'a1b2', 'a1b3', 'a2b1', 'a2b2', 'a2b3'], hl: ['a2b1', 'a2b2', 'a2b3'], hn: { a1: 'c1', a2: 'c1', b1: 'c2', b2: 'c2', b3: 'c2' }, text: 'a2 is joined to every vertex of B too. Now there are 6 edges, which is 2 times 3.' }
    ]
  };
})();

/* ================= Pending Chapter 1 exercises: figures ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var K33E = ['ux', 'uy', 'uz', 'vx', 'vy', 'vz', 'wx', 'wy', 'wz'];
  C['ex117-ge'] = { kind: 'graph', label: 'Exercise 1.17: G and G - e', w: 320, h: 230, r: 14,
    nodes: [
      { id: 'u', x: 50, y: 40, label: 'u' }, { id: 'v', x: 160, y: 40, label: 'v' }, { id: 'w', x: 270, y: 40, label: 'w' },
      { id: 'x', x: 50, y: 190, label: 'x' }, { id: 'y', x: 160, y: 190, label: 'y' }, { id: 'z', x: 270, y: 190, label: 'z' }
    ],
    edges: K33E.map(function (e) { return { id: e, a: e[0], b: e[1] }; }),
    steps: [
      { show: K33E, hl: ['ux'], hn: {}, text: 'G is the graph of Figure 1.3. Its nine edges join {u, v, w} to {x, y, z}. The edge e = ux is highlighted.' },
      { show: K33E.filter(function (e) { return e !== 'ux'; }), hl: [], hn: {}, text: 'G - e: delete ux. All six vertices stay. The graph now has eight edges.' }
    ] };
  C['ex117-con'] = { kind: 'graph', label: 'Exercise 1.17: G \\ e', w: 320, h: 230, r: 14,
    nodes: [
      { id: 'X', x: 50, y: 110, label: 'X', sub: 'u and x' }, { id: 'v', x: 160, y: 40, label: 'v' }, { id: 'w', x: 270, y: 40, label: 'w' },
      { id: 'y', x: 160, y: 190, label: 'y' }, { id: 'z', x: 270, y: 190, label: 'z' }
    ],
    edges: [
      { id: 'Xy', a: 'X', b: 'y' }, { id: 'Xz', a: 'X', b: 'z' }, { id: 'Xv', a: 'X', b: 'v' }, { id: 'Xw', a: 'X', b: 'w' },
      { id: 'vy', a: 'v', b: 'y' }, { id: 'vz', a: 'v', b: 'z' }, { id: 'wy', a: 'w', b: 'y' }, { id: 'wz', a: 'w', b: 'z' }
    ],
    steps: [
      { show: ['Xy', 'Xz', 'Xv', 'Xw', 'vy', 'vz', 'wy', 'wz'], hl: ['Xy', 'Xz', 'Xv', 'Xw'], hn: { X: 'c1' }, text: 'G \\ e: u and x are merged into one vertex X. The edges at u (uy, uz) and at x (vx, wx) now leave X.' }
    ] };
  C['ex123'] = { kind: 'graph', label: 'Exercise 1.23: the graph from the incidence matrix', w: 320, h: 260, r: 14,
    nodes: [
      { id: 'v1', x: 50, y: 50, label: 'v1' }, { id: 'v2', x: 200, y: 50, label: 'v2' }, { id: 'v3', x: 300, y: 50, label: 'v3' },
      { id: 'v4', x: 50, y: 210, label: 'v4' }, { id: 'v5', x: 200, y: 210, label: 'v5' }
    ],
    edges: [
      { id: 'e1', a: 'v4', b: 'v5' }, { id: 'e2', a: 'v2', b: 'v5' }, { id: 'e3', a: 'v1', b: 'v4' }, { id: 'e4', a: 'v1', b: 'v2' },
      { id: 'e5', a: 'v1', b: 'v4', off: 14 }, { id: 'e6', a: 'v1', b: 'v5' }, { id: 'e7', a: 'v1', b: 'v4', off: 28 }, { id: 'e8', a: 'v2', b: 'v3' }
    ],
    steps: [
      { show: ['e1', 'e2', 'e4', 'e6', 'e8'], hl: [], hn: {}, text: 'Each column of the matrix has exactly two 1s, so each column is one edge. Single edges: e1 = v4v5, e2 = v2v5, e4 = v1v2, e6 = v1v5, e8 = v2v3.' },
      { show: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8'], hl: ['e3', 'e5', 'e7'], hn: {}, text: 'Columns 3, 5 and 7 each have 1s in rows 1 and 4. So v1 and v4 are joined by three edges, e3, e5 and e7.' }
    ] };
})();
