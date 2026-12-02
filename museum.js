/* Музейн горим: тэмдэглэгдсэн зураг дээр дарахад бүтэн дэлгэцээр нээж, цэг бүрийн тайлбарыг үзүүлнэ. */
(function () {
  var D = window.MUSEUM || {};
  var css = '' +
    '.mzw{position:relative;display:block}' +
    '.mzb{position:absolute;left:10px;bottom:10px;z-index:3;font:700 13px/1 Inter,"Segoe UI",Arial,sans-serif;padding:9px 12px;border-radius:999px;border:2px solid #d4a62a;background:rgba(20,17,15,.85);color:#fff;cursor:pointer;min-height:36px}' +
    '.mzw img{cursor:zoom-in}' +
    '#mz{position:fixed;inset:0;z-index:999;background:rgba(10,8,7,.96);display:none;flex-direction:column;align-items:center;color:#fff;font:16px/1.5 Inter,"Segoe UI",Arial,sans-serif}' +
    '#mz.on{display:flex}' +
    '#mz .top{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-bottom:2px solid #d4a62a}' +
    '#mz .top b{font-size:16px}' +
    '#mz .x{font:700 22px/1 Arial;width:44px;height:44px;border-radius:50%;border:2px solid #fff;background:none;color:#fff;cursor:pointer}' +
    '#mz .stg{flex:1 1 auto;display:flex;align-items:center;justify-content:center;width:100%;padding:10px;min-height:0;overflow:hidden}' +
    '#mz .box{position:relative;display:inline-block;max-width:100%;max-height:100%}' +
    '#mz .box img{display:block;max-width:94vw;max-height:calc(100vh - 330px);max-height:calc(100dvh - 330px);width:auto;height:auto;border-radius:8px}' +
    '#mz .d{position:absolute;width:32px;height:32px;margin:-16px 0 0 -16px;border-radius:50%;border:3px solid #fff;background:#b3192f;color:#fff;font:700 14px/26px Inter,Arial,sans-serif;text-align:center;cursor:pointer;padding:0;box-shadow:0 0 0 4px rgba(212,166,42,.55)}' +
    '#mz .d.act{background:#d4a62a;color:#14110f;transform:scale(1.2)}' +
    '@media(prefers-reduced-motion:no-preference){#mz .d:not(.act){animation:mzp 1.8s ease-in-out infinite}@keyframes mzp{50%{box-shadow:0 0 0 10px rgba(212,166,42,0)}}}' +
    '#mz .inf{flex:none;position:relative;z-index:2;width:100%;max-width:720px;background:#1e1a17;border-top:3px solid #d4a62a;padding:14px 16px 18px;border-radius:16px 16px 0 0;min-height:150px}' +
    '#mz .inf h4{margin:0 0 6px;font:700 19px/1.25 "Cormorant Garamond",Georgia,serif;color:#f0c75e}' +
    '#mz .inf p{margin:0 0 12px;font-size:15px;color:#efe8de}' +
    '#mz .nv{display:flex;gap:8px}' +
    '#mz .nv button{flex:1;min-height:44px;border-radius:10px;border:2px solid #d4a62a;background:none;color:#fff;font:700 15px Inter,Arial,sans-serif;cursor:pointer}' +
    '#mz button:focus-visible,.mzb:focus-visible{outline:3px solid #fff;outline-offset:2px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ov = document.createElement('div'); ov.id = 'mz'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  ov.innerHTML = '<div class="top"><b id="mzt"></b><button class="x" type="button" aria-label="Хаах">✕</button></div>' +
    '<div class="stg"><div class="box"><img id="mzi" alt=""></div></div>' +
    '<div class="inf"><h4 id="mzh"></h4><p id="mzp"></p><div class="nv"><button type="button" id="mzprev">← Өмнөх</button><button type="button" id="mznext">Дараах →</button></div></div>';
  document.body.appendChild(ov);
  var box = ov.querySelector('.box'), im = ov.querySelector('#mzi'), cur = null, idx = 0, opener = null;

  function show(i) {
    idx = (i + cur.p.length) % cur.p.length;
    var pt = cur.p[idx];
    ov.querySelector('#mzh').textContent = (idx + 1) + '. ' + pt[2];
    ov.querySelector('#mzp').textContent = pt[3];
    box.querySelectorAll('.d').forEach(function (d, j) { d.classList.toggle('act', j === idx); });
  }
  function open(key, from) {
    cur = D[key]; opener = from;
    ov.querySelector('#mzt').textContent = '🔍 ' + cur.t;
    im.src = 'img/' + key; im.alt = cur.t;
    box.querySelectorAll('.d').forEach(function (d) { d.remove(); });
    cur.p.forEach(function (pt, j) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'd';
      b.style.left = pt[0] + '%'; b.style.top = pt[1] + '%'; b.textContent = j + 1;
      b.setAttribute('aria-label', (j + 1) + '. ' + pt[2]);
      b.addEventListener('click', function () { show(j); });
      box.appendChild(b);
    });
    ov.classList.add('on'); document.body.style.overflow = 'hidden';
    show(0); ov.querySelector('.x').focus();
  }
  function close() { ov.classList.remove('on'); document.body.style.overflow = ''; if (opener) opener.focus(); }
  ov.querySelector('.x').addEventListener('click', close);
  ov.querySelector('#mzprev').addEventListener('click', function () { show(idx - 1); });
  ov.querySelector('#mznext').addEventListener('click', function () { show(idx + 1); });
  document.addEventListener('keydown', function (e) {
    if (!ov.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });

  Array.prototype.forEach.call(document.images, function (img) {
    var key = (img.getAttribute('src') || '').split('/').pop();
    if (!D[key]) return;
    var w = document.createElement('span'); w.className = 'mzw';
    img.parentNode.insertBefore(w, img); w.appendChild(img);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'mzb';
    b.textContent = '🔍 Дарж судлах (' + D[key].p.length + ')';
    w.appendChild(b);
    b.addEventListener('click', function () { open(key, b); });
    img.addEventListener('click', function () { open(key, b); });
  });
})();
