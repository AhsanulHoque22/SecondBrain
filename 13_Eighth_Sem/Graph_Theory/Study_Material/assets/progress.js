/* Study page progress (rule N21).
   Every concept and every exercise or problem gets a Done box and a tick.
   The progress bar counts the ticked items. State is saved per section page. */
(function () {
  'use strict';
  var section = document.body.getAttribute('data-section') || 'x';
  var KEY = 'gt-study-progress-' + section;
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { state = {}; }
  var REVIEW_KEY = 'gt-study-review-' + section;
  var review = {};
  try { review = JSON.parse(localStorage.getItem(REVIEW_KEY) || '{}'); } catch (e) { review = {}; }

  var items = [];
  document.querySelectorAll('article.concept, article.item').forEach(function (art) {
    if (!art.id || art.closest('.doubts')) return;
    items.push(art);
  });
  if (!items.length) return;

  function label(art) {
    var h = art.querySelector('h3');
    return h ? h.textContent.trim() : art.id;
  }

  /* 1. Done box at the top of each item */
  items.forEach(function (art) {
    var box = document.createElement('label');
    box.className = 'done-toggle';
    var input = document.createElement('input');
    input.type = 'checkbox';
    input.setAttribute('data-item', art.id);
    input.checked = !!state[art.id];
    box.appendChild(input);
    box.appendChild(document.createTextNode('Done'));
    var h = art.querySelector('h3');
    if (h && h.parentNode) {
      var head = h.closest('.item-head') || h;
      head.parentNode.insertBefore(box, head.nextSibling);
    } else {
      art.insertBefore(box, art.firstChild);
    }
    art.classList.toggle('is-done', input.checked);

    /* Review later: a second marker, saved separately (it does not change the progress count) */
    var rbox = document.createElement('label');
    rbox.className = 'done-toggle review-toggle';
    var rinput = document.createElement('input');
    rinput.type = 'checkbox';
    rinput.setAttribute('data-review', art.id);
    rinput.checked = !!review[art.id];
    rbox.appendChild(rinput);
    rbox.appendChild(document.createTextNode('Review later'));
    var row = document.createElement('div');
    row.className = 'toggle-row';
    box.parentNode.insertBefore(row, box);
    row.appendChild(box);
    row.appendChild(rbox);
    art.classList.toggle('is-review', rinput.checked);
  });

  /* 1b. Percentage at the right end of the top index bar */
  var index = document.querySelector('nav.index');
  var pct = null;
  if (index) {
    pct = document.createElement('button');
    pct.type = 'button';
    pct.className = 'index-progress';
    pct.setAttribute('title', 'Go to the latest completed item');
    pct.innerHTML = '<span id="index-pct">0</span>% done';
    index.appendChild(pct);
  }

  /* 2. Progress block after the index bar */
  var anchor = document.querySelector('nav.index') || document.querySelector('section.notation');
  var block = document.createElement('section');
  block.className = 'progress-block';
  block.setAttribute('aria-labelledby', 'study-progress-h');
  block.innerHTML =
    '<h2 id="study-progress-h">Your progress on this page</h2>' +
    '<div class="progress-track" role="progressbar" aria-label="Items done on this page" aria-valuemin="0" aria-valuemax="' + items.length + '" aria-valuenow="0"><div class="progress-fill" id="study-fill"></div></div>' +
    '<p class="progress-text"><span id="study-count">0</span> of ' + items.length + ' items done. <span id="review-count">0</span> marked for review.</p>' +
    '<ol class="tick-list" id="study-ticks"></ol>';
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(block, anchor.nextSibling);

  var list = document.getElementById('study-ticks');
  items.forEach(function (art) {
    var li = document.createElement('li');
    li.setAttribute('data-item', art.id);
    var tick = document.createElement('span');
    tick.className = 'tick';
    tick.setAttribute('aria-hidden', 'true');
    var text = document.createElement('a');
    text.href = '#' + art.id;
    text.textContent = label(art);
    li.appendChild(tick);
    li.appendChild(text);
    list.appendChild(li);
  });

  function update() {
    var count = 0;
    items.forEach(function (art) {
      var input = art.querySelector('input[data-item]');
      var done = input.checked;
      if (done) count++;
      state[art.id] = done;
      art.classList.toggle('is-done', done);
      var li = list.querySelector('li[data-item="' + art.id + '"]');
      if (li) li.classList.toggle('is-complete', done);
    });
    document.getElementById('study-fill').style.width = (count / items.length * 100) + '%';
    var percent = Math.round(count / items.length * 100);
    var ip = document.getElementById('index-pct');
    if (ip) ip.textContent = percent;
    document.getElementById('study-count').textContent = count;
    var reviews = 0;
    items.forEach(function (art) {
      var rin = art.querySelector('input[data-review]');
      var on = !!(rin && rin.checked);
      if (on) reviews++;
      review[art.id] = on;
      art.classList.toggle('is-review', on);
    });
    var rc = document.getElementById('review-count');
    if (rc) rc.textContent = reviews;
    try { localStorage.setItem(REVIEW_KEY, JSON.stringify(review)); } catch (e) { /* storage unavailable */ }
    block.querySelector('.progress-track').setAttribute('aria-valuenow', count);
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
    try { localStorage.setItem('gt-study-summary-' + section, JSON.stringify({ done: count, total: items.length })); } catch (e) { /* storage unavailable */ }
  }

  document.querySelectorAll('input[data-item], input[data-review]').forEach(function (input) {
    input.addEventListener('change', update);
  });

  /* 3. Clicking the progress bar or its text jumps to the latest completed item (rule N24) */
  function jumpToLatest() {
    var last = null;
    items.forEach(function (art) {
      var input = art.querySelector('input[data-item]');
      if (input && input.checked) last = art;
    });
    var target = last || items[0];
    if (target) {
      target.scrollIntoView({ block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#' + target.id);
    }
  }
  var topPct = document.querySelector('.index-progress');
  if (topPct) topPct.addEventListener('click', jumpToLatest);
  var track = block.querySelector('.progress-track');
  var text = block.querySelector('.progress-text');
  [track, text].forEach(function (el) {
    el.style.cursor = 'pointer';
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('title', 'Go to the latest completed item');
    el.addEventListener('click', jumpToLatest);
    el.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); jumpToLatest(); }
    });
  });
  update();
})();
