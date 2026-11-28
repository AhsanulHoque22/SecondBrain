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

/* ================= k-cubes Q(1), Q(2), Q(3): step-through by bit ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  function allStrings(k) {
    var out = [], n = 1 << k;
    for (var i = 0; i < n; i++) { var s = ''; for (var b = k - 1; b >= 0; b--) s += ((i >> b) & 1); out.push(s); }
    return out;
  }
  function kcube(k, label, pos, w, h) {
    var labels = allStrings(k);
    var nodes = labels.map(function (l) { return { id: l, x: pos[l][0], y: pos[l][1], label: l }; });
    var edges = [], byBit = [];
    for (var p = 0; p < k; p++) byBit.push([]);
    for (var i = 0; i < labels.length; i++) for (var j = i + 1; j < labels.length; j++) {
      var diff = [], a = labels[i], b = labels[j];
      for (var q = 0; q < k; q++) if (a[q] !== b[q]) diff.push(q);
      if (diff.length === 1) {
        var id = 'e' + a + '_' + b;
        edges.push({ id: id, a: a, b: b });
        byBit[diff[0]].push(id);
      }
    }
    var steps = [{ show: [], hl: [], hn: {}, text: 'Q(' + k + ') has every ' + k + '-bit string as a vertex: 2 to the power ' + k + ' = ' + (1 << k) + ' vertices.' }];
    var shown = [];
    for (var p2 = 0; p2 < k; p2++) {
      shown = shown.concat(byBit[p2]);
      steps.push({ show: shown.slice(), hl: byBit[p2].slice(), hn: {}, deg: shown.slice(),
        text: 'Flip bit ' + (p2 + 1) + ': each vertex gets one new neighbour, the string with that bit changed. The degree is now ' + (p2 + 1) + '. This adds ' + byBit[p2].length + ' edges.' });
    }
    steps.push({ show: shown.slice(), hl: [], hn: {}, deg: shown.slice(),
      text: 'Each vertex has one neighbour per bit, so every vertex has degree ' + k + '. Edges: ' + (1 << k) + ' times ' + k + ' divided by 2 = ' + edges.length + ', which is ' + k + ' times 2 to the power ' + (k - 1) + '.' });
    C[label] = { kind: 'graph', label: 'The k-cube Q(' + k + ')', w: w, h: h, r: 14, nodes: nodes, edges: edges, steps: steps };
  }
  kcube(1, 'kcube1', { '0': [60, 100], '1': [240, 100] }, 300, 200);
  kcube(2, 'kcube2', { '00': [80, 170], '01': [80, 60], '11': [240, 60], '10': [240, 170] }, 320, 230);
  kcube(3, 'kcube3', { '000': [80, 170], '010': [80, 90], '110': [200, 90], '100': [200, 170],
                       '001': [140, 120], '011': [140, 40], '111': [260, 40], '101': [260, 120] }, 340, 230);
})();

/* ================= Union of two graphs with disjoint vertex-sets ================= */
(function () {
  window.VIZ_CONFIGS['th-union'] = { kind: 'graph', label: 'Union of two graphs with disjoint vertex-sets', w: 520, h: 230, r: 16,
    nodes: [
      { id: 'a', x: 70, y: 50, label: 'a' }, { id: 'b', x: 30, y: 150, label: 'b' }, { id: 'c', x: 110, y: 150, label: 'c' },
      { id: 'd', x: 320, y: 60, label: 'd' }, { id: 'e', x: 420, y: 60, label: 'e' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'ca', a: 'c', b: 'a' }, { id: 'de', a: 'd', b: 'e' }
    ],
    steps: [
      { show: ['ab', 'bc', 'ca'], hl: ['ab', 'bc', 'ca'], hn: { a: 'c1', b: 'c1', c: 'c1' }, text: 'G1: a triangle on the vertices a, b, c. Its vertex-set is {a, b, c}.' },
      { show: ['ab', 'bc', 'ca', 'de'], hl: ['de'], hn: { a: 'c1', b: 'c1', c: 'c1', d: 'c2', e: 'c2' }, text: 'G2: the edge de. Its vertex-set {d, e} is disjoint from {a, b, c}.' },
      { show: ['ab', 'bc', 'ca', 'de'], hl: [], hn: { a: 'c1', b: 'c1', c: 'c1', d: 'c2', e: 'c2' }, text: 'The union G1 U G2 has vertex-set {a, b, c, d, e} and edges ab, bc, ca, de. No edge joins the two parts, so the union is disconnected.' }
    ] };
})();

/* ================= Same degree sequence, not isomorphic: C6 and two triangles ================= */
(function () {
  var c6 = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'];
  var tri = ['t0', 't1', 't2', 't3', 't4', 't5'];
  var nodes = [
    { id: 'c0', x: 245, y: 120, label: '1' }, { id: 'c1', x: 202, y: 194, label: '2' }, { id: 'c2', x: 118, y: 194, label: '3' },
    { id: 'c3', x: 75, y: 120, label: '4' }, { id: 'c4', x: 118, y: 46, label: '5' }, { id: 'c5', x: 202, y: 46, label: '6' },
    { id: 't0', x: 380, y: 70, label: '1' }, { id: 't1', x: 430, y: 70, label: '2' }, { id: 't2', x: 405, y: 120, label: '3' },
    { id: 't3', x: 500, y: 70, label: '4' }, { id: 't4', x: 545, y: 70, label: '5' }, { id: 't5', x: 520, y: 120, label: '6' }
  ];
  var edges = [
    { id: 'c01', a: 'c0', b: 'c1' }, { id: 'c12', a: 'c1', b: 'c2' }, { id: 'c23', a: 'c2', b: 'c3' },
    { id: 'c34', a: 'c3', b: 'c4' }, { id: 'c45', a: 'c4', b: 'c5' }, { id: 'c50', a: 'c5', b: 'c0' },
    { id: 't01', a: 't0', b: 't1' }, { id: 't12', a: 't1', b: 't2' }, { id: 't20', a: 't2', b: 't0' },
    { id: 't34', a: 't3', b: 't4' }, { id: 't45', a: 't4', b: 't5' }, { id: 't53', a: 't5', b: 't3' }
  ];
  var cEdges = edges.slice(0, 6).map(function (e) { return e.id; });
  var allEdges = edges.map(function (e) { return e.id; });
  var hn = {};
  window.VIZ_CONFIGS['th-degseq'] = { kind: 'graph', label: 'Same degree sequence, not isomorphic', w: 600, h: 230, r: 14,
    nodes: nodes, edges: edges,
    steps: [
      { show: cEdges, hl: cEdges, hn: hn, deg: cEdges, text: 'Graph A is the 6-cycle C(6). Every vertex has degree 2. Degree sequence: (2, 2, 2, 2, 2, 2).' },
      { show: allEdges, hl: allEdges.slice(6), hn: hn, deg: allEdges, text: 'Graph B is two disjoint triangles. Every vertex also has degree 2. Degree sequence: (2, 2, 2, 2, 2, 2), the same as graph A.' },
      { show: allEdges, hl: [], hn: hn, deg: allEdges, text: 'But they are not isomorphic. In graph A, all six vertices are in one piece. In graph B, a vertex in one triangle can never reach the other triangle. An isomorphism keeps connectedness, so no one-to-one matching works.' }
    ] };
})();

/* ================= Unlabelled graphs: label them, then check isomorphism ================= */
(function () {
  var hide = { a: '', b: '', c: '', d: '', p: '', q: '', r: '', s: '' };
  var names1 = { a: 'a', b: 'b', c: 'c', d: 'd', p: '', q: '', r: '', s: '' };
  var names2 = { a: '', b: '', c: '', d: '', p: 'p', q: 'q', r: 'r', s: 's' };
  window.VIZ_CONFIGS['th-unlab'] = { kind: 'graph', label: 'Labelling unlabelled graphs', w: 680, h: 230, r: 16,
    nodes: [
      { id: 'a', x: 50, y: 150, label: 'a' }, { id: 'b', x: 150, y: 50, label: 'b' }, { id: 'c', x: 250, y: 150, label: 'c' }, { id: 'd', x: 340, y: 50, label: 'd' },
      { id: 'p', x: 420, y: 150, label: 'p' }, { id: 'q', x: 500, y: 60, label: 'q' }, { id: 'r', x: 580, y: 150, label: 'r' }, { id: 's', x: 650, y: 60, label: 's' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' },
      { id: 'pq', a: 'p', b: 'q' }, { id: 'qr', a: 'q', b: 'r' }, { id: 'rs', a: 'r', b: 's' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, label: hide, text: 'Two unlabelled drawings. Both are drawn as a path with four vertices. No vertex has a name yet.' },
      { show: ['ab', 'bc', 'cd'], hl: [], hn: {}, label: names1, text: 'Label the first drawing a, b, c, d along its path. Its edges are ab, bc and cd.' },
      { show: ['pq', 'qr', 'rs'], hl: [], hn: {}, label: names2, text: 'Label the second drawing p, q, r, s along its path. Its edges are pq, qr and rs. The labels can be chosen in any way.' },
      { show: ['ab', 'bc', 'cd', 'pq', 'qr', 'rs'], hl: ['ab', 'bc', 'cd'], hn: {}, label: { a: 'a', b: 'b', c: 'c', d: 'd', p: 'p', q: 'q', r: 'r', s: 's' }, tag: { a: 'to s', b: 'to r', c: 'to q', d: 'to p', p: 'to d', q: 'to c', r: 'to b', s: 'to a' }, text: 'Match them with a to s, b to r, c to q, d to p. The edges ab, bc, cd go to sr, rq, qp, which are edges of the second graph.' },
      { show: ['ab', 'bc', 'cd', 'pq', 'qr', 'rs'], hl: [], hn: {}, label: { a: 'a', b: 'b', c: 'c', d: 'd', p: 'p', q: 'q', r: 'r', s: 's' }, text: 'The labelled graphs are isomorphic. So the two unlabelled drawings are isomorphic.' }
    ] };
})();

/* ================= Exercise 1.14 (ii): degree 4 on four vertices ================= */
(function () {
  window.VIZ_CONFIGS['ex114'] = { kind: 'graph', label: 'Exercise 1.14 (ii): degree sequence (1, 2, 3, 4)', w: 400, h: 250, r: 16,
    nodes: [
      { id: 'a', x: 200, y: 50, label: 'a', sub: 'degree 4' }, { id: 'b', x: 70, y: 190, label: 'b', sub: '' },
      { id: 'c', x: 200, y: 190, label: 'c', sub: '' }, { id: 'd', x: 330, y: 190, label: 'd', sub: '' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'ac', a: 'a', b: 'c' }, { id: 'ad', a: 'a', b: 'd' },
      { id: 'ab2', a: 'a', b: 'b', off: 14 }, { id: 'bc', a: 'b', b: 'c' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'We want a vertex a of degree 4, on four vertices. Vertex a can be joined to at most the other three vertices b, c, d.' },
      { show: ['ab', 'ac', 'ad'], hl: ['ab', 'ac', 'ad'], hn: { a: 'c1' }, deg: ['ab', 'ac', 'ad'], text: 'Join a to b, c and d. Now a has degree 3. All three other vertices are used up.' },
      { show: ['ab', 'ac', 'ad', 'ab2'], hl: ['ab2'], hn: { a: 'c1' }, deg: ['ab', 'ac', 'ad', 'ab2'], text: 'To reach degree 4, a needs a fourth edge. The only option is a second edge to b. That is a multiple edge, so the graph is not simple. Degree 4 is impossible in a simple graph on four vertices.' },
      { show: ['ab', 'ac', 'ad', 'ab2', 'bc'], hl: ['bc'], hn: { a: 'c1' }, deg: ['ab', 'ac', 'ad', 'ab2', 'bc'], text: 'A multigraph does exist. Add the edge bc. The degrees are a 4, b 3, c 2, d 1, which is the sequence (1, 2, 3, 4). It has 5 edges.' }
    ] };
})();

/* ================= Exercise 1.15: two vertices of the same degree (n = 4) ================= */
(function () {
  window.VIZ_CONFIGS['ex115'] = { kind: 'graph', label: 'Exercise 1.15: n = 4 vertices', w: 400, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 200, y: 40, label: 'a' }, { id: 'b', x: 70, y: 200, label: 'b' },
      { id: 'c', x: 330, y: 200, label: 'c' }, { id: 'd', x: 200, y: 130, label: 'd' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'ac', a: 'a', b: 'c' }, { id: 'ad', a: 'a', b: 'd' }, { id: 'bc', a: 'b', b: 'c' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'Four vertices. Each degree is 0, 1, 2 or 3, which gives 4 possible values. Can all 4 values appear?' },
      { show: ['ab', 'ac', 'ad'], hl: ['ab', 'ac', 'ad'], hn: { a: 'c1' }, deg: ['ab', 'ac', 'ad'], text: 'Vertex a has degree 3. It is joined to every other vertex.' },
      { show: ['ab', 'ac', 'ad'], hl: [], hn: { a: 'c1' }, deg: ['ab', 'ac', 'ad'], text: 'Every other vertex is joined to a, so none of them has degree 0. The values 0 and 3 cannot both appear.' },
      { show: ['ab', 'ac', 'ad', 'bc'], hl: ['bc'], hn: { a: 'c1', b: 'c2', c: 'c2' }, deg: ['ab', 'ac', 'ad', 'bc'], text: 'Degrees: a 3, b 2, c 2, d 1. Only the values 1, 2 and 3 are left for 4 vertices. Four vertices and three values: two vertices must share a value. Here b and c both have degree 2.' }
    ] };
})();

/* ================= Exercise 1.22: draw the graph from its adjacency matrix ================= */
(function () {
  var all = ['e12', 'e13', 'e14', 'e14b', 'e25', 'e34', 'e35'];
  window.VIZ_CONFIGS['ex122'] = { kind: 'graph', label: 'Exercise 1.22: the graph of the adjacency matrix', w: 400, h: 260, r: 16,
    nodes: [
      { id: '1', x: 200, y: 40, label: '1' }, { id: '2', x: 70, y: 120, label: '2' }, { id: '3', x: 330, y: 120, label: '3' },
      { id: '4', x: 120, y: 225, label: '4' }, { id: '5', x: 280, y: 225, label: '5' }
    ],
    edges: [
      { id: 'e12', a: '1', b: '2' }, { id: 'e13', a: '1', b: '3' }, { id: 'e14', a: '1', b: '4' }, { id: 'e14b', a: '1', b: '4', off: 16 },
      { id: 'e25', a: '2', b: '5' }, { id: 'e34', a: '3', b: '4' }, { id: 'e35', a: '3', b: '5' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'Five vertices 1 to 5. Read the matrix row by row. Row 1 is 0 1 1 2 0.' },
      { show: ['e12', 'e13', 'e14'], hl: ['e12', 'e13', 'e14'], hn: { '1': 'c1' }, text: 'Row 1: entry 1 in column 2 gives one edge 12. Entry 1 in column 3 gives one edge 13. Entry 2 in column 4 gives two edges 14.' },
      { show: ['e12', 'e13', 'e14', 'e14b'], hl: ['e14b'], hn: { '1': 'c1' }, text: 'The second edge 14 is drawn as a curve. Two edges between the same pair is a multiple edge.' },
      { show: all, hl: ['e25', 'e34', 'e35'], hn: { '1': 'c1' }, text: 'Rows 2, 3 and 5 give the rest: 25 from row 2, 34 and 35 from row 3. The matrix is symmetric, so row 5 gives the same edges 25 and 35 again.' },
      { show: all, hl: [], hn: { '1': 'c1' }, deg: all, text: 'Check: the row sums are the degrees: 4 for vertex 1, 2 for vertex 2, 3 for vertex 3, 3 for vertex 4 and 2 for vertex 5. There are 7 edges.' }
    ] };
})();

/* ================= Exercise 1.25: draw the named graphs ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  function pairs(ids) { var out = []; for (var i = 0; i < ids.length; i++) for (var j = i + 1; j < ids.length; j++) out.push([ids[i], ids[j]]); return out; }
  function E(list, prefix) { return list.map(function (p) { return { id: prefix + p[0] + p[1], a: p[0], b: p[1] }; }); }

  /* (i) null graph N5 */
  C['ex125i'] = { kind: 'graph', label: 'N(5): five vertices, no edges', w: 400, h: 120, r: 16,
    nodes: [1, 2, 3, 4, 5].map(function (k) { return { id: 'v' + k, x: 40 + (k - 1) * 80, y: 60, label: String(k) }; }),
    edges: [],
    steps: [{ show: [], hl: [], hn: {}, text: 'N(5): five vertices and no edges. Every vertex is isolated, so every degree is 0.' }] };

  /* (ii) K6 */
  var h6 = ['1', '2', '3', '4', '5', '6'];
  var pos6 = { '1': [150, 25], '2': [230, 70], '3': [230, 165], '4': [150, 210], '5': [70, 165], '6': [70, 70] };
  var cyc = [['1', '2'], ['2', '3'], ['3', '4'], ['4', '5'], ['5', '6'], ['6', '1']];
  var all6 = pairs(h6);
  var e6 = E(all6, 'k');
  var cycIds = cyc.map(function (p) { return 'k' + p[0] + p[1]; }).map(function (id) { return id; });
  var cycIds2 = e6.filter(function (e) { return cyc.some(function (p) { return (p[0] === e.a && p[1] === e.b) || (p[0] === e.b && p[1] === e.a); }); }).map(function (e) { return e.id; });
  var all6ids = e6.map(function (e) { return e.id; });
  C['ex125ii'] = { kind: 'graph', label: 'K(6): the complete graph on six vertices', w: 300, h: 240, r: 15,
    nodes: h6.map(function (k) { return { id: k, x: pos6[k][0], y: pos6[k][1], label: k }; }),
    edges: e6,
    steps: [
      { show: cycIds2, hl: cycIds2, hn: {}, text: 'Start with a hexagon: the six edges 12, 23, 34, 45, 56, 61.' },
      { show: all6ids, hl: all6ids.filter(function (id) { return cycIds2.indexOf(id) < 0; }), hn: {}, text: 'Add every other pair as a chord. There are 15 pairs in total, so K6 has 15 edges.' }
    ] };

  /* (iii) K(2,4) */
  var top = ['A', 'B'], bot = ['1', '2', '3', '4'];
  var posK = { A: [110, 50], B: [290, 50], '1': [50, 200], '2': [150, 200], '3': [250, 200], '4': [350, 200] };
  var k24 = []; top.forEach(function (t) { bot.forEach(function (b) { k24.push({ id: t + b, a: t, b: b }); }); });
  var fromA = k24.filter(function (e) { return e.a === 'A'; }).map(function (e) { return e.id; });
  var fromB = k24.filter(function (e) { return e.a === 'B'; }).map(function (e) { return e.id; });
  C['ex125iii'] = { kind: 'graph', label: 'K(2,4): two sides, every edge across', w: 400, h: 250, r: 16,
    nodes: [].concat(top, bot).map(function (k) { return { id: k, x: posK[k][0], y: posK[k][1], label: k }; }),
    edges: k24,
    steps: [
      { show: fromA, hl: fromA, hn: { A: 'c1', B: 'c2', '1': 'c2', '2': 'c2', '3': 'c2', '4': 'c2' }, text: 'Side A = {A, B} at the top, side B = {1, 2, 3, 4} at the bottom. Join A to all four vertices on the bottom: 4 edges.' },
      { show: fromA.concat(fromB), hl: fromB, hn: { A: 'c1', B: 'c1', '1': 'c2', '2': 'c2', '3': 'c2', '4': 'c2' }, text: 'Join B to all four bottom vertices as well. The total is 8 edges. No edge joins two vertices on the same side.' }
    ] };

  /* (iv) K(1,3) union W(4) = K4, disjoint */
  var stFour = [
    { id: 'x', x: 50, y: 40, label: 'x' }, { id: 'y', x: 50, y: 200, label: 'y' }, { id: 'z', x: 150, y: 120, label: 'z' }, { id: 'c', x: 100, y: 120, label: 'c' }
  ];
  var star = [{ id: 'cx', a: 'c', b: 'x' }, { id: 'cy', a: 'c', b: 'y' }, { id: 'cz', a: 'c', b: 'z' }];
  var w4p = { p: [290, 40], q: [390, 40], r: [290, 200], s: [390, 200] };
  var w4 = pairs(['p', 'q', 'r', 's']).map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var starIds = star.map(function (e) { return e.id; });
  var w4Ids = w4.map(function (e) { return e.id; });
  C['ex125iv'] = { kind: 'graph', label: 'K(1,3) union W(4)', w: 460, h: 240, r: 15,
    nodes: [{ id: 'c', x: 100, y: 120, label: 'c' }, { id: 'x', x: 30, y: 40, label: 'x' }, { id: 'y', x: 30, y: 200, label: 'y' }, { id: 'z', x: 170, y: 120, label: 'z' }]
      .concat(['p', 'q', 'r', 's'].map(function (k) { return { id: k, x: w4p[k][0], y: w4p[k][1], label: k }; })),
    edges: star.concat(w4),
    steps: [
      { show: starIds, hl: starIds, hn: {}, text: 'K(1,3): a centre c joined to three leaves x, y, z. It has 3 edges.' },
      { show: starIds.concat(w4Ids), hl: w4Ids, hn: {}, text: 'W(4) is the cycle C(3) with a new hub. C(3) is the triangle pqr, and the hub s is joined to p, q, r. That is K(4): 6 edges, since every pair is joined.' },
      { show: starIds.concat(w4Ids), hl: [], hn: {}, text: 'The union has vertex-sets {c, x, y, z} and {p, q, r, s}, which are disjoint. No edge joins the two parts, so the union is two separate pieces.' }
    ] };

  /* (v) complement of C(4) */
  var sq = { a: [100, 40], b: [220, 40], c: [220, 180], d: [100, 180] };
  var c4 = [{ id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' }, { id: 'da', a: 'd', b: 'a' }];
  var diag = [{ id: 'ac', a: 'a', b: 'c' }, { id: 'bd', a: 'b', b: 'd' }];
  C['ex125v'] = { kind: 'graph', label: 'Complement of C(4)', w: 320, h: 230, r: 16,
    nodes: ['a', 'b', 'c', 'd'].map(function (k) { return { id: k, x: sq[k][0], y: sq[k][1], label: k }; }),
    edges: c4.concat(diag),
    steps: [
      { show: ['ab', 'bc', 'cd', 'da'], hl: ['ab', 'bc', 'cd', 'da'], hn: {}, text: 'C(4): the square a, b, c, d. Its edges are ab, bc, cd and da.' },
      { show: ['ac', 'bd'], hl: ['ac', 'bd'], hn: {}, text: 'The complement joins two vertices exactly when they are not joined in C(4). The non-edges are the diagonals ac and bd. So the complement is two separate edges, a and c, and b and d.' }
    ] };
})();

/* ================= Exercise 1.25 (iv): redraw W(4) with the hub in the centre ================= */
(function () {
  var star = [{ id: 'cx', a: 'c', b: 'x' }, { id: 'cy', a: 'c', b: 'y' }, { id: 'cz', a: 'c', b: 'z' }];
  var rim = [{ id: 'pq', a: 'p', b: 'q' }, { id: 'qr', a: 'q', b: 'r' }, { id: 'rp', a: 'r', b: 'p' }];
  var spokes = [{ id: 'sp', a: 's', b: 'p' }, { id: 'sq', a: 's', b: 'q' }, { id: 'sr', a: 's', b: 'r' }];
  var starIds = star.map(function (e) { return e.id; });
  var rimIds = rim.map(function (e) { return e.id; });
  var spIds = spokes.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['ex125iv'] = { kind: 'graph', label: 'K(1,3) union W(4)', w: 460, h: 240, r: 15,
    nodes: [
      { id: 'c', x: 100, y: 120, label: 'c' }, { id: 'x', x: 30, y: 40, label: 'x' }, { id: 'y', x: 30, y: 200, label: 'y' }, { id: 'z', x: 170, y: 120, label: 'z' },
      { id: 'p', x: 340, y: 35, label: 'p' }, { id: 'q', x: 425, y: 175, label: 'q' }, { id: 'r', x: 255, y: 175, label: 'r' }, { id: 's', x: 340, y: 115, label: 's', sub: 'hub' }
    ],
    edges: star.concat(rim, spokes),
    steps: [
      { show: starIds, hl: starIds, hn: {}, text: 'K(1,3): a centre c joined to three leaves x, y, z. It has 3 edges.' },
      { show: starIds.concat(rimIds), hl: rimIds, hn: {}, text: 'W(4) starts with the cycle C(3): the triangle p, q, r. It has 3 edges.' },
      { show: starIds.concat(rimIds, spIds), hl: spIds, hn: { s: 'c1' }, text: 'The hub s is the new vertex in the middle. It is joined to every vertex of the triangle: p, q and r. Now W(4) has 6 edges, and every pair of its 4 vertices is joined, so W(4) is K(4).' },
      { show: starIds.concat(rimIds, spIds), hl: [], hn: {}, text: 'The union has vertex-sets {c, x, y, z} and {p, q, r, s}, which are disjoint. No edge joins the two parts, so the union is two separate pieces.' }
    ] };
})();

/* ================= Exercise 1.33: finding the components of the complement of K(2,3) ================= */
(function () {
  var e = [{ id: 'A1A2', a: 'A1', b: 'A2' }, { id: 'B1B2', a: 'B1', b: 'B2' }, { id: 'B1B3', a: 'B1', b: 'B3' }, { id: 'B2B3', a: 'B2', b: 'B3' }];
  var ids = e.map(function (x) { return x.id; });
  window.VIZ_CONFIGS['ex133'] = { kind: 'graph', label: 'Complement of K(2,3): finding the components', w: 360, h: 240, r: 16,
    nodes: [
      { id: 'A1', x: 80, y: 60, label: 'A1' }, { id: 'A2', x: 180, y: 60, label: 'A2' },
      { id: 'B1', x: 80, y: 180, label: 'B1' }, { id: 'B2', x: 180, y: 180, label: 'B2' }, { id: 'B3', x: 280, y: 120, label: 'B3' }
    ],
    edges: e,
    steps: [
      { show: [], hl: [], hn: {}, text: 'The complement of K(2,3): two vertices A1, A2 joined, and three vertices B1, B2, B3 forming a triangle. Two parts, no edges between them.' },
      { show: ['A1A2'], hl: ['A1A2'], hn: { A1: 'c1', A2: 'c1' }, text: 'Step 1: start at A1 and follow edges. You reach A2. Component 1 = {A1, A2}. Mark them visited.' },
      { show: ids, hl: ['B1B2', 'B1B3', 'B2B3'], hn: { A1: 'c1', A2: 'c1', B1: 'c2', B2: 'c2', B3: 'c2' }, text: 'Step 2: the vertices not yet visited are B1, B2, B3. Start at B1 and follow edges. You reach B2 and B3. Component 2 = {B1, B2, B3}. All vertices are now visited.' },
      { show: ids, hl: [], hn: { A1: 'c1', A2: 'c1', B1: 'c2', B2: 'c2', B3: 'c2' }, text: 'No unvisited vertices remain. The graph has 2 components. Two components, so the complement is K(2) together with K(3).' }
    ] };
})();

/* ================= Exercise 1.33: the method on a general graph, and the complement of K(4) ================= */
(function () {
  var tri = [{ id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'ca', a: 'c', b: 'a' }];
  var de = [{ id: 'de', a: 'd', b: 'e' }];
  var all = tri.concat(de);
  var allIds = all.map(function (x) { return x.id; });
  window.VIZ_CONFIGS['ex133m'] = { kind: 'graph', label: 'Finding the components: a general graph', w: 380, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 70, y: 50, label: 'a' }, { id: 'b', x: 30, y: 150, label: 'b' }, { id: 'c', x: 110, y: 150, label: 'c' },
      { id: 'd', x: 230, y: 60, label: 'd' }, { id: 'e', x: 320, y: 60, label: 'e' },
      { id: 'f', x: 250, y: 180, label: 'f' }
    ],
    edges: all,
    steps: [
      { show: [], hl: [], hn: {}, text: 'A graph with six vertices. Use the four steps. Nothing is visited yet.' },
      { show: ['ab', 'bc', 'ca'], hl: ['ab', 'bc', 'ca'], hn: { a: 'c1', b: 'c1', c: 'c1' }, text: 'Step 1: pick a. Step 2: follow edges from a. You reach b and c. Step 3: component 1 = {a, b, c}.' },
      { show: allIds, hl: ['de'], hn: { a: 'c1', b: 'c1', c: 'c1', d: 'c2', e: 'c2' }, text: 'Step 4: repeat with the unvisited vertices. Pick d. Following edges reaches e. Component 2 = {d, e}.' },
      { show: allIds, hl: [], hn: { a: 'c1', b: 'c1', c: 'c1', d: 'c2', e: 'c2', f: 'c3' }, text: 'Step 4 again: pick f. It has no edges, so it is a component on its own. Component 3 = {f}. No vertices are left, so the graph has 3 components.' }
    ] };

  var n4 = ['p', 'q', 'r', 's'];
  window.VIZ_CONFIGS['ex133k'] = { kind: 'graph', label: 'Complement of K(4): four isolated vertices', w: 400, h: 110, r: 16,
    nodes: n4.map(function (k, i) { return { id: k, x: 60 + i * 90, y: 50, label: k.toUpperCase() }; }),
    edges: [],
    steps: [{ show: [], hl: [], hn: {}, text: 'The complement of K(4) has no edges. Each vertex is isolated, so each vertex is a component. It has 4 components.' }] };
})();

/* ================= Exercise 1.34: complete tripartite graphs K(2,2,2) and K(3,3,2) ================= */
(function () {
  function tripartite(name, label, groups, w, h) {
    // groups: array of arrays of vertex names; each group in its own column
    var nodes = [], colClass = ['c1', 'c2', 'colR'], colOf = {};
    groups.forEach(function (g, gi) {
      var x = 60 + gi * 120;
      g.forEach(function (v, vi) {
        var y = g.length === 1 ? 110 : 40 + vi * (120 / (g.length - 1));
        nodes.push({ id: v, x: x, y: y, label: v });
        colOf[v] = colClass[gi];
      });
    });
    var edges = [], ids = [];
    for (var gi = 0; gi < groups.length; gi++) for (var gj = gi + 1; gj < groups.length; gj++)
      groups[gi].forEach(function (u) { groups[gj].forEach(function (v) {
        var id = u + v; edges.push({ id: id, a: u, b: v }); ids.push(id);
      }); });
    var hnAll = {}; Object.keys(colOf).forEach(function (v) { hnAll[v] = colOf[v]; });
    var first = [];
    groups[0].forEach(function (u) { groups.slice(1).forEach(function (g) { g.forEach(function (v) { first.push(u + v); }); }); });
    var rest = ids.filter(function (id) { return first.indexOf(id) < 0; });
    window.VIZ_CONFIGS[name] = { kind: 'graph', label: label, w: w, h: h, r: 15, nodes: nodes, edges: edges,
      steps: [
        { show: [], hl: [], hn: hnAll, text: 'Three groups of vertices, one column each. Vertices in the same group are never joined. No edges are drawn yet.' },
        { show: first, hl: first, hn: hnAll, text: 'Join every vertex of the first group to every vertex of the other two groups. Each join is an edge.' },
        { show: ids, hl: rest, hn: hnAll, text: 'Join the remaining pairs of different groups. Now every pair of vertices in different groups is joined. Count: ' + ids.length + ' edges.' }
      ] };
  }
  tripartite('ex134a', 'K(2,2,2): three groups of two', [['a1', 'a2'], ['b1', 'b2'], ['c1', 'c2']], 340, 200);
  tripartite('ex134b', 'K(3,3,2): groups of three, three and two', [['a1', 'a2', 'a3'], ['b1', 'b2', 'b3'], ['c1', 'c2']], 340, 210);
})();

/* ================= Exercise 1.43: a digraph and its converse ================= */
(function () {
  var D = [{ id: 'AB', a: 'A', b: 'B', dir: true }, { id: 'BC', a: 'B', b: 'C', dir: true }, { id: 'CA', a: 'C', b: 'A', dir: true }];
  var Dc = [{ id: 'BA', a: 'Bp', b: 'Ap', dir: true }, { id: 'CB', a: 'Cp', b: 'Bp', dir: true }, { id: 'AC', a: 'Ap', b: 'Cp', dir: true }];
  var leftIds = D.map(function (e) { return e.id; });
  var rightIds = Dc.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['ex143'] = { kind: 'graph', label: 'A digraph D and its converse D-prime', w: 360, h: 220, r: 16,
    nodes: [
      { id: 'A', x: 60, y: 40, label: 'A' }, { id: 'B', x: 20, y: 170, label: 'B' }, { id: 'C', x: 110, y: 170, label: 'C' },
      { id: 'Ap', x: 250, y: 40, label: 'A' }, { id: 'Bp', x: 210, y: 170, label: 'B' }, { id: 'Cp', x: 300, y: 170, label: 'C' }
    ],
    edges: D.concat(Dc),
    steps: [
      { show: [], hl: [], hn: {}, text: 'Left: the digraph D. Right: its converse D-prime, with every arc reversed. Both have vertices A, B, C.' },
      { show: leftIds, hl: leftIds, hn: {}, text: 'D has three arcs: A to B, B to C, and C to A. This is a directed 3-cycle.' },
      { show: rightIds, hl: rightIds, hn: {}, text: 'D-prime has the reversed arcs: B to A, C to B, and A to C. This is also a directed 3-cycle, traversed the other way.' },
      { show: leftIds.concat(rightIds), hl: [], hn: { A: 'c1', B: 'c2', C: 'colR', Ap: 'c1', Bp: 'colR', Cp: 'c2' }, tag: { A: 'A to A', B: 'B to C', C: 'C to B', Ap: 'A to A', Bp: 'C to B', Cp: 'B to C' }, text: 'Isomorphism: send A to A, B to C and C to B. The arc A to B becomes A to C, which is an arc of D-prime. The arc B to C becomes C to B, and C to A becomes B to A. So D is isomorphic to its converse.' }
    ] };
})();

/* ================= Exercise 1.4: the labelling of the two Petersen drawings ================= */
(function () {
  var L = [['O1','O2'],['O2','O3'],['O3','O4'],['O4','O5'],['O5','O1'],['O1','I1'],['O2','I2'],['O5','I3'],['O3','I4'],['O4','I5'],['I1','I4'],['I1','I5'],['I2','I3'],['I2','I5'],['I3','I4']];
  var R = [['T1','T2'],['T1','L'],['T2','R'],['T1','M2'],['T2','M1'],['M1','C'],['M2','C'],['C','D'],['M1','B1'],['M2','B2'],['L','D'],['R','D'],['L','B1'],['R','B2'],['B1','B2']];
  var Lids = L.map(function (p) { return 'L' + p[0] + p[1]; });
  var Rids = R.map(function (p) { return 'R' + p[0] + p[1]; });
  var nodes = [
    { id: 'O1', x: 200, y: 35, label: 'O1' }, { id: 'O2', x: 50, y: 135, label: 'O2' }, { id: 'O3', x: 110, y: 265, label: 'O3' },
    { id: 'O4', x: 290, y: 265, label: 'O4' }, { id: 'O5', x: 350, y: 135, label: 'O5' },
    { id: 'I1', x: 200, y: 105, label: 'I1' }, { id: 'I2', x: 130, y: 160, label: 'I2' }, { id: 'I3', x: 270, y: 160, label: 'I3' },
    { id: 'I4', x: 160, y: 215, label: 'I4' }, { id: 'I5', x: 240, y: 215, label: 'I5' },
    { id: 'T1', x: 470, y: 35, label: 'T1' }, { id: 'T2', x: 650, y: 35, label: 'T2' }, { id: 'L', x: 400, y: 130, label: 'L' },
    { id: 'R', x: 720, y: 130, label: 'R' }, { id: 'M1', x: 530, y: 110, label: 'M1' }, { id: 'M2', x: 600, y: 110, label: 'M2' },
    { id: 'C', x: 565, y: 160, label: 'C' }, { id: 'D', x: 565, y: 215, label: 'D' }, { id: 'B1', x: 450, y: 265, label: 'B1' }, { id: 'B2', x: 680, y: 265, label: 'B2' }
  ];
  var edges = L.map(function (p) { return { id: 'L' + p[0] + p[1], a: p[0], b: p[1] }; })
    .concat(R.map(function (p) { return { id: 'R' + p[0] + p[1], a: p[0], b: p[1] }; }));
  var map = { B2: 'O1', M2: 'O2', T1: 'O3', T2: 'O4', R: 'O5', B1: 'I1', C: 'I2', D: 'I3', L: 'I4', M1: 'I5' };
  var lab = {}; Object.keys(map).forEach(function (k) { lab[k] = map[k]; });
  var labL = { O1: 'O1', O2: 'O2', O3: 'O3', O4: 'O4', O5: 'O5', I1: 'I1', I2: 'I2', I3: 'I3', I4: 'I4', I5: 'I5' };
  window.VIZ_CONFIGS['ex14'] = { kind: 'graph', label: 'Exercise 1.4: the labelling of the two Petersen drawings', w: 760, h: 300, r: 15,
    nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Left: the outer ring O1 to O5 and the inner star I1 to I5. Right: the same shape with the names T1, T2, L, R, M1, M2, C, D, B1, B2.' },
      { show: Lids, hl: Lids, hn: {}, text: 'Left graph: 15 edges. Outer ring: O1O2, O2O3, O3O4, O4O5, O5O1. Spokes: O1I1, O2I2, O3I4, O4I5, O5I3. Inner star: I1I4, I1I5, I2I3, I2I5, I3I4.' },
      { show: Lids.concat(Rids), hl: Rids, hn: {}, text: 'Right graph: 15 edges with the names T, L, R, M, C, D, B.' },
      { show: Lids.concat(Rids), hl: [], hn: {}, label: lab, text: 'Relabel the right graph with the matching: B2 becomes O1, M2 becomes O2, T1 becomes O3, T2 becomes O4, R becomes O5, B1 becomes I1, C becomes I2, D becomes I3, L becomes I4, M1 becomes I5.' },
      { show: Lids.concat(Rids), hl: ['LO1O2', 'RM2B2'], hn: {}, label: lab, text: 'Check one edge: O1O2 on the left matches B2M2 on the right, and B2M2 is an edge. Doing this for all 15 edges shows the labelled graphs are the same.' }
    ] };
})();

/* ================= Exercise 1.4: easier labelling, numbers 1 to 10 on both graphs ================= */
(function () {
  var L = [['O1','O2'],['O2','O3'],['O3','O4'],['O4','O5'],['O5','O1'],['O1','I1'],['O2','I2'],['O5','I3'],['O3','I4'],['O4','I5'],['I1','I4'],['I1','I5'],['I2','I3'],['I2','I5'],['I3','I4']];
  var R = [['T1','T2'],['T1','L'],['T2','R'],['T1','M2'],['T2','M1'],['M1','C'],['M2','C'],['C','D'],['M1','B1'],['M2','B2'],['L','D'],['R','D'],['L','B1'],['R','B2'],['B1','B2']];
  var Lids = L.map(function (p) { return 'L' + p[0] + p[1]; });
  var Rids = R.map(function (p) { return 'R' + p[0] + p[1]; });
  var numL = { O1: '1', O2: '2', O3: '3', O4: '4', O5: '5', I1: '6', I2: '7', I3: '8', I4: '9', I5: '10' };
  var numR = { B2: '1', M2: '2', T1: '3', T2: '4', R: '5', B1: '6', C: '7', D: '8', L: '9', M1: '10' };
  var nodes = [
    { id: 'O1', x: 200, y: 35, label: '1' }, { id: 'O2', x: 50, y: 135, label: '2' }, { id: 'O3', x: 110, y: 265, label: '3' },
    { id: 'O4', x: 290, y: 265, label: '4' }, { id: 'O5', x: 350, y: 135, label: '5' },
    { id: 'I1', x: 200, y: 105, label: '6' }, { id: 'I2', x: 130, y: 160, label: '7' }, { id: 'I3', x: 270, y: 160, label: '8' },
    { id: 'I4', x: 160, y: 215, label: '9' }, { id: 'I5', x: 240, y: 215, label: '10' },
    { id: 'T1', x: 470, y: 35, label: 'T1' }, { id: 'T2', x: 650, y: 35, label: 'T2' }, { id: 'L', x: 400, y: 130, label: 'L' },
    { id: 'R', x: 720, y: 130, label: 'R' }, { id: 'M1', x: 530, y: 110, label: 'M1' }, { id: 'M2', x: 600, y: 110, label: 'M2' },
    { id: 'C', x: 565, y: 160, label: 'C' }, { id: 'D', x: 565, y: 215, label: 'D' }, { id: 'B1', x: 450, y: 265, label: 'B1' }, { id: 'B2', x: 680, y: 265, label: 'B2' }
  ];
  var edges = L.map(function (p) { return { id: 'L' + p[0] + p[1], a: p[0], b: p[1] }; })
    .concat(R.map(function (p) { return { id: 'R' + p[0] + p[1], a: p[0], b: p[1] }; }));
  var rightNums = {}; Object.keys(numR).forEach(function (k) { rightNums[k] = numR[k]; });
  window.VIZ_CONFIGS['ex14'] = { kind: 'graph', label: 'Exercise 1.4: the labelling with numbers 1 to 10', w: 760, h: 300, r: 15,
    nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, label: numL, text: 'Left graph G: the outer ring has the numbers 1 to 5. The inner vertices are 6 to 10, each numbered by the outer vertex it is joined to (6 to 1, 7 to 2, 8 to 5, 9 to 3, 10 to 4).' },
      { show: Lids, hl: Lids, hn: {}, label: numL, text: 'Left graph edges: 12, 23, 34, 45, 15, the spokes 1-6, 2-7, 3-9, 4-10, 5-8, and the inner edges 6-9, 6-10, 7-8, 7-10, 8-9.' },
      { show: Lids.concat(Rids), hl: Rids, hn: {}, label: rightNums, text: 'Right graph H: label each vertex by the number it is matched with. B2 is 1, M2 is 2, T1 is 3, T2 is 4, R is 5, B1 is 6, C is 7, D is 8, L is 9, M1 is 10.' },
      { show: Lids.concat(Rids), hl: [], hn: {}, label: rightNums, text: 'Now the right graph has edges 12, 23, 34, 45, 15, 1-6, 2-7, 3-9, 4-10, 5-8, 6-9, 6-10, 7-8, 7-10, 8-9. These are exactly the same 15 edges as the left graph.' },
      { show: Lids.concat(Rids), hl: ['LO1O2', 'RM2B2'], hn: {}, label: rightNums, text: 'Each vertex has the same number on both sides, so the matching is "same number to same number". The edges match in both directions, so the graphs are isomorphic.' }
    ] };
})();

/* ================= Exercise 1.5: degree-2 vertices adjacent in one graph only ================= */
(function () {
  var Lp = [['A','B'],['B','C'],['C','D'],['D','A'],['A','p'],['p','q'],['q','r'],['r','s'],['s','p'],['r','C']];
  var Rp = [['TL','TR'],['TR','BR'],['BR','BL'],['BL','TL'],['TL','p2'],['TR','q2'],['p2','q2'],['p2','r2'],['q2','s2'],['r2','s2']];
  var Lids = Lp.map(function (p) { return 'L' + p[0] + p[1]; });
  var Rids = Rp.map(function (p) { return 'R' + p[0] + p[1]; });
  var nodes = [
    { id: 'A', x: 40, y: 30, label: 'A' }, { id: 'B', x: 260, y: 30, label: 'B' }, { id: 'C', x: 260, y: 250, label: 'C' }, { id: 'D', x: 40, y: 250, label: 'D' },
    { id: 'p', x: 110, y: 100, label: 'p' }, { id: 'q', x: 190, y: 100, label: 'q' }, { id: 'r', x: 190, y: 180, label: 'r' }, { id: 's', x: 110, y: 180, label: 's' },
    { id: 'TL', x: 420, y: 30, label: 'TL' }, { id: 'TR', x: 640, y: 30, label: 'TR' }, { id: 'BR', x: 640, y: 250, label: 'BR' }, { id: 'BL', x: 420, y: 250, label: 'BL' },
    { id: 'p2', x: 490, y: 100, label: 'p' }, { id: 'q2', x: 570, y: 100, label: 'q' }, { id: 'r2', x: 490, y: 180, label: 'r' }, { id: 's2', x: 570, y: 180, label: 's' }
  ];
  var edges = Lp.map(function (p) { return { id: 'L' + p[0] + p[1], a: p[0], b: p[1] }; })
    .concat(Rp.map(function (p) { return { id: 'R' + p[0] + p[1], a: p[0], b: p[1] }; }));
  var degL = { B: 'c2', D: 'c2', q: 'c2', s: 'c2' };
  var degR = { BR: 'c2', BL: 'c2', r2: 'c2', s2: 'c2' };
  window.VIZ_CONFIGS['ex15'] = { kind: 'graph', label: 'Exercise 1.5: degree-2 vertices', w: 720, h: 290, r: 15,
    nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Two graphs with 8 vertices and 10 edges each. Vertices of degree 2 are the ones to watch.' },
      { show: Lids, hl: [], hn: degL, deg: Lids, text: 'Left graph: the degree-2 vertices are B, D, q and s. No two of them are joined. B is joined to A and C, D to A and C, q to p and r, and s to r and p.' },
      { show: Lids.concat(Rids), hl: [], hn: degR, deg: Rids, text: 'Right graph: the degree-2 vertices are BR, BL, r and s. BR is joined to BL, and r is joined to s. So they are adjacent in pairs.' },
      { show: Lids.concat(Rids), hl: ['RBRBL', 'Rr2s2'], hn: degR, text: 'An isomorphism keeps adjacency. The adjacent pair BR and BL would have to go to two adjacent degree-2 vertices on the left. There are none. So no isomorphism maps one graph onto the other.' }
    ] };
})();

/* ================= Exercise 1.4: reverted labelling (O and I on the left, the book's names on the right) ================= */
(function () {
  var L = [['O1','O2'],['O2','O3'],['O3','O4'],['O4','O5'],['O5','O1'],['O1','I1'],['O2','I2'],['O5','I3'],['O3','I4'],['O4','I5'],['I1','I4'],['I1','I5'],['I2','I3'],['I2','I5'],['I3','I4']];
  var R = [['T1','T2'],['T1','L'],['T2','R'],['T1','M2'],['T2','M1'],['M1','C'],['M2','C'],['C','D'],['M1','B1'],['M2','B2'],['L','D'],['R','D'],['L','B1'],['R','B2'],['B1','B2']];
  var Lids = L.map(function (p) { return 'L' + p[0] + p[1]; });
  var Rids = R.map(function (p) { return 'R' + p[0] + p[1]; });
  var map = { B2: 'O1', M2: 'O2', T1: 'O3', T2: 'O4', R: 'O5', B1: 'I1', C: 'I2', D: 'I3', L: 'I4', M1: 'I5' };
  var nodes = [
    { id: 'O1', x: 200, y: 35, label: 'O1' }, { id: 'O2', x: 50, y: 135, label: 'O2' }, { id: 'O3', x: 110, y: 265, label: 'O3' },
    { id: 'O4', x: 290, y: 265, label: 'O4' }, { id: 'O5', x: 350, y: 135, label: 'O5' },
    { id: 'I1', x: 200, y: 105, label: 'I1' }, { id: 'I2', x: 130, y: 160, label: 'I2' }, { id: 'I3', x: 270, y: 160, label: 'I3' },
    { id: 'I4', x: 160, y: 215, label: 'I4' }, { id: 'I5', x: 240, y: 215, label: 'I5' },
    { id: 'T1', x: 470, y: 35, label: 'T1' }, { id: 'T2', x: 650, y: 35, label: 'T2' }, { id: 'L', x: 400, y: 130, label: 'L' },
    { id: 'R', x: 720, y: 130, label: 'R' }, { id: 'M1', x: 530, y: 110, label: 'M1' }, { id: 'M2', x: 600, y: 110, label: 'M2' },
    { id: 'C', x: 565, y: 160, label: 'C' }, { id: 'D', x: 565, y: 215, label: 'D' }, { id: 'B1', x: 450, y: 265, label: 'B1' }, { id: 'B2', x: 680, y: 265, label: 'B2' }
  ];
  var edges = L.map(function (p) { return { id: 'L' + p[0] + p[1], a: p[0], b: p[1] }; })
    .concat(R.map(function (p) { return { id: 'R' + p[0] + p[1], a: p[0], b: p[1] }; }));
  window.VIZ_CONFIGS['ex14'] = { kind: 'graph', label: 'Exercise 1.4: the labelling of the two Petersen drawings', w: 760, h: 300, r: 15,
    nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Left: the outer ring O1 to O5 and the inner star I1 to I5. Right: the same shape with the names T1, T2, L, R, M1, M2, C, D, B1, B2.' },
      { show: Lids, hl: Lids, hn: {}, text: 'Left graph: 15 edges. Outer ring: O1O2, O2O3, O3O4, O4O5, O5O1. Spokes: O1I1, O2I2, O3I4, O4I5, O5I3. Inner star: I1I4, I1I5, I2I3, I2I5, I3I4.' },
      { show: Lids.concat(Rids), hl: Rids, hn: {}, text: 'Right graph: 15 edges with the names T, L, R, M, C, D, B.' },
      { show: Lids.concat(Rids), hl: [], hn: {}, label: map, text: 'Relabel the right graph with the matching: B2 becomes O1, M2 becomes O2, T1 becomes O3, T2 becomes O4, R becomes O5, B1 becomes I1, C becomes I2, D becomes I3, L becomes I4, M1 becomes I5.' },
      { show: Lids.concat(Rids), hl: ['LO1O2', 'RM2B2'], hn: {}, label: map, text: 'Check one edge: O1O2 on the left matches B2M2 on the right, and B2M2 is an edge. Doing this for all 15 edges shows the labelled graphs are the same.' }
    ] };
})();

/* ================= Exercise 1.19: graphs and their complements ================= */
(function () {
  function pairsOf(list) { var out = []; for (var i = 0; i < list.length; i++) for (var j = i + 1; j < list.length; j++) out.push([list[i], list[j]]); return out; }
  function mk(name, label, nodes, origEdges, compEdges, texts, w, h) {
    var E = origEdges.map(function (p) { return { id: 'O' + p[0] + p[1], a: p[0], b: p[1] }; })
      .concat(compEdges.map(function (p) { return { id: 'C' + p[0] + p[1], a: p[0], b: p[1] }; }));
    var oIds = origEdges.map(function (p) { return 'O' + p[0] + p[1]; });
    var cIds = compEdges.map(function (p) { return 'C' + p[0] + p[1]; });
    window.VIZ_CONFIGS[name] = { kind: 'graph', label: label, w: w, h: h, r: 14, nodes: nodes, edges: E,
      steps: [
        { show: oIds, hl: oIds, hn: {}, text: texts[0] },
        { show: cIds, hl: cIds, hn: {}, text: texts[1] }
      ] };
  }
  // 1.13: triangle A,B,C with pendant D at C. Left original, right complement (A-D, B-D; C isolated)
  mk('ex119a', 'Figure 1.13 and its complement', [
    { id: 'A', x: 30, y: 150, label: 'A' }, { id: 'B', x: 150, y: 150, label: 'B' }, { id: 'C', x: 90, y: 40, label: 'C' }, { id: 'D', x: 200, y: 40, label: 'D' },
    { id: 'A2', x: 330, y: 150, label: 'A' }, { id: 'B2', x: 450, y: 150, label: 'B' }, { id: 'C2', x: 390, y: 40, label: 'C' }, { id: 'D2', x: 500, y: 40, label: 'D' }
  ], [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D']],
    [['A2', 'D2'], ['B2', 'D2']],
    ['Left: Figure 1.13. The triangle A, B, C and the pendant edge CD. Its edges are AB, BC, CA and CD.', 'Right: the complement. Two vertices are joined in the complement exactly when they are not joined in the graph. The complement has AD and BD only. C is isolated, so it is not joined to anything.'], 540, 200);
  // 1.14: five vertices p,q,r,s,t
  mk('ex119b', 'Figure 1.14 and its complement', [
    { id: 'p', x: 50, y: 200, label: 'p' }, { id: 'q', x: 100, y: 70, label: 'q' }, { id: 'r', x: 160, y: 200, label: 'r' }, { id: 's', x: 210, y: 70, label: 's' }, { id: 't', x: 270, y: 200, label: 't' },
    { id: 'p2', x: 370, y: 200, label: 'p' }, { id: 'q2', x: 420, y: 70, label: 'q' }, { id: 'r2', x: 480, y: 200, label: 'r' }, { id: 's2', x: 530, y: 70, label: 's' }, { id: 't2', x: 590, y: 200, label: 't' }
  ], [['p', 'q'], ['q', 'r'], ['p', 'r'], ['r', 's'], ['s', 't'], ['r', 't'], ['q', 's']],
    [['p2', 's2'], ['p2', 't2'], ['q2', 't2']],
    ['Left: Figure 1.14. The edges are pq, qr, pr, rs, st, rt and qs. There are 7 edges.', 'Right: the complement has the edges ps, pt and qt, which are the pairs that are not joined on the left. So the complement is the path s, p, t, q. The vertex r is isolated.'], 640, 240);
  // 1.15: K(3,3) drawn as a hexagon with three long diagonals; complement is two triangles
  var hex = { a1: [60, 40], a2: [160, 40], a3: [210, 130], b1: [160, 220], b2: [60, 220], b3: [10, 130] };
  var nodes15 = Object.keys(hex).map(function (k) { return { id: k, x: hex[k][0], y: hex[k][1], label: k }; });
  var k33 = [['a1','b1'],['a1','b2'],['a1','b3'],['a2','b1'],['a2','b2'],['a2','b3'],['a3','b1'],['a3','b2'],['a3','b3']];
  var tri = [{ id: 'x1', x: 330, y: 40, label: 'a1' }, { id: 'x2', x: 300, y: 150, label: 'a2' }, { id: 'x3', x: 370, y: 150, label: 'a3' },
             { id: 'y1', x: 480, y: 40, label: 'b1' }, { id: 'y2', x: 450, y: 150, label: 'b2' }, { id: 'y3', x: 520, y: 150, label: 'b3' }];
  var all15 = nodes15.map(function (n) { return n; }).concat(tri);
  var E15 = k33.map(function (p, i) { return { id: 'O' + p[0] + p[1], a: p[0], b: p[1] }; })
    .concat([['x1','x2'],['x2','x3'],['x1','x3'],['y1','y2'],['y2','y3'],['y1','y3']].map(function (p) { return { id: 'C' + p[0] + p[1], a: p[0], b: p[1] }; }));
  var oIds15 = k33.map(function (p) { return 'O' + p[0] + p[1]; });
  var cIds15 = ['x1x2','x2x3','x1x3','y1y2','y2y3','y1y3'].map(function (x) { return 'C' + x; });
  window.VIZ_CONFIGS['ex119c'] = { kind: 'graph', label: 'Figure 1.15 and its complement', w: 600, h: 240, r: 14,
    nodes: all15, edges: E15,
    steps: [
      { show: oIds15, hl: oIds15, hn: {}, text: 'Left: Figure 1.15, six vertices and nine edges. Each vertex is joined to the three vertices of the other side, so it is K(3,3).' },
      { show: cIds15, hl: cIds15, hn: {}, text: 'Right: the complement. Pairs on the same side are not joined in K(3,3), so they are joined in the complement. The complement is two triangles: a1, a2, a3 and b1, b2, b3.' }
    ] };
})();

/* ================= Exercise 1.19 (corrected): the pendant edge of Figure 1.13 is BD ================= */
(function () {
  var nodes = [
    { id: 'A', x: 30, y: 150, label: 'A' }, { id: 'B', x: 90, y: 40, label: 'B' }, { id: 'C', x: 150, y: 150, label: 'C' }, { id: 'D', x: 200, y: 40, label: 'D' },
    { id: 'A2', x: 330, y: 150, label: 'A' }, { id: 'B2', x: 390, y: 40, label: 'B' }, { id: 'C2', x: 450, y: 150, label: 'C' }, { id: 'D2', x: 500, y: 40, label: 'D' }
  ];
  var orig = ['OAB', 'OBC', 'OCA', 'OBD'];
  var comp = ['CAD', 'CCD'];
  window.VIZ_CONFIGS['ex119a'] = { kind: 'graph', label: 'Figure 1.13 and its complement', w: 540, h: 200, r: 14,
    nodes: nodes,
    edges: [
      { id: 'OAB', a: 'A', b: 'B' }, { id: 'OBC', a: 'B', b: 'C' }, { id: 'OCA', a: 'C', b: 'A' }, { id: 'OBD', a: 'B', b: 'D' },
      { id: 'CAD', a: 'A2', b: 'D2' }, { id: 'CCD', a: 'C2', b: 'D2' }
    ],
    steps: [
      { show: orig, hl: orig, hn: {}, text: 'Left: Figure 1.13. The triangle A, B, C, and the pendant edge BD. Its edges are AB, BC, CA and BD.' },
      { show: comp, hl: comp, hn: { B2: 'c2' }, text: 'Right: the complement. The complement has AD and CD, the pairs that are not joined on the left. So it is the path A-D-C. B is joined to A, C and D on the left, so B is isolated in the complement.' }
    ] };
})();

/* ================= Exercise 1.19 (vertices kept in place, only the pendant edge moved to B) ================= */
(function () {
  var nodes = [
    { id: 'A', x: 30, y: 150, label: 'A' }, { id: 'B', x: 150, y: 150, label: 'B' }, { id: 'C', x: 90, y: 40, label: 'C' }, { id: 'D', x: 200, y: 40, label: 'D' },
    { id: 'A2', x: 330, y: 150, label: 'A' }, { id: 'B2', x: 450, y: 150, label: 'B' }, { id: 'C2', x: 390, y: 40, label: 'C' }, { id: 'D2', x: 500, y: 40, label: 'D' }
  ];
  var orig = ['OAB', 'OBC', 'OCA', 'OBD'];
  var comp = ['CAD', 'CCD'];
  window.VIZ_CONFIGS['ex119a'] = { kind: 'graph', label: 'Figure 1.13 and its complement', w: 540, h: 200, r: 14,
    nodes: nodes,
    edges: [
      { id: 'OAB', a: 'A', b: 'B' }, { id: 'OBC', a: 'B', b: 'C' }, { id: 'OCA', a: 'C', b: 'A' }, { id: 'OBD', a: 'B', b: 'D' },
      { id: 'CAD', a: 'A2', b: 'D2' }, { id: 'CCD', a: 'C2', b: 'D2' }
    ],
    steps: [
      { show: orig, hl: orig, hn: {}, text: 'Left: Figure 1.13. The triangle A, B, C, and the pendant edge BD. Its edges are AB, BC, CA and BD.' },
      { show: comp, hl: comp, hn: { B2: 'c2' }, text: 'Right: the complement. The complement has AD and CD, the pairs that are not joined on the left. So it is the path A-D-C. B is joined to A, C and D on the left, so B is isolated in the complement.' }
    ] };
})();

/* ================= Challenge 1.51: self-complementary graphs ================= */
(function(){
window.VIZ_CONFIGS["ex151a"] = {"kind": "graph", "label": "P(4) and its complement", "w": 600, "h": 200, "r": 14, "nodes": [{"id": "g1", "x": 40, "y": 60, "label": "1"}, {"id": "g2", "x": 110, "y": 60, "label": "2"}, {"id": "g3", "x": 180, "y": 60, "label": "3"}, {"id": "g4", "x": 250, "y": 60, "label": "4"}, {"id": "h1", "x": 340, "y": 60, "label": "1"}, {"id": "h2", "x": 410, "y": 60, "label": "2"}, {"id": "h3", "x": 480, "y": 60, "label": "3"}, {"id": "h4", "x": 550, "y": 60, "label": "4"}], "edges": [{"id": "G1_2", "a": "g1", "b": "g2"}, {"id": "G2_3", "a": "g2", "b": "g3"}, {"id": "G3_4", "a": "g3", "b": "g4"}, {"id": "C1_3", "a": "h1", "b": "h3"}, {"id": "C1_4", "a": "h1", "b": "h4"}, {"id": "C2_4", "a": "h2", "b": "h4"}], "steps": [{"show": ["G1_2", "G2_3", "G3_4"], "hl": ["G1_2", "G2_3", "G3_4"], "hn": {}, "text": "Left: the graph G with 3 edges."}, {"show": ["G1_2", "G2_3", "G3_4", "C1_3", "C1_4", "C2_4"], "hl": ["C1_3", "C1_4", "C2_4"], "hn": {}, "text": "Right: its complement. A pair is an edge of the complement exactly when it is not an edge of G. The complement also has 3 edges, so the counts match."}, {"show": ["G1_2", "G2_3", "G3_4", "C1_3", "C1_4", "C2_4"], "hl": [], "hn": {}, "label": {"h1": "2", "h2": "4", "h3": "1", "h4": "3"}, "text": "Relabel the complement: each vertex gets the number of the vertex it is matched with (vertex 1 of the complement is named 2, and so on). Now the complement has exactly the edges of G, so G is isomorphic to its complement."}]};
window.VIZ_CONFIGS["ex151b"] = {"kind": "graph", "label": "C(5) and its complement", "w": 540, "h": 240, "r": 14, "nodes": [{"id": "g1", "x": 90.0, "y": 40.0, "label": "1"}, {"id": "g2", "x": 166.0845213036123, "y": 95.2786404500042, "label": "2"}, {"id": "g3", "x": 137.02282018339787, "y": 184.72135954999578, "label": "3"}, {"id": "g4", "x": 42.97717981660216, "y": 184.72135954999578, "label": "4"}, {"id": "g5", "x": 13.915478696387709, "y": 95.27864045000422, "label": "5"}, {"id": "h1", "x": 390.0, "y": 40.0, "label": "1"}, {"id": "h2", "x": 466.0845213036123, "y": 95.2786404500042, "label": "2"}, {"id": "h3", "x": 437.02282018339787, "y": 184.72135954999578, "label": "3"}, {"id": "h4", "x": 342.9771798166022, "y": 184.72135954999578, "label": "4"}, {"id": "h5", "x": 313.9154786963877, "y": 95.27864045000422, "label": "5"}], "edges": [{"id": "G1_2", "a": "g1", "b": "g2"}, {"id": "G2_3", "a": "g2", "b": "g3"}, {"id": "G3_4", "a": "g3", "b": "g4"}, {"id": "G4_5", "a": "g4", "b": "g5"}, {"id": "G1_5", "a": "g1", "b": "g5"}, {"id": "C1_3", "a": "h1", "b": "h3"}, {"id": "C1_4", "a": "h1", "b": "h4"}, {"id": "C2_4", "a": "h2", "b": "h4"}, {"id": "C2_5", "a": "h2", "b": "h5"}, {"id": "C3_5", "a": "h3", "b": "h5"}], "steps": [{"show": ["G1_2", "G2_3", "G3_4", "G4_5", "G1_5"], "hl": ["G1_2", "G2_3", "G3_4", "G4_5", "G1_5"], "hn": {}, "text": "Left: the graph G with 5 edges."}, {"show": ["G1_2", "G2_3", "G3_4", "G4_5", "G1_5", "C1_3", "C1_4", "C2_4", "C2_5", "C3_5"], "hl": ["C1_3", "C1_4", "C2_4", "C2_5", "C3_5"], "hn": {}, "text": "Right: its complement. A pair is an edge of the complement exactly when it is not an edge of G. The complement also has 5 edges, so the counts match."}, {"show": ["G1_2", "G2_3", "G3_4", "G4_5", "G1_5", "C1_3", "C1_4", "C2_4", "C2_5", "C3_5"], "hl": [], "hn": {}, "label": {"h1": "1", "h2": "4", "h3": "2", "h4": "5", "h5": "3"}, "text": "Relabel the complement: each vertex gets the number of the vertex it is matched with (vertex 1 of the complement is named 1, and so on). Now the complement has exactly the edges of G, so G is isomorphic to its complement."}]};
window.VIZ_CONFIGS["ex151c"] = {"kind": "graph", "label": "The bull and its complement", "w": 540, "h": 220, "r": 14, "nodes": [{"id": "g1", "x": 90, "y": 40, "label": "1"}, {"id": "g2", "x": 50, "y": 150, "label": "2"}, {"id": "g3", "x": 130, "y": 150, "label": "3"}, {"id": "g4", "x": 170, "y": 40, "label": "4"}, {"id": "g5", "x": 10, "y": 150, "label": "5"}, {"id": "h1", "x": 390, "y": 40, "label": "1"}, {"id": "h2", "x": 350, "y": 150, "label": "2"}, {"id": "h3", "x": 430, "y": 150, "label": "3"}, {"id": "h4", "x": 470, "y": 40, "label": "4"}, {"id": "h5", "x": 310, "y": 150, "label": "5"}], "edges": [{"id": "G1_2", "a": "g1", "b": "g2"}, {"id": "G2_3", "a": "g2", "b": "g3"}, {"id": "G1_3", "a": "g1", "b": "g3"}, {"id": "G1_4", "a": "g1", "b": "g4"}, {"id": "G2_5", "a": "g2", "b": "g5"}, {"id": "C1_5", "a": "h1", "b": "h5"}, {"id": "C2_4", "a": "h2", "b": "h4"}, {"id": "C3_4", "a": "h3", "b": "h4"}, {"id": "C3_5", "a": "h3", "b": "h5"}, {"id": "C4_5", "a": "h4", "b": "h5"}], "steps": [{"show": ["G1_2", "G2_3", "G1_3", "G1_4", "G2_5"], "hl": ["G1_2", "G2_3", "G1_3", "G1_4", "G2_5"], "hn": {}, "text": "Left: the graph G with 5 edges."}, {"show": ["G1_2", "G2_3", "G1_3", "G1_4", "G2_5", "C1_5", "C2_4", "C3_4", "C3_5", "C4_5"], "hl": ["C1_5", "C2_4", "C3_4", "C3_5", "C4_5"], "hn": {}, "text": "Right: its complement. A pair is an edge of the complement exactly when it is not an edge of G. The complement also has 5 edges, so the counts match."}, {"show": ["G1_2", "G2_3", "G1_3", "G1_4", "G2_5", "C1_5", "C2_4", "C3_4", "C3_5", "C4_5"], "hl": [], "hn": {}, "label": {"h1": "4", "h2": "5", "h3": "3", "h4": "2", "h5": "1"}, "text": "Relabel the complement: each vertex gets the number of the vertex it is matched with (vertex 1 of the complement is named 4, and so on). Now the complement has exactly the edges of G, so G is isomorphic to its complement."}]};
window.VIZ_CONFIGS["ex151d"] = {"kind": "graph", "label": "An 8-vertex self-complementary graph and its complement", "w": 500, "h": 280, "r": 14, "nodes": [{"id": "g1", "x": 130.0, "y": 35.0, "label": "1"}, {"id": "g2", "x": 204.2462120245875, "y": 65.75378797541252, "label": "2"}, {"id": "g3", "x": 235.0, "y": 140.0, "label": "3"}, {"id": "g4", "x": 204.2462120245875, "y": 214.24621202458746, "label": "4"}, {"id": "g5", "x": 130.0, "y": 245.0, "label": "5"}, {"id": "g6", "x": 55.75378797541252, "y": 214.2462120245875, "label": "6"}, {"id": "g7", "x": 25.0, "y": 140.0, "label": "7"}, {"id": "g8", "x": 55.75378797541249, "y": 65.75378797541252, "label": "8"}, {"id": "h1", "x": 460.0, "y": 35.0, "label": "1"}, {"id": "h2", "x": 534.2462120245875, "y": 65.75378797541252, "label": "2"}, {"id": "h3", "x": 565.0, "y": 140.0, "label": "3"}, {"id": "h4", "x": 534.2462120245875, "y": 214.24621202458746, "label": "4"}, {"id": "h5", "x": 460.0, "y": 245.0, "label": "5"}, {"id": "h6", "x": 385.75378797541254, "y": 214.2462120245875, "label": "6"}, {"id": "h7", "x": 355.0, "y": 140.0, "label": "7"}, {"id": "h8", "x": 385.7537879754125, "y": 65.75378797541252, "label": "8"}], "edges": [{"id": "G1_3", "a": "g1", "b": "g3"}, {"id": "G1_5", "a": "g1", "b": "g5"}, {"id": "G1_6", "a": "g1", "b": "g6"}, {"id": "G1_8", "a": "g1", "b": "g8"}, {"id": "G2_4", "a": "g2", "b": "g4"}, {"id": "G2_6", "a": "g2", "b": "g6"}, {"id": "G3_8", "a": "g3", "b": "g8"}, {"id": "G4_6", "a": "g4", "b": "g6"}, {"id": "G4_7", "a": "g4", "b": "g7"}, {"id": "G4_8", "a": "g4", "b": "g8"}, {"id": "G5_6", "a": "g5", "b": "g6"}, {"id": "G5_7", "a": "g5", "b": "g7"}, {"id": "G6_8", "a": "g6", "b": "g8"}, {"id": "G7_8", "a": "g7", "b": "g8"}, {"id": "C1_2", "a": "h1", "b": "h2"}, {"id": "C1_4", "a": "h1", "b": "h4"}, {"id": "C1_7", "a": "h1", "b": "h7"}, {"id": "C2_3", "a": "h2", "b": "h3"}, {"id": "C2_5", "a": "h2", "b": "h5"}, {"id": "C2_7", "a": "h2", "b": "h7"}, {"id": "C2_8", "a": "h2", "b": "h8"}, {"id": "C3_4", "a": "h3", "b": "h4"}, {"id": "C3_5", "a": "h3", "b": "h5"}, {"id": "C3_6", "a": "h3", "b": "h6"}, {"id": "C3_7", "a": "h3", "b": "h7"}, {"id": "C4_5", "a": "h4", "b": "h5"}, {"id": "C5_8", "a": "h5", "b": "h8"}, {"id": "C6_7", "a": "h6", "b": "h7"}], "steps": [{"show": ["G1_3", "G1_5", "G1_6", "G1_8", "G2_4", "G2_6", "G3_8", "G4_6", "G4_7", "G4_8", "G5_6", "G5_7", "G6_8", "G7_8"], "hl": ["G1_3", "G1_5", "G1_6", "G1_8", "G2_4", "G2_6", "G3_8", "G4_6", "G4_7", "G4_8", "G5_6", "G5_7", "G6_8", "G7_8"], "hn": {}, "text": "Left: the graph G with 14 edges."}, {"show": ["G1_3", "G1_5", "G1_6", "G1_8", "G2_4", "G2_6", "G3_8", "G4_6", "G4_7", "G4_8", "G5_6", "G5_7", "G6_8", "G7_8", "C1_2", "C1_4", "C1_7", "C2_3", "C2_5", "C2_7", "C2_8", "C3_4", "C3_5", "C3_6", "C3_7", "C4_5", "C5_8", "C6_7"], "hl": ["C1_2", "C1_4", "C1_7", "C2_3", "C2_5", "C2_7", "C2_8", "C3_4", "C3_5", "C3_6", "C3_7", "C4_5", "C5_8", "C6_7"], "hn": {}, "text": "Right: its complement. A pair is an edge of the complement exactly when it is not an edge of G. The complement also has 14 edges, so the counts match."}, {"show": ["G1_3", "G1_5", "G1_6", "G1_8", "G2_4", "G2_6", "G3_8", "G4_6", "G4_7", "G4_8", "G5_6", "G5_7", "G6_8", "G7_8", "C1_2", "C1_4", "C1_7", "C2_3", "C2_5", "C2_7", "C2_8", "C3_4", "C3_5", "C3_6", "C3_7", "C4_5", "C5_8", "C6_7"], "hl": [], "hn": {}, "label": {"h1": "7", "h2": "8", "h3": "6", "h4": "5", "h5": "1", "h6": "2", "h7": "4", "h8": "3"}, "text": "Relabel the complement: each vertex gets the number of the vertex it is matched with (vertex 1 of the complement is named 7, and so on). Now the complement has exactly the edges of G, so G is isomorphic to its complement."}]};
})();

/* ================= Chapter 2 theory figures ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var pos = { v: [60, 60], w: [200, 60], x: [200, 180], y: [60, 180], z: [270, 120] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var edges = [
    { id: 'vw', a: 'v', b: 'w' }, { id: 'wx', a: 'w', b: 'x' }, { id: 'xy', a: 'x', b: 'y' }, { id: 'yv', a: 'y', b: 'v' },
    { id: 'yz', a: 'y', b: 'z' }, { id: 'zx', a: 'z', b: 'x' }, { id: 'xv', a: 'x', b: 'v' }
  ];
  var path = ['vw', 'wx', 'xy', 'yz'];
  var cyc = ['vw', 'wx', 'xy', 'yv'];
  var ctrail = ['vw', 'wx', 'xy', 'yz', 'zx', 'xv'];
  C['ch2walk'] = { kind: 'graph', label: 'Walk, trail, path and cycle', w: 340, h: 230, r: 15, nodes: nodes, edges: edges,
    steps: [
      { show: path, hl: path, hn: {}, text: 'A path: v, w, x, y, z. Every vertex is different and every edge is used once. This is a path of length 4.' },
      { show: cyc, hl: cyc, hn: {}, text: 'A cycle: v, w, x, y, back to v. It is a closed path with at least one edge. This is a cycle of length 4.' },
      { show: ctrail, hl: ctrail, hn: {}, text: 'A closed trail: v, w, x, y, z, x, v. Every edge is used once, but x is visited twice. So it is a trail and not a path.' }
    ] };

  // bipartite: two-colouring of the 6-cycle
  var hex = { '1': [160, 30], '2': [260, 90], '3': [260, 180], '4': [160, 240], '5': [60, 180], '6': [60, 90] };
  var n6 = Object.keys(hex).map(function (k) { return { id: 'h' + k, x: hex[k][0], y: hex[k][1], label: k }; });
  var e6 = [['1', '2'], ['2', '3'], ['3', '4'], ['4', '5'], ['5', '6'], ['6', '1']].map(function (p) { return { id: 'h' + p[0] + p[1], a: 'h' + p[0], b: 'h' + p[1] }; });
  C['ch2bip'] = { kind: 'graph', label: 'Two-colouring the 6-cycle', w: 320, h: 270, r: 16, nodes: n6, edges: e6,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Start: colour vertex 1 with colour A (green).' },
      { show: ['h12', 'h61'], hl: ['h12', 'h61'], hn: { h1: 'c1', h2: 'c2', h6: 'c2' }, text: 'Each neighbour of 1 gets the other colour B (blue). So 2 and 6 are blue.' },
      { show: ['h12', 'h23', 'h61', 'h56'], hl: ['h23', 'h56'], hn: { h1: 'c1', h2: 'c2', h6: 'c2', h3: 'c1', h5: 'c1' }, text: 'The neighbours of 2 and 6 get colour A. So 3 and 5 are green.' },
      { show: e6.map(function (e) { return e.id; }), hl: ['h34', 'h45'], hn: { h1: 'c1', h2: 'c2', h3: 'c1', h4: 'c2', h5: 'c1', h6: 'c2' }, text: 'The last vertex, 4, is blue. Every edge joins a green and a blue vertex, so the 6-cycle is bipartite. An odd cycle would fail at the last step, because its last vertex would need both colours.' }
    ] };

  // Eulerian: bowtie, Euler circuit c-a-b-c-d-e-c
  var bp = { c: [200, 120], a: [90, 40], b: [90, 200], d: [310, 40], e: [310, 200] };
  var bn = Object.keys(bp).map(function (k) { return { id: k, x: bp[k][0], y: bp[k][1], label: k }; });
  var be = [['c','a'],['a','b'],['b','c'],['c','d'],['d','e'],['e','c']].map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var seq = ['ca', 'ab', 'bc', 'cd', 'de', 'ec'];
  var stepsE = [{ show: [], hl: [], hn: { c: 'c1' }, text: 'Every vertex has even degree: c has degree 4, and a, b, d, e each have degree 2. So the graph is Eulerian, by Theorem 2.9. Start at c.' }];
  for (var k = 1; k <= seq.length; k++) {
    stepsE.push({ show: seq.slice(0, k), hl: [seq[k - 1]], hn: { c: 'c1' }, text: 'Trail step ' + k + ': follow the edge ' + seq[k - 1] + ' without repeating an edge. ' + (k === seq.length ? 'Back at c after using every edge once: an Eulerian trail.' : '') });
  }
  C['ch2euler'] = { kind: 'graph', label: 'An Eulerian trail', w: 380, h: 240, r: 16, nodes: bn, edges: be, steps: stepsE };

  // Hamiltonian: K4 with the cycle 1-2-3-4-1
  var kp = { '1': [60, 40], '2': [320, 40], '3': [320, 200], '4': [60, 200] };
  var kn = Object.keys(kp).map(function (k) { return { id: 'k' + k, x: kp[k][0], y: kp[k][1], label: k }; });
  var ke = [['1','2'],['1','3'],['1','4'],['2','3'],['2','4'],['3','4']].map(function (p) { return { id: 'k' + p[0] + p[1], a: 'k' + p[0], b: 'k' + p[1] }; });
  var ham = ['k12', 'k23', 'k34', 'k14'];
  C['ch2ham'] = { kind: 'graph', label: 'A Hamiltonian cycle', w: 380, h: 240, r: 16, nodes: kn, edges: ke,
    steps: [
      { show: ke.map(function (e) { return e.id; }), hl: [], hn: {}, text: 'K4: four vertices, every pair joined. Each vertex has degree 3, which is at least n/2 = 2, so Dirac (Corollary 2.17) says it is Hamiltonian.' },
      { show: ['k12'], hl: ['k12'], hn: {}, text: 'Find a closed walk through every vertex exactly once. Start at 1 and go to 2.' },
      { show: ['k12', 'k23'], hl: ['k23'], hn: {}, text: 'Go from 2 to 3.' },
      { show: ['k12', 'k23', 'k34'], hl: ['k34'], hn: {}, text: 'Go from 3 to 4.' },
      { show: ham, hl: ['k14'], hn: {}, text: 'Go from 4 back to 1. The cycle 1, 2, 3, 4, 1 visits each vertex once. It is a Hamiltonian cycle.' }
    ] };
})();

/* ================= Chapter 2 exercise 2.5: a disconnected graph and its complement ================= */
(function () {
  var nodes = [
    { id: 'p1', x: 40, y: 60, label: '1' }, { id: 'p2', x: 40, y: 170, label: '2' }, { id: 'p3', x: 170, y: 60, label: '3' }, { id: 'p4', x: 170, y: 170, label: '4' },
    { id: 'q1', x: 340, y: 60, label: '1' }, { id: 'q2', x: 340, y: 170, label: '2' }, { id: 'q3', x: 470, y: 60, label: '3' }, { id: 'q4', x: 470, y: 170, label: '4' }
  ];
  var G = ['Gp1p2', 'Gp3p4'];
  var Cc = ['Cq1q3', 'Cq1q4', 'Cq2q3', 'Cq2q4'];
  window.VIZ_CONFIGS['ch2c5'] = { kind: 'graph', label: 'Exercise 2.5: G disconnected, complement connected', w: 540, h: 230, r: 15,
    nodes: nodes,
    edges: [
      { id: 'Gp1p2', a: 'p1', b: 'p2' }, { id: 'Gp3p4', a: 'p3', b: 'p4' },
      { id: 'Cq1q3', a: 'q1', b: 'q3' }, { id: 'Cq1q4', a: 'q1', b: 'q4' }, { id: 'Cq2q3', a: 'q2', b: 'q3' }, { id: 'Cq2q4', a: 'q2', b: 'q4' }
    ],
    steps: [
      { show: G, hl: G, hn: {}, text: 'G has two components: {1, 2} and {3, 4}. G is disconnected.' },
      { show: Cc, hl: Cc, hn: {}, text: 'The complement joins every vertex of one component to every vertex of the other. The complement has 4 edges: 13, 14, 23 and 24.' },
      { show: Cc, hl: ['Cq1q3', 'Cq2q3'], hn: { q1: 'c1', q2: 'c1', q3: 'c1' }, text: 'Take vertices 1 and 2, which are in the same component of G. Pick 3 in the other component. Then 1 to 3 to 2 is a path in the complement. So the complement is connected.' }
    ] };
})();

/* ================= Exercise 2.1: the Petersen graph (labels as in Chapter 1, Exercise 1.4) ================= */
(function () {
  var P = { O1: [200, 35], O2: [50, 135], O3: [110, 265], O4: [290, 265], O5: [350, 135], I1: [200, 105], I2: [130, 160], I3: [270, 160], I4: [160, 215], I5: [240, 215] };
  var nodes = Object.keys(P).map(function (k) { return { id: k, x: P[k][0], y: P[k][1], label: k }; });
  var E = [['O1','O2'],['O2','O3'],['O3','O4'],['O4','O5'],['O5','O1'],['O1','I1'],['O2','I2'],['O5','I3'],['O3','I4'],['O4','I5'],['I1','I4'],['I1','I5'],['I2','I3'],['I2','I5'],['I3','I4']];
  var edges = E.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  function ids(pairs) { return pairs.map(function (p) { var a = p[0], b = p[1]; var f = E.filter(function (q) { return (q[0] === a && q[1] === b) || (q[0] === b && q[1] === a); })[0]; return f[0] + f[1]; }); }
  function pairsOf(seq) { var out = []; for (var i = 0; i + 1 < seq.length; i++) out.push([seq[i], seq[i + 1]]); return out; }
  var trail5 = ids(pairsOf(['O1','O5','O4','O3','I4','I1']));
  var path9 = ids(pairsOf(['O1','O5','O4','O3','O2','I2','I3','I4','I1','I5']));
  var cyc5 = ids(pairsOf(['O1','O5','O4','O3','O2','O1']));
  var cyc6 = ids(pairsOf(['I1','I4','O3','O4','O5','O1','I1']));
  var cut3 = ids([['O2','O1'],['O2','O3'],['O2','I2']]);
  var all = E.map(function (p) { return p[0] + p[1]; });
  var keep3 = all.filter(function (x) { return cut3.indexOf(x) < 0; });
  window.VIZ_CONFIGS['ch2pet'] = { kind: 'graph', label: 'Exercise 2.1: the Petersen graph', w: 400, h: 300, r: 15, nodes: nodes, edges: edges,
    steps: [
      { show: trail5, hl: trail5, hn: {}, text: 'Trail of length 5: O1, O5, O4, O3, I4, I1. The five edges are different, so it is a trail. Vertices may repeat in a trail, but edges may not.' },
      { show: path9, hl: path9, hn: {}, text: 'Path of length 9: O1, O5, O4, O3, O2, I2, I3, I4, I1, I5. All ten vertices are different, so it is a path of length 9.' },
      { show: cyc5, hl: cyc5, hn: {}, text: 'Cycle of length 5: the outer ring O1, O5, O4, O3, O2, back to O1.' },
      { show: cyc6, hl: cyc6, hn: {}, text: 'Cycle of length 6: I1, I4, O3, O4, O5, O1, back to I1.' },
      { show: keep3, hl: [], hn: { O2: 'c2' }, text: 'Cutset of size 3: delete the three edges at O2 (O1O2, O2O3, O2I2). O2 is cut off, so the graph is disconnected. No smaller set disconnects it, so these three edges form a cutset.' }
    ] };
})();

/* ================= Exercise 1.32: connected simple cubic graphs on at most eight vertices ================= */
(function(){
window.VIZ_CONFIGS["ex132_1"] = {"kind": "graph", "label": "Cubic graph 1: K(4), the complete graph on four vertices", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 260, "y": 140, "label": "2"}, {"id": "v2", "x": 150, "y": 250, "label": "3"}, {"id": "v3", "x": 40, "y": 140, "label": "4"}], "edges": [{"id": "e0_1", "a": "v0", "b": "v1"}, {"id": "e0_2", "a": "v0", "b": "v2"}, {"id": "e0_3", "a": "v0", "b": "v3"}, {"id": "e1_2", "a": "v1", "b": "v2"}, {"id": "e1_3", "a": "v1", "b": "v3"}, {"id": "e2_3", "a": "v2", "b": "v3"}], "steps": [{"show": ["e0_1", "e0_2", "e0_3", "e1_2", "e1_3", "e2_3"], "hl": ["e0_1", "e0_2", "e0_3", "e1_2", "e1_3", "e2_3"], "hn": {}, "text": "Cubic graph 1 on 4 vertices: every vertex has degree 3. It is K(4), the complete graph on four vertices."}]};
window.VIZ_CONFIGS["ex132_2"] = {"kind": "graph", "label": "Cubic graph 2: the triangular prism", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 245, "y": 85, "label": "2"}, {"id": "v2", "x": 245, "y": 195, "label": "3"}, {"id": "v3", "x": 150, "y": 250, "label": "4"}, {"id": "v4", "x": 55, "y": 195, "label": "5"}, {"id": "v5", "x": 55, "y": 85, "label": "6"}], "edges": [{"id": "e0_1", "a": "v0", "b": "v1"}, {"id": "e0_2", "a": "v0", "b": "v2"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e1_2", "a": "v1", "b": "v2"}, {"id": "e1_4", "a": "v1", "b": "v4"}, {"id": "e2_3", "a": "v2", "b": "v3"}, {"id": "e3_4", "a": "v3", "b": "v4"}, {"id": "e3_5", "a": "v3", "b": "v5"}, {"id": "e4_5", "a": "v4", "b": "v5"}], "steps": [{"show": ["e0_1", "e0_2", "e0_5", "e1_2", "e1_4", "e2_3", "e3_4", "e3_5", "e4_5"], "hl": ["e0_1", "e0_2", "e0_5", "e1_2", "e1_4", "e2_3", "e3_4", "e3_5", "e4_5"], "hn": {}, "text": "Cubic graph 2 on 6 vertices: every vertex has degree 3. It is the triangular prism."}]};
window.VIZ_CONFIGS["ex132_3"] = {"kind": "graph", "label": "Cubic graph 3: K(3,3), bipartite", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 245, "y": 85, "label": "2"}, {"id": "v2", "x": 245, "y": 195, "label": "3"}, {"id": "v3", "x": 150, "y": 250, "label": "4"}, {"id": "v4", "x": 55, "y": 195, "label": "5"}, {"id": "v5", "x": 55, "y": 85, "label": "6"}], "edges": [{"id": "e0_3", "a": "v0", "b": "v3"}, {"id": "e0_4", "a": "v0", "b": "v4"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e1_3", "a": "v1", "b": "v3"}, {"id": "e1_4", "a": "v1", "b": "v4"}, {"id": "e1_5", "a": "v1", "b": "v5"}, {"id": "e2_3", "a": "v2", "b": "v3"}, {"id": "e2_4", "a": "v2", "b": "v4"}, {"id": "e2_5", "a": "v2", "b": "v5"}], "steps": [{"show": ["e0_3", "e0_4", "e0_5", "e1_3", "e1_4", "e1_5", "e2_3", "e2_4", "e2_5"], "hl": ["e0_3", "e0_4", "e0_5", "e1_3", "e1_4", "e1_5", "e2_3", "e2_4", "e2_5"], "hn": {}, "text": "Cubic graph 3 on 6 vertices: every vertex has degree 3. It is K(3,3), bipartite."}]};
window.VIZ_CONFIGS["ex132_4"] = {"kind": "graph", "label": "Cubic graph 4: an 8-vertex cubic graph with triangles", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 228, "y": 62, "label": "2"}, {"id": "v2", "x": 260, "y": 140, "label": "3"}, {"id": "v3", "x": 228, "y": 218, "label": "4"}, {"id": "v4", "x": 150, "y": 250, "label": "5"}, {"id": "v5", "x": 72, "y": 218, "label": "6"}, {"id": "v6", "x": 40, "y": 140, "label": "7"}, {"id": "v7", "x": 72, "y": 62, "label": "8"}], "edges": [{"id": "e0_3", "a": "v0", "b": "v3"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e0_6", "a": "v0", "b": "v6"}, {"id": "e1_2", "a": "v1", "b": "v2"}, {"id": "e1_4", "a": "v1", "b": "v4"}, {"id": "e1_7", "a": "v1", "b": "v7"}, {"id": "e2_4", "a": "v2", "b": "v4"}, {"id": "e2_6", "a": "v2", "b": "v6"}, {"id": "e3_6", "a": "v3", "b": "v6"}, {"id": "e3_7", "a": "v3", "b": "v7"}, {"id": "e4_5", "a": "v4", "b": "v5"}, {"id": "e5_7", "a": "v5", "b": "v7"}], "steps": [{"show": ["e0_3", "e0_5", "e0_6", "e1_2", "e1_4", "e1_7", "e2_4", "e2_6", "e3_6", "e3_7", "e4_5", "e5_7"], "hl": ["e0_3", "e0_5", "e0_6", "e1_2", "e1_4", "e1_7", "e2_4", "e2_6", "e3_6", "e3_7", "e4_5", "e5_7"], "hn": {}, "text": "Cubic graph 4 on 8 vertices: every vertex has degree 3. It is an 8-vertex cubic graph with triangles."}]};
window.VIZ_CONFIGS["ex132_5"] = {"kind": "graph", "label": "Cubic graph 5: the cube Q(3), bipartite and triangle-free", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 228, "y": 62, "label": "2"}, {"id": "v2", "x": 260, "y": 140, "label": "3"}, {"id": "v3", "x": 228, "y": 218, "label": "4"}, {"id": "v4", "x": 150, "y": 250, "label": "5"}, {"id": "v5", "x": 72, "y": 218, "label": "6"}, {"id": "v6", "x": 40, "y": 140, "label": "7"}, {"id": "v7", "x": 72, "y": 62, "label": "8"}], "edges": [{"id": "e0_1", "a": "v0", "b": "v1"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e0_7", "a": "v0", "b": "v7"}, {"id": "e1_3", "a": "v1", "b": "v3"}, {"id": "e1_6", "a": "v1", "b": "v6"}, {"id": "e2_4", "a": "v2", "b": "v4"}, {"id": "e2_5", "a": "v2", "b": "v5"}, {"id": "e2_7", "a": "v2", "b": "v7"}, {"id": "e3_4", "a": "v3", "b": "v4"}, {"id": "e3_7", "a": "v3", "b": "v7"}, {"id": "e4_6", "a": "v4", "b": "v6"}, {"id": "e5_6", "a": "v5", "b": "v6"}], "steps": [{"show": ["e0_1", "e0_5", "e0_7", "e1_3", "e1_6", "e2_4", "e2_5", "e2_7", "e3_4", "e3_7", "e4_6", "e5_6"], "hl": ["e0_1", "e0_5", "e0_7", "e1_3", "e1_6", "e2_4", "e2_5", "e2_7", "e3_4", "e3_7", "e4_6", "e5_6"], "hn": {}, "text": "Cubic graph 5 on 8 vertices: every vertex has degree 3. It is the cube Q(3), bipartite and triangle-free."}]};
window.VIZ_CONFIGS["ex132_6"] = {"kind": "graph", "label": "Cubic graph 6: an 8-vertex cubic graph with triangles", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 228, "y": 62, "label": "2"}, {"id": "v2", "x": 260, "y": 140, "label": "3"}, {"id": "v3", "x": 228, "y": 218, "label": "4"}, {"id": "v4", "x": 150, "y": 250, "label": "5"}, {"id": "v5", "x": 72, "y": 218, "label": "6"}, {"id": "v6", "x": 40, "y": 140, "label": "7"}, {"id": "v7", "x": 72, "y": 62, "label": "8"}], "edges": [{"id": "e0_2", "a": "v0", "b": "v2"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e0_6", "a": "v0", "b": "v6"}, {"id": "e1_3", "a": "v1", "b": "v3"}, {"id": "e1_4", "a": "v1", "b": "v4"}, {"id": "e1_7", "a": "v1", "b": "v7"}, {"id": "e2_3", "a": "v2", "b": "v3"}, {"id": "e2_5", "a": "v2", "b": "v5"}, {"id": "e3_7", "a": "v3", "b": "v7"}, {"id": "e4_6", "a": "v4", "b": "v6"}, {"id": "e4_7", "a": "v4", "b": "v7"}, {"id": "e5_6", "a": "v5", "b": "v6"}], "steps": [{"show": ["e0_2", "e0_5", "e0_6", "e1_3", "e1_4", "e1_7", "e2_3", "e2_5", "e3_7", "e4_6", "e4_7", "e5_6"], "hl": ["e0_2", "e0_5", "e0_6", "e1_3", "e1_4", "e1_7", "e2_3", "e2_5", "e3_7", "e4_6", "e4_7", "e5_6"], "hn": {}, "text": "Cubic graph 6 on 8 vertices: every vertex has degree 3. It is an 8-vertex cubic graph with triangles."}]};
window.VIZ_CONFIGS["ex132_7"] = {"kind": "graph", "label": "Cubic graph 7: the Wagner graph (8 vertices, triangle-free, not bipartite)", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 228, "y": 62, "label": "2"}, {"id": "v2", "x": 260, "y": 140, "label": "3"}, {"id": "v3", "x": 228, "y": 218, "label": "4"}, {"id": "v4", "x": 150, "y": 250, "label": "5"}, {"id": "v5", "x": 72, "y": 218, "label": "6"}, {"id": "v6", "x": 40, "y": 140, "label": "7"}, {"id": "v7", "x": 72, "y": 62, "label": "8"}], "edges": [{"id": "e0_1", "a": "v0", "b": "v1"}, {"id": "e0_3", "a": "v0", "b": "v3"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e1_2", "a": "v1", "b": "v2"}, {"id": "e1_6", "a": "v1", "b": "v6"}, {"id": "e2_4", "a": "v2", "b": "v4"}, {"id": "e2_5", "a": "v2", "b": "v5"}, {"id": "e3_4", "a": "v3", "b": "v4"}, {"id": "e3_6", "a": "v3", "b": "v6"}, {"id": "e4_7", "a": "v4", "b": "v7"}, {"id": "e5_7", "a": "v5", "b": "v7"}, {"id": "e6_7", "a": "v6", "b": "v7"}], "steps": [{"show": ["e0_1", "e0_3", "e0_5", "e1_2", "e1_6", "e2_4", "e2_5", "e3_4", "e3_6", "e4_7", "e5_7", "e6_7"], "hl": ["e0_1", "e0_3", "e0_5", "e1_2", "e1_6", "e2_4", "e2_5", "e3_4", "e3_6", "e4_7", "e5_7", "e6_7"], "hn": {}, "text": "Cubic graph 7 on 8 vertices: every vertex has degree 3. It is the Wagner graph (8 vertices, triangle-free, not bipartite)."}]};
window.VIZ_CONFIGS["ex132_8"] = {"kind": "graph", "label": "Cubic graph 8: an 8-vertex cubic graph with triangles", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 228, "y": 62, "label": "2"}, {"id": "v2", "x": 260, "y": 140, "label": "3"}, {"id": "v3", "x": 228, "y": 218, "label": "4"}, {"id": "v4", "x": 150, "y": 250, "label": "5"}, {"id": "v5", "x": 72, "y": 218, "label": "6"}, {"id": "v6", "x": 40, "y": 140, "label": "7"}, {"id": "v7", "x": 72, "y": 62, "label": "8"}], "edges": [{"id": "e0_3", "a": "v0", "b": "v3"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e0_7", "a": "v0", "b": "v7"}, {"id": "e1_2", "a": "v1", "b": "v2"}, {"id": "e1_4", "a": "v1", "b": "v4"}, {"id": "e1_5", "a": "v1", "b": "v5"}, {"id": "e2_3", "a": "v2", "b": "v3"}, {"id": "e2_6", "a": "v2", "b": "v6"}, {"id": "e3_7", "a": "v3", "b": "v7"}, {"id": "e4_6", "a": "v4", "b": "v6"}, {"id": "e4_7", "a": "v4", "b": "v7"}, {"id": "e5_6", "a": "v5", "b": "v6"}], "steps": [{"show": ["e0_3", "e0_5", "e0_7", "e1_2", "e1_4", "e1_5", "e2_3", "e2_6", "e3_7", "e4_6", "e4_7", "e5_6"], "hl": ["e0_3", "e0_5", "e0_7", "e1_2", "e1_4", "e1_5", "e2_3", "e2_6", "e3_7", "e4_6", "e4_7", "e5_6"], "hn": {}, "text": "Cubic graph 8 on 8 vertices: every vertex has degree 3. It is an 8-vertex cubic graph with triangles."}]};
})();

/* ================= Section 2, van Steen Q6: the party of handshakes ================= */
(function () {
  var pos = { A: [150, 40], B: [60, 130], C: [240, 130], D: [110, 230], E: [200, 230] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var E = [['A','B'],['A','C'],['A','D'],['B','C'],['B','E']];
  var edges = E.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var ids = edges.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['s2q6'] = { kind: 'graph', label: 'Five people and their handshakes', w: 320, h: 270, r: 16, nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Five people, A to E, and no handshakes yet. Each person is a vertex and each handshake is an edge.' },
      { show: ids, hl: ids, hn: {}, text: 'Add the handshakes. Each handshake is an edge joining two people.' },
      { show: ids, hl: [], hn: { A: 'c1', B: 'c1' }, deg: ids, text: 'Degrees (number of handshakes): A 3, B 3, C 2, D 1, E 1. A and B both shook 3 hands, so two people have the same degree.' }
    ] };
})();

/* ================= Section 2, van Steen Q22 / Exercise 2.5: the triangle inequality ================= */
(function () {
  var pos = { u: [60, 60], x: [170, 30], v: [280, 60], y: [280, 170], w: [170, 200], z: [60, 170] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var E = [['u','x'],['x','v'],['v','y'],['y','w'],['w','z'],['z','u']];
  var edges = E.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var uv = ['ux', 'xv'], vw = ['vy', 'yw'], uw = ['wz', 'zu'];
  window.VIZ_CONFIGS['s2q22'] = { kind: 'graph', label: 'The triangle inequality for distances', w: 340, h: 240, r: 15, nodes: nodes, edges: edges,
    steps: [
      { show: uv, hl: uv, hn: { u: 'c1', v: 'c2' }, text: 'Take a shortest path from u to v. It has length d(u,v) = 2, via x.' },
      { show: uv.concat(vw), hl: vw, hn: { u: 'c1', v: 'c2', w: 'c2' }, text: 'Take a shortest path from v to w. It has length d(v,w) = 2, via y. Joining the two paths gives a walk from u to w of length 2 + 2 = 4.' },
      { show: uv.concat(vw, uw), hl: uw, hn: { u: 'c1', w: 'c2' }, text: 'The walk from u to w has length 4, but it is not always a path. The shortest path from u to w is u, z, w, of length d(u,w) = 2. So d(u,w) = 2 is at most 4 = d(u,v) + d(v,w).' }
    ] };
})();

/* ================= PP 6: twelve edges, six vertices of degree 3, a 9-vertex example ================= */
(function () {
  var pos = { a1: [150, 40], a2: [230, 80], a3: [230, 160], a4: [150, 200], a5: [70, 160], a6: [70, 80], b1: [255, 15], b2: [255, 235], b3: [15, 120] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var cyc = [['a1','a2'],['a2','a3'],['a3','a4'],['a4','a5'],['a5','a6'],['a6','a1']];
  var bed = [['b1','a1'],['b1','a2'],['b2','a3'],['b2','a4'],['b3','a5'],['b3','a6']];
  var all = cyc.concat(bed).map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var cIds = cyc.map(function (p) { return p[0] + p[1]; });
  var allIds = all.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['s2pp6'] = { kind: 'graph', label: 'PP 6: a 9-vertex graph with 12 edges', w: 320, h: 260, r: 14, nodes: nodes, edges: all,
    steps: [
      { show: cIds, hl: cIds, hn: {}, text: 'Start with a 6-cycle a1 to a6. Each a vertex has degree 2 so far.' },
      { show: allIds, hl: allIds.filter(function (x) { return cIds.indexOf(x) < 0; }), hn: {}, text: 'Add b1 joined to a1 and a2, b2 joined to a3 and a4, and b3 joined to a5 and a6. Each a vertex now has degree 3, and each b vertex has degree 2.' },
      { show: allIds, hl: [], hn: {}, deg: allIds, text: 'Check: six vertices of degree 3, three of degree 2. The degree sum is 6 times 3 plus 3 times 2 = 24, which is twice the 12 edges.' }
    ] };
})();

/* ================= PP 8(c): join i and j when i + j > n, here n = 4 ================= */
(function () {
  var pos = { '1': [60, 60], '2': [60, 200], '3': [200, 200], '4': [200, 60] };
  var nodes = Object.keys(pos).map(function (k) { return { id: 'v' + k, x: pos[k][0], y: pos[k][1], label: k }; });
  var pairs = [['1','4'],['2','3'],['2','4'],['3','4']];
  var edges = pairs.map(function (p) { return { id: 'e' + p[0] + p[1], a: 'v' + p[0], b: 'v' + p[1] }; });
  var ids = edges.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['s2pp8c'] = { kind: 'graph', label: 'PP 8(c): n = 4, join i and j when i + j > 4', w: 280, h: 260, r: 16, nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Four vertices labelled 1 to 4. Join i and j (i not equal to j) when i + j is greater than 4.' },
      { show: ids, hl: ids, hn: {}, text: 'The pairs with sum greater than 4 are 1+4 = 5, 2+3 = 5, 2+4 = 6 and 3+4 = 7. So the edges are 14, 23, 24 and 34. The pair 1+3 = 4 is not greater than 4, so 1 and 3 are not joined.' },
      { show: ids, hl: [], hn: { v2: 'c1', v3: 'c1' }, deg: ids, text: 'Degrees: vertex 1 has 1, vertices 2 and 3 have 2, and vertex 4 has 3. Only 2 and 3 have the same degree.' }
    ] };
})();

/* ================= PP 11(a): an isolated vertex with the most edges elsewhere (n = 5) ================= */
(function () {
  var nodes = [
    { id: 'v', x: 60, y: 140, label: 'v', sub: 'degree 0' },
    { id: 'a', x: 190, y: 50, label: 'a' }, { id: 'b', x: 320, y: 50, label: 'b' },
    { id: 'c', x: 320, y: 220, label: 'c' }, { id: 'd', x: 190, y: 220, label: 'd' }
  ];
  var pairs = [['a','b'],['a','c'],['a','d'],['b','c'],['b','d'],['c','d']];
  var edges = pairs.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var ids = edges.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp11a'] = { kind: 'graph', label: 'PP 11(a): n = 5, vertex v of degree 0', w: 380, h: 270, r: 16, nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: { v: 'c2' }, text: 'Suppose v has degree 0, with n = 5. The other four vertices a, b, c, d can hold at most C(4, 2) = 6 edges between them.' },
      { show: ids, hl: ids, hn: { v: 'c2' }, text: 'Join every pair of a, b, c, d. This is the most edges they can have: 6 = C(4, 2). v is still isolated.' },
      { show: ids, hl: [], hn: { v: 'c2' }, text: 'Any further edge would have to end at v, which is impossible. So a graph with v of degree 0 has at most C(n-1, 2) edges, which contradicts m > C(n-1, 2). So no vertex has degree 0.' }
    ] };
})();

/* ================= PP 11(b): a disconnected graph splits into two parts ================= */
(function () {
  var nodes = [
    { id: 'a1', x: 60, y: 80, label: 'a1' }, { id: 'a2', x: 60, y: 190, label: 'a2' },
    { id: 'b1', x: 230, y: 40, label: 'b1' }, { id: 'b2', x: 330, y: 130, label: 'b2' }, { id: 'b3', x: 230, y: 220, label: 'b3' }
  ];
  var A = [['a1','a2']], B = [['b1','b2'],['b2','b3'],['b1','b3']];
  var eA = A.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var eB = B.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var idsA = eA.map(function (e) { return e.id; }), idsB = eB.map(function (e) { return e.id; });
  var all = idsA.concat(idsB);
  window.VIZ_CONFIGS['pp11b'] = { kind: 'graph', label: 'PP 11(b): a disconnected graph with parts of sizes 2 and 3', w: 400, h: 260, r: 16,
    nodes: nodes, edges: eA.concat(eB),
    steps: [
      { show: [], hl: [], hn: {}, text: 'The problem gives the assumption m > C(n-1, 2), and we suppose the graph is disconnected. Split the vertices into two parts: a = 2 vertices (a1, a2) and n - a = 3 vertices (b1, b2, b3). No edge joins the two parts.' },
      { show: all, hl: all, hn: {}, text: 'The most edges inside each part: C(2, 2) + C(3, 2) = 1 + 3 = 4 edges.' },
      { show: all, hl: [], hn: {}, text: 'Compare with a = 1: all 4 other vertices in one part give C(4, 2) = 6 edges. The sum is largest at the extremes a = 1 or a = n - 1, so it is at most C(n-1, 2). This contradicts the assumption m > C(n-1, 2) from the problem. So the graph is connected.' }
    ] };
})();

/* ================= PP 11(c): K(n-1) plus one isolated vertex is disconnected ================= */
(function () {
  var nodes = [
    { id: 'a', x: 190, y: 50, label: 'a' }, { id: 'b', x: 320, y: 50, label: 'b' },
    { id: 'c', x: 320, y: 220, label: 'c' }, { id: 'd', x: 190, y: 220, label: 'd' }, { id: 'v', x: 60, y: 140, label: 'v' }
  ];
  var pairs = [['a','b'],['a','c'],['a','d'],['b','c'],['b','d'],['c','d']];
  var edges = pairs.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var ids = edges.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp11c'] = { kind: 'graph', label: 'PP 11(c): K(n-1) plus an isolated vertex, n = 5', w: 380, h: 270, r: 16, nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Take n = 5. Start with the complete graph on n - 1 = 4 vertices a, b, c, d.' },
      { show: ids, hl: ids, hn: {}, text: 'K(4) has C(4, 2) = 6 edges, which is C(n-1, 2).' },
      { show: ids, hl: [], hn: { v: 'c1' }, text: 'Add one extra vertex v with no edges. The graph has 5 vertices and 6 edges, and it is disconnected: v is a component on its own. So the bound C(n-1, 2) is the best possible.' }
    ] };
})();

/* ================= PP 12: a triangle in G or in its complement (6 vertices) ================= */
(function () {
  var pos = { v: [90, 130], x: [200, 40], y: [200, 130], z: [200, 220], u: [310, 60], w: [310, 200] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var caseA = [{ id: 'vx', a: 'v', b: 'x' }, { id: 'vy', a: 'v', b: 'y' }, { id: 'vz', a: 'v', b: 'z' }, { id: 'xy', a: 'x', b: 'y' }];
  var idsA = caseA.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp12a'] = { kind: 'graph', label: 'PP 12(a), case 1: two of x, y, z are joined in G', w: 380, h: 270, r: 16, nodes: nodes, edges: caseA,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Six vertices. Pick v. Its five other vertices are split into neighbours of v in G and neighbours of v in the complement. One group has at least 3 vertices: here x, y and z are neighbours of v in G.' },
      { show: ['vx', 'vy', 'vz'], hl: ['vx', 'vy', 'vz'], hn: { v: 'c1' }, text: 'v is joined in G to x, y and z.' },
      { show: idsA, hl: ['xy'], hn: { v: 'c1', x: 'c2', y: 'c2' }, text: 'Case 1: two of x, y, z are joined in G, here x and y. Then v, x, y is a triangle in G.' }
    ] };
  var caseB = [{ id: 'cxy', a: 'x', b: 'y' }, { id: 'cyz', a: 'y', b: 'z' }, { id: 'cxz', a: 'x', b: 'z' }];
  var gB = [{ id: 'vx', a: 'v', b: 'x' }, { id: 'vy', a: 'v', b: 'y' }, { id: 'vz', a: 'v', b: 'z' }];
  var idsB = caseB.map(function (e) { return e.id; }), gIdsB = gB.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp12a2'] = { kind: 'graph', label: 'PP 12(a), case 2: x, y, z pairwise not joined in G', w: 380, h: 270, r: 16,
    nodes: nodes, edges: gB.concat(caseB),
    steps: [
      { show: gIdsB, hl: gIdsB, hn: { v: 'c1' }, text: 'v is joined in G to x, y and z. Case 2: no two of x, y, z are joined in G.' },
      { show: gIdsB.concat(idsB), hl: idsB, hn: { x: 'c2', y: 'c2', z: 'c2' }, text: 'Then all three pairs xy, yz and xz are not joined in G, so they are joined in the complement. x, y and z form a triangle in the complement.' }
    ] };
})();

/* ================= PP 12(b): C(5) and its complement have no triangle ================= */
(function () {
  var P = { '1': [150, 30], '2': [260, 110], '3': [220, 220], '4': [80, 220], '5': [40, 110] };
  var Q = { '1': [390, 30], '2': [500, 110], '3': [460, 220], '4': [320, 220], '5': [280, 110] };
  var nodes = [];
  Object.keys(P).forEach(function (k) { nodes.push({ id: 'p' + k, x: P[k][0], y: P[k][1], label: k }); });
  Object.keys(Q).forEach(function (k) { nodes.push({ id: 'q' + k, x: Q[k][0], y: Q[k][1], label: k }); });
  var G = [['1','2'],['2','3'],['3','4'],['4','5'],['5','1']];
  var C = [['1','3'],['3','5'],['5','2'],['2','4'],['4','1']];
  var gE = G.map(function (p) { return { id: 'G' + p[0] + p[1], a: 'p' + p[0], b: 'p' + p[1] }; });
  var cE = C.map(function (p) { return { id: 'C' + p[0] + p[1], a: 'q' + p[0], b: 'q' + p[1] }; });
  var gI = gE.map(function (e) { return e.id; }), cI = cE.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp12b'] = { kind: 'graph', label: 'PP 12(b): C(5) and its complement', w: 560, h: 260, r: 15, nodes: nodes, edges: gE.concat(cE),
    steps: [
      { show: gI, hl: gI, hn: {}, text: 'Left: the 5-cycle C(5). Going round the cycle, every triangle would need three vertices pairwise joined. No three vertices of C(5) are pairwise joined, so C(5) has no triangle.' },
      { show: gI.concat(cI), hl: cI, hn: {}, text: 'Right: the complement of C(5) is also a 5-cycle (1, 3, 5, 2, 4). It also has no triangle. So neither G nor its complement has a triangle: 5 vertices are not enough.' }
    ] };
})();

/* ================= PP 13(a): a longest path, its end's neighbours, and the cycle they close ================= */
(function () {
  var pos = { x0: [40, 130], x1: [110, 50], x2: [200, 50], x3: [270, 130], x4: [200, 210], x5: [110, 210] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var P = [['x0','x1'],['x1','x2'],['x2','x3'],['x3','x4'],['x4','x5']];
  var N = [['x0','x3'],['x0','x5']];
  var pe = P.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var ne = N.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var pI = pe.map(function (e) { return e.id; }), nI = ne.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp13a'] = { kind: 'graph', label: 'PP 13(a): a longest path and a cycle', w: 320, h: 260, r: 15, nodes: nodes, edges: pe.concat(ne),
    steps: [
      { show: pI, hl: pI, hn: { x0: 'c1', x5: 'c2' }, text: 'Take a longest path P = x0, x1, x2, x3, x4, x5. It has length 5.' },
      { show: pI.concat(nI), hl: nI, hn: { x0: 'c1' }, text: 'Every neighbour of x0 lies on P. Otherwise P could be made longer. Here x0 has neighbours x1, x3 and x5, all on P.' },
      { show: pI.concat(nI), hl: ['x0x5'], hn: { x0: 'c1', x5: 'c2' }, text: 'Let xj be the farthest neighbour of x0 on P, here x5 with j = 5. The vertices x0, x1, ..., x5 joined back to x0 form a cycle of length j + 1 = 6.' }
    ] };
})();

/* ================= PP 13(b): K(delta+1) with delta = 3: a path of length 3 and a cycle of length 4 ================= */
(function () {
  var pos = { '1': [70, 40], '2': [250, 40], '3': [250, 200], '4': [70, 200] };
  var nodes = Object.keys(pos).map(function (k) { return { id: 'k' + k, x: pos[k][0], y: pos[k][1], label: k }; });
  var K = [['1','2'],['1','3'],['1','4'],['2','3'],['2','4'],['3','4']];
  var ke = K.map(function (p) { return { id: 'k' + p[0] + p[1], a: 'k' + p[0], b: 'k' + p[1] }; });
  var path = ['k12', 'k23', 'k34'], cyc = ['k12', 'k23', 'k34', 'k14'];
  var all = ke.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp13b'] = { kind: 'graph', label: 'PP 13(b): K(4), delta = 3', w: 320, h: 250, r: 16, nodes: nodes, edges: ke,
    steps: [
      { show: all, hl: [], hn: {}, text: 'K(4): every vertex has degree delta = 3. There are 4 vertices.' },
      { show: all, hl: path, hn: { k1: 'c1', k4: 'c2' }, text: 'A path through all 4 vertices: 1, 2, 3, 4. Its length is 3 = delta. So the path bound is reached.' },
      { show: all, hl: cyc, hn: {}, text: 'A cycle through all 4 vertices: 1, 2, 3, 4, back to 1. Its length is 4 = delta + 1. So the cycle bound is reached.' }
    ] };
})();

/* ================= PP 13(c): the path result without delta at least 2 ================= */
(function () {
  var nodes = [{ id: 'a', x: 50, y: 120, label: 'a' }, { id: 'b', x: 160, y: 60, label: 'b' }, { id: 'c', x: 270, y: 120, label: 'c' }];
  var E = [{ id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }];
  var all = ['ab', 'bc'];
  window.VIZ_CONFIGS['pp13c'] = { kind: 'graph', label: 'PP 13(c): a path on 3 vertices', w: 320, h: 200, r: 16, nodes: nodes, edges: E,
    steps: [
      { show: all, hl: all, hn: {}, text: 'A path on 3 vertices. Its minimum degree is 1 (the two ends). The longest path has length 2, which is at least delta = 1, so the path result still holds.' },
      { show: all, hl: [], hn: {}, text: 'But there is no cycle at all. So the cycle result fails when delta is 1: a cycle of length at least delta + 1 = 2 does not exist.' }
    ] };
})();
