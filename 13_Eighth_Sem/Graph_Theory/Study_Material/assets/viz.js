/* Study-material visualiser: step-through graphs, crossing boards, jugs.
   Every figure is a .viz element with data-viz="<config id>".
   Configs live in window.VIZ_CONFIGS below. Pure JS, no libraries. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(e);
    return e;
  }
  function node(tag, attrs, parent, text) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]);
    });
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }

  /* ---------- graph kind ---------- */
  function drawEdge(g, e, N, cfg) {
    var A = N[e.a], B = N[e.b], d;
    var r = cfg.r || 20;
    if (e.loop) {
      d = 'M' + (A.x - 8) + ',' + (A.y - 18) + ' C' + (A.x - 34) + ',' + (A.y - 74) + ' ' +
          (A.x + 34) + ',' + (A.y - 74) + ' ' + (A.x + 8) + ',' + (A.y - 18);
    } else if (e.off) {
      var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
      var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy);
      var px = -dy / L, py = dx / L;
      var cx = mx + px * e.off * 2, cy = my + py * e.off * 2;
      var sx = A.x, sy = A.y, tx = B.x, ty = B.y;
      if (e.dir) {
        var ux = cx - A.x, uy = cy - A.y, UL = Math.hypot(ux, uy);
        sx += ux / UL * (r + 2); sy += uy / UL * (r + 2);
        var vx = B.x - cx, vy = B.y - cy, VL = Math.hypot(vx, vy);
        tx -= vx / VL * (r + 4); ty -= vy / VL * (r + 4);
      }
      d = 'M' + sx + ',' + sy + ' Q' + cx + ',' + cy + ' ' + tx + ',' + ty;
    } else {
      var x1 = A.x, y1 = A.y, x2 = B.x, y2 = B.y;
      var ex = x2 - x1, ey = y2 - y1, EL = Math.hypot(ex, ey);
      if (e.dir) {
        x1 += ex / EL * (r + 2); y1 += ey / EL * (r + 2);
        x2 -= ex / EL * (r + 4); y2 -= ey / EL * (r + 4);
      }
      d = 'M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2;
    }
    var p = el('path', { d: d, fill: 'none' }, g);
    if (e.dir) p.setAttribute('marker-end', 'url(#arw)');
    return p;
  }

  function drawNode(g, n) {
    var grp = el('g', {}, g);
    var c = el('circle', { cx: n.x, cy: n.y, r: 20, class: 'node' }, grp);
    var t = el('text', { x: n.x, y: n.y, class: 'lbl', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, grp);
    t.textContent = n.label;
    var s = el('text', { x: n.x, y: n.y + (n.subDy || 40), class: 'sub', 'text-anchor': 'middle' }, grp);
    s.textContent = n.sub || '';
    return { circle: c, text: t, sub: s };
  }

  function mountGraph(stage, cfg) {
    var svg = el('svg', { viewBox: '0 0 ' + cfg.w + ' ' + cfg.h, class: 'viz-svg', role: 'img', 'aria-label': cfg.label || 'graph' }, stage);
    var defs = el('defs', {}, svg);
    var mk = el('marker', { id: 'arw', viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto' }, defs);
    el('path', { d: 'M0,0 L10,5 L0,10 z', class: 'arrowhead' }, mk);
    var gE = el('g', {}, svg), gD = el('g', {}, svg), gN = el('g', {}, svg);
    var N = {};
    cfg.nodes.forEach(function (n) { N[n.id] = n; });
    var E = cfg.edges.map(function (e) { return drawEdge(gE, e, N, cfg); });
    var gLab = el('g', {}, svg);
    var EL = cfg.edges.map(function (e) {
      if (!e.label) return null;
      var A = N[e.a], B = N[e.b];
      var x = (A.x + B.x) / 2, y = (A.y + B.y) / 2 - 8;
      if (e.loop) { x = A.x; y = A.y - 80; }
      if (e.off) { var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy); x += (-dy / L) * e.off * 1.5; y += (dx / L) * e.off * 1.5; }
      var t = el('text', { x: x, y: y, class: 'edge-label', 'text-anchor': 'middle' }, gLab);
      t.textContent = e.label;
      return t;
    });
    var NE = {};
    cfg.nodes.forEach(function (n) { NE[n.id] = drawNode(gN, n); });

    return function render(step) {
      cfg.edges.forEach(function (e, k) {
        var shown = step.show.indexOf(e.id) >= 0;
        var hl = step.hl.indexOf(e.id) >= 0;
        var cand = (step.cand || []).indexOf(e.id) >= 0;
        var dotted = (e.dash || (step.dotted || []).indexOf(e.id) >= 0);
        var cls = 'edge' + (dotted ? ' dashed' : '') + (e.group ? ' ' + e.group : '') +
                  (hl ? ' hl' : '') + (cand ? ' cand' : '') + (shown || cand ? '' : ' hidden');
        E[k].setAttribute('class', cls);
        if (EL[k]) EL[k].setAttribute('class', 'edge-label' + (shown || cand ? '' : ' hidden'));
      });
      cfg.nodes.forEach(function (n) {
        var st = (step.hn && step.hn[n.id]) || '';
        var g = NE[n.id];
        g.circle.setAttribute('class', 'node ' + st);
        g.text.setAttribute('class', 'lbl' + (/start|goal|cur|c1|c2|col/.test(st) ? ' onaccent' : ''));
        g.text.textContent = (step.label && step.label[n.id] != null) ? step.label[n.id] : n.label;
        g.sub.textContent = (step.tag && step.tag[n.id] != null) ? step.tag[n.id] : (n.sub || '');
      });
      while (gD.firstChild) gD.removeChild(gD.firstChild);
      if (step.deg) {
        cfg.nodes.forEach(function (n) {
          var count = 0;
          cfg.edges.forEach(function (e) {
            if (step.deg.indexOf(e.id) < 0) return;
            if (e.loop) { if (e.a === n.id) count += 2; }
            else if (e.a === n.id || e.b === n.id) count += 1;
          });
          if (count === 0 && !(step.showZero)) return;
          var dx = Math.min(n.x + 26, cfg.w - 78);
          el('text', { x: dx, y: Math.max(14, n.y - 22), class: 'degtag' }, gD).textContent = 'degree ' + count;
        });
      }
    };
  }

  /* ---------- boat kind: two shores and a boat ---------- */
  function mountBoat(stage, cfg) {
    var board = node('div', { class: 'boatboard' }, stage);
    var left = node('div', { class: 'bank' }, board);
    node('h4', {}, left, 'First shore');
    var lChips = node('div', { class: 'chips' }, left);
    var river = node('div', { class: 'river' }, board);
    var craft = node('div', { class: 'craft' }, river);
    var craftLabel = node('span', { class: 'craft-label' }, craft, 'boat');
    var cargo = node('div', { class: 'cargo' }, craft);
    var right = node('div', { class: 'bank' }, board);
    node('h4', {}, right, 'Second shore');
    var rChips = node('div', { class: 'chips' }, right);

    function chip(parent, name) {
      var c = node('span', { class: 'chip ' + (name.length > 1 && name[0] === 'H' ? 'husband' : (name.length > 1 && name[0] === 'W' ? 'wife' : 'item')) }, parent, name);
      return c;
    }
    function fill(parent, list) {
      while (parent.firstChild) parent.removeChild(parent.firstChild);
      if (!list.length) node('span', { class: 'empty' }, parent, 'nobody');
      list.forEach(function (p) { chip(parent, p); });
    }
    return function render(i) {
      var s = cfg.states[i], prev = i > 0 ? cfg.states[i - 1] : null;
      fill(lChips, s.L);
      fill(rChips, s.R);
      craft.className = 'craft ' + (s.boat === 'L' ? 'at-left' : 'at-right');
      craftLabel.textContent = 'boat on the ' + (s.boat === 'L' ? 'first' : 'second') + ' shore';
      while (cargo.firstChild) cargo.removeChild(cargo.firstChild);
      if (prev) {
        var moved = prev.L.filter(function (p) { return s.L.indexOf(p) < 0; })
          .concat(s.L.filter(function (p) { return prev.L.indexOf(p) < 0; }));
        if (moved.length) {
          node('span', { class: 'cargo-label' }, cargo, 'carries: ' + moved.join(', '));
        }
      }
    };
  }

  /* ---------- jugs kind ---------- */
  function mountJugs(stage, cfg) {
    var svg = el('svg', { viewBox: '0 0 560 260', class: 'viz-svg', role: 'img', 'aria-label': 'water jugs' }, stage);
    var jugs = cfg.caps.map(function (cap, k) {
      var x = 110 + k * 230, top = 30, h = 180;
      el('rect', { x: x, y: top, width: 100, height: h, class: 'jug-outline', rx: 6 }, svg);
      var water = el('rect', { x: x, y: top + h, width: 100, height: 0, class: 'water' }, svg);
      el('text', { x: x + 50, y: top + h + 26, class: 'lbl', 'text-anchor': 'middle' }, svg).textContent = cap + '-gallon jug';
      var val = el('text', { x: x + 50, y: top + h + 48, class: 'sub', 'text-anchor': 'middle' }, svg);
      return { cap: cap, water: water, val: val, x: x, top: top, h: h };
    });
    return function render(i) {
      var s = cfg.states[i];
      jugs.forEach(function (j, k) {
        var level = s[k];
        var hh = j.h * level / j.cap;
        j.water.setAttribute('y', j.top + j.h - hh);
        j.water.setAttribute('height', hh);
        j.val.textContent = level + ' of ' + j.cap + ' gallons';
      });
    };
  }

  /* ---------- captions: one bullet per sentence, property sentences highlighted ---------- */
  var KEY_WORDS = /(degree|even|odd|tree|planar|connected|cycle|path|walk|eulerian|hamiltonian|complement|neighbour|isolated|end vertex|colour|rule|solved|shortest|distance|triangle|diameter|repeat|every|must|no edge|edge joins)/i;
  function keyed(sentence) {
    var plain = sentence.replace(/<[^>]+>/g, '');
    return KEY_WORDS.test(plain) ? '<span class="cap-key">' + sentence + '</span>' : sentence;
  }
  function renderCaption(box, html) {
    var parts = html.split(/(?<=[.!?])\s+(?=[A-Z<])/).map(function (p) { return p.trim(); }).filter(Boolean);
    if (parts.length <= 1) { box.innerHTML = keyed(html); return; }
    var ul = document.createElement('ul');
    ul.className = 'points cap-list';
    parts.forEach(function (p) {
      var li = document.createElement('li');
      li.innerHTML = keyed(p);
      ul.appendChild(li);
    });
    box.innerHTML = '';
    box.appendChild(ul);
  }


  /* ---------- stack kind: coloured cubes stacked as a 4 by 1 column ---------- */
  var COLOURS = { R: '#9a4a2e', B: '#2f4f6f', G: '#4f6238', Y: '#c9a227' };
  function mountStack(stage, cfg) {
    var wrap = node('div', { class: 'stack-wrap' }, stage);
    var table = node('table', { class: 'stack-table', role: 'table', 'aria-label': cfg.label }, wrap);
    var head = node('tr', {}, table);
    ['Cube', 'Front', 'Back', 'Left', 'Right'].forEach(function (h) { node('th', { scope: 'col' }, head, h); });
    var rowEls = cfg.cubes.map(function (c, k) {
      var tr = node('tr', { class: 'stack-row hidden' }, table);
      node('th', { scope: 'row' }, tr, 'cube ' + (k + 1));
      ['front', 'back', 'left', 'right'].forEach(function (side) {
        var td = node('td', {}, tr);
        var chip = node('span', { class: 'stack-cell' }, td, c[side]);
        chip.style.background = COLOURS[c[side]];
      });
      return tr;
    });
    var check = node('tr', { class: 'stack-check hidden' }, table);
    node('th', { scope: 'row' }, check, 'All four?');
    ['front', 'back', 'left', 'right'].forEach(function (side) {
      var td = node('td', {}, check);
      td.textContent = cfg.sideOk ? 'yes' : '';
    });
    return function render(i) {
      rowEls.forEach(function (tr, k) { tr.classList.toggle('hidden', k >= i); });
      check.classList.toggle('hidden', i < cfg.cubes.length);
    };
  }
  /* ---------- controls and mounting ---------- */
  function mount(root) {
    var id = root.getAttribute('data-viz');
    var cfg = (window.VIZ_CONFIGS || {})[id];
    if (!cfg) return;
    var stage = node('div', { class: 'viz-stage' }, root);
    var cap = node('p', { class: 'viz-caption', 'aria-live': 'polite' }, root);
    var bar = node('div', { class: 'viz-controls' }, root);
    var prev = node('button', { type: 'button', class: 'viz-btn' }, bar, 'Previous step');
    var next = node('button', { type: 'button', class: 'viz-btn primary' }, bar, 'Next step');
    var reset = node('button', { type: 'button', class: 'viz-btn' }, bar, 'Restart');
    var count = node('span', { class: 'viz-count', 'aria-live': 'polite' }, bar);

    var renderer, steps = cfg.steps || cfg.states;
    if (cfg.kind === 'graph') renderer = mountGraph(stage, cfg);
    else if (cfg.kind === 'boat') renderer = mountBoat(stage, cfg);
    else if (cfg.kind === 'jugs') renderer = mountJugs(stage, cfg);
    else if (cfg.kind === 'stack') renderer = mountStack(stage, cfg);

    var i = 0, n = steps.length;
    function go(k) {
      i = Math.max(0, Math.min(n - 1, k));
      prev.disabled = i === 0;
      next.disabled = i === n - 1;
      count.textContent = 'Step ' + (i + 1) + ' of ' + n;
      if (cfg.kind === 'graph') {
        renderer(steps[i]);
        renderCaption(cap, steps[i].text);
      } else if (cfg.kind === 'boat') {
        renderer(i);
        renderCaption(cap, cfg.texts[i]);
      } else {
        renderer(i);
        renderCaption(cap, cfg.texts[i]);
      }
    }
    prev.addEventListener('click', function () { go(i - 1); });
    next.addEventListener('click', function () { go(i + 1); });
    reset.addEventListener('click', function () { go(0); });
    root.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight') go(i + 1);
      if (ev.key === 'ArrowLeft') go(i - 1);
    });
    go(0);
  }

  function init() {
    document.querySelectorAll('.viz[data-viz]').forEach(mount);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
