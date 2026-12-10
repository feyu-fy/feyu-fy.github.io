/* Presentation only: copy public SHA256 text after a user click. No tracker calls. */
(function () {
  'use strict';
  document.querySelectorAll('[data-copy-sha256]').forEach(function (button) {
    button.disabled = false;
    button.addEventListener('click', async function () {
      var code = document.getElementById(button.getAttribute('data-copy-sha256'));
      var feedback = button.parentElement.querySelector('.copy-feedback');
      var value = code ? code.textContent.trim() : '';
      if (!/^[a-f0-9]{64}$/.test(value)) {
        if (feedback) feedback.textContent = 'SHA256 tidak tersedia. Hubungi bantuan.';
        return;
      }
      var copied = false;
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(value);
          copied = true;
        }
      } catch (error) { /* A denied clipboard request falls back to normal user copying. */ }
      if (!copied && typeof document.execCommand === 'function') {
        var input = document.createElement('textarea');
        input.value = value;
        input.readOnly = true;
        input.setAttribute('aria-hidden', 'true');
        input.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;';
        document.body.appendChild(input);
        input.select();
        try { copied = document.execCommand('copy') === true; } catch (error) { copied = false; }
        input.remove();
        button.focus({preventScroll: true});
      }
      if (copied) {
        button.textContent = 'Tersalin ✓';
        if (feedback) feedback.textContent = 'SHA256 berhasil disalin.';
        window.setTimeout(function () { button.textContent = 'Salin SHA256'; }, 2500);
      } else {
        code.focus({preventScroll: true});
        var selection = window.getSelection();
        if (selection) {
          var range = document.createRange();
          range.selectNodeContents(code);
          selection.removeAllRanges();
          selection.addRange(range);
        }
        if (feedback) feedback.textContent = 'Tidak dapat menyalin otomatis. Pilih teks SHA256 lalu salin secara manual.';
      }
    });
  });
}());
