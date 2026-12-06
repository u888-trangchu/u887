/* DEMO WIRING â€” man "home" â€” tach boi split.js. */
(function () {
  var REG_ACT = '../register/index.html', LOG_ACT = '../login/index.html';
  // allowlist nhan (sau chuan hoa) â€” tranh nham voi "Ten dang nhap"/"Thoa thuan..."
  var REGISTER_LABELS = ['Ä‘Äƒng kÃ½', 'Ä‘Äƒng kÃ½ ngay', 'dang ky', 'dang ky ngay', 'register', 'sign up'];
  var LOGIN_LABELS    = ['Ä‘Äƒng nháº­p', 'Ä‘Äƒng nháº­p ngay', 'dang nhap', 'dang nhap ngay', 'login', 'sign in'];
  function toast(msg) {
    var t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);' +
      'background:#222;color:#fff;padding:10px 16px;border-radius:8px;font:14px sans-serif;' +
      'z-index:2147483647;box-shadow:0 4px 12px rgba(0,0,0,.3);opacity:0;transition:.2s';
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.style.opacity = '1'; });
    setTimeout(function () { t.style.opacity = '0'; setTimeout(function () { t.remove(); }, 300); }, 1600);
  }

  // Form submit -> demo, KHONG goi API that
  document.addEventListener('submit', function (e) {
    e.preventDefault();
    toast('Demo: da bam Submit (chua noi API that)');
  }, true);

  // Bo dau ngoac/nhay o dau-cuoi: "[Ä‘Äƒng nháº­p]" -> "Ä‘Äƒng nháº­p"
  function norm(s) {
    return s.replace(/^[\s\[\]()"'â€œâ€Â«Â»]+/, '').replace(/[\s\[\]()"'â€œâ€Â«Â»]+$/, '');
  }

  function run(act, raw, e) {
    e.preventDefault();
    if (act === 'SUBMIT') toast('Demo: ' + raw + ' (chua noi API that)');
    else location.href = act;
  }

  // Bat click theo TEXT (di nguoc cay DOM toi 4 cap) â€” khong phu thuoc tag/class.
  document.addEventListener('click', function (e) {
    var el = e.target;
    for (var d = 0; el && d < 4; d++, el = el.parentElement) {
      var raw = (el.textContent || '').trim();
      if (!raw) continue;
      var low = norm(raw.toLowerCase());
      if (!low || low.length > 14) continue;      // bo qua text dai (vd "Thoa thuan dang ky")
      if (low === 'trang chá»§' || low === 'trang chu' || low === 'home') {
        e.preventDefault(); location.href = '../home/index.html'; return;
      }
      if (REGISTER_LABELS.indexOf(low) >= 0) { run(REG_ACT, raw, e); return; }
      if (LOGIN_LABELS.indexOf(low) >= 0)    { run(LOG_ACT, raw, e); return; }
      // khong phai nhan auth -> di tiep len phan tu cha
    }
  }, true);
})();
