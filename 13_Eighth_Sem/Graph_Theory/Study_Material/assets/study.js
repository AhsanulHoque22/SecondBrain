/* Shared behaviour for every study-material page.
   - Registry: where every named item lives (section page + anchor).
   - data-goto="key" links resolve to the right page and anchor, from any page.
   - Each figure with data-goto gets a "Go to" link under it.
   - Every page gets a Previous / Next section footer.
   Add new sections or items to REGISTRY; every page picks them up. */
(function () {
  'use strict';

  var SECTIONS = [
    { n: 1, title: 'Modelling with graphs', file: 'S01_Modelling_with_graphs.html' },
    { n: 2, title: 'Degrees, paths and distance', file: 'S02_Degrees_paths_distance.html' },
    { n: 3, title: 'Bipartite graphs', file: null },
    { n: 4, title: 'Graphs and matrices', file: null },
    { n: 5, title: 'Directed graphs and tournaments', file: null },
    { n: 6, title: 'Scheduling: paths in directed networks', file: null },
    { n: 7, title: 'Trees', file: null },
    { n: 8, title: 'Rooted trees and decision trees', file: null },
    { n: 9, title: 'Eulerian and Hamiltonian graphs', file: null },
    { n: 10, title: 'Planar graphs', file: null },
    { n: 11, title: 'Colouring', file: null },
    { n: 12, title: 'Connectivity, matchings and flows', file: null },
    { n: 13, title: 'Spectral graph theory', file: null },
    { n: 14, title: 'Random graphs and networks', file: null }
  ];

  /* key -> label and the section number that holds it */
  var REGISTRY = {
    c11: { s: 1, label: 'Concept 1.1: what a graph is' },
    c12: { s: 1, label: 'Concept 1.2: the state graph' },
    c13: { s: 1, label: 'Concept 1.3: directed graphs' },
    c14: { s: 1, label: 'Concept 1.4: breadth-first search' },
    c15: { s: 1, label: 'Concept 1.5: puzzles with graph pictures' },
    'ch0notes': { s: 1, file: 'Chapter0_Exercises.html', label: 'Chapter 0: short notes' },
    'ch0-01': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.1' }, 'ch0-02': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.2' },
    'ch0-03': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.3' }, 'ch0-04': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.4' },
    'ch0-05': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.5' }, 'ch0-06': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.6' },
    'ch0-07': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.7' },
    'th-iso': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: isomorphism' }, 'th-comp': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: components' },
    'th-sub': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: subgraphs, deleting and contracting' }, 'th-del': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: deleting' }, 'th-con': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: contracting' },
    'th-mat': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: adjacency and incidence matrices' }, 'th-bip': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: bipartite graphs' },
    'th-basic': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: basic terms' }, 'th-count': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: counting graphs' }, 'th-deg': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: degree sequences' },
    'th-named': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: named families' },
    'c2walk': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: walks, trails, paths and cycles' },
    'c2conn': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: connectivity and edges' },
    'c2bip': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: bipartite graphs' },
    'c2euler': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: Eulerian graphs' },
    'c2ham': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: Hamiltonian graphs' },
    ex147: { s: 1, label: 'Exercise 1.47' }, ex148: { s: 1, label: 'Exercise 1.48' },
    ex149: { s: 1, label: 'Exercise 1.49' }, ex150: { s: 1, label: 'Exercise 1.50' },
    pp1: { s: 1, label: 'PP 1: wolf, goat and cabbage' }, pp2: { s: 1, label: 'PP 2: jealous husbands' },
    pp3: { s: 1, label: 'PP 3: three jealous wives' }, pp4: { s: 1, label: 'PP 4: water jugs' },
    c21: { s: 2, label: 'Concept 2.1: degree and the handshaking lemma' },
    c22: { s: 2, label: 'Concept 2.2: density, complete graphs, complements' },
    c23: { s: 2, label: 'Concept 2.3: walks, paths, distance, diameter' },
    c24: { s: 2, label: 'Concept 2.4: proof tools' },
    q4: { s: 2, label: 'Exercise 2.1 (van Steen Q4)' }, q5: { s: 2, label: 'Exercise 2.2 (van Steen Q5)' },
    q6: { s: 2, label: 'Exercise 2.3 (van Steen Q6)' }, q21: { s: 2, label: 'Exercise 2.4 (van Steen Q21)' },
    q22: { s: 2, label: 'Exercise 2.5 (van Steen Q22)' },
    pp5: { s: 2, label: 'PP 5: density' }, pp6: { s: 2, label: 'PP 6: twelve edges, six vertices of degree 3' },
    pp7: { s: 2, label: 'PP 7: degrees 5 or 6' }, pp8: { s: 2, label: 'PP 8: same degree' },
    pp9: { s: 2, label: 'PP 9: n vertices, n edges' }, pp10: { s: 2, label: 'PP 10: paths of length 2' },
    pp11: { s: 2, label: 'PP 11: many edges force connectivity' }, pp12: { s: 2, label: 'PP 12: a triangle or its complement' },
    pp13: { s: 2, label: 'PP 13: long paths and cycles' }, pp14: { s: 2, label: 'PP 14: longest paths share a vertex' },
    pp15: { s: 2, label: 'PP 15: diameter at most 2' }, pp16: { s: 2, label: 'PP 16: diameter of the complement' }
  };

  var body = document.body;
  var here = parseInt(body.getAttribute('data-section'), 10);

  var currentFile = location.pathname.split('/').pop();

  function pageFor(key) {
    var item = REGISTRY[key];
    if (!item) return null;
    var file = item.file || (SECTIONS[item.s - 1] && SECTIONS[item.s - 1].file);
    if (!file) return null;
    return { file: file, s: item.s, label: item.label };
  }

  function hrefFor(key) {
    var p = pageFor(key);
    if (!p) return null;
    return (p.file === currentFile ? '' : p.file) + '#' + key;
  }

  /* 1. resolve every data-goto link on the page */
  document.querySelectorAll('[data-goto]').forEach(function (el) {
    if (el.tagName === 'A') return;
  });
  document.querySelectorAll('a[data-goto]').forEach(function (a) {
    var key = a.getAttribute('data-goto');
    var href = hrefFor(key);
    if (href) a.setAttribute('href', href);
    else { a.setAttribute('aria-disabled', 'true'); a.removeAttribute('href'); a.textContent = a.textContent + ' (not written yet)'; }
    if (!a.textContent.trim() || a.textContent.trim() === '') a.textContent = (REGISTRY[key] || {}).label || key;
  });

  /* 2. a "Go to" row under each figure that belongs to an item */
  document.querySelectorAll('.viz[data-goto]').forEach(function (viz) {
    var key = viz.getAttribute('data-goto');
    var p = pageFor(key);
    if (!p) return;
    if (p.file === currentFile) return; // a figure already sits in its own item: no self-link
    var row = document.createElement('p');
    row.className = 'viz-goto';
    var a = document.createElement('a');
    a.className = 'goto';
    a.href = hrefFor(key);
    a.textContent = 'Go to: ' + p.label;
    row.appendChild(a);
    viz.parentNode.insertBefore(row, viz.nextSibling);
  });

  /* 3. Previous / Next section footer on every page */
  var footer = document.getElementById('section-nav');
  if (footer) {
    var prev = SECTIONS[here - 2], next = SECTIONS[here];
    footer.innerHTML = '';
    function link(sec, dir) {
      var el = document.createElement(sec && sec.file ? 'a' : 'span');
      el.className = 'nav-link' + (sec && sec.file ? '' : ' disabled');
      var label = sec ? ('Section ' + sec.n + ': ' + sec.title) : 'none';
      if (sec && sec.file) el.setAttribute('href', sec.file);
      el.textContent = (dir === 'prev' ? '← ' : '') + label + (dir === 'next' ? ' →' : '');
      if (sec && !sec.file) el.textContent += ' (not written yet)';
      return el;
    }
    if (prev) footer.appendChild(link(prev, 'prev'));
    else footer.appendChild(document.createElement('span'));
    var backPlan = document.createElement('a');
    backPlan.className = 'nav-link';
    backPlan.href = '../Graph_Theory_Study_Plan.html';
    backPlan.textContent = 'Back to the study plan';
    footer.appendChild(backPlan);
    if (next) footer.appendChild(link(next, 'next'));
  }
  /* 4. Top bar drop-downs: hovering a top bar button lists the items in that part (rule N22) */
  function labelOf(article) {
    var h = article.querySelector('h3');
    return h ? h.textContent.trim() : article.id;
  }
  document.querySelectorAll('nav.index a[href^="#"]').forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    var part = document.getElementById(id);
    if (!part) return;
    var items = [];
    part.querySelectorAll('article[id]').forEach(function (art) {
      if (!art.closest('.doubts') || part.id === 'doubts') items.push(art);
    });
    if (!items.length) return;
    var group = document.createElement('span');
    group.className = 'nav-group';
    link.parentNode.insertBefore(group, link);
    group.appendChild(link);
    var menu = document.createElement('ul');
    menu.className = 'nav-menu';
    menu.setAttribute('aria-label', link.textContent.trim() + ' items');
    items.forEach(function (art) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + art.id;
      a.textContent = labelOf(art);
      li.appendChild(a);
      menu.appendChild(li);
    });
    group.appendChild(menu);
  });
})();
