/* No beacon, page-view tracker, storage, cookie or fingerprint. */
(function () {
  'use strict';
  var c = window.KFY_DOWNLOADS;
  if (!c || c.enabled !== true || c.collector_url !== 'https://script.google.com/macros/s/AKfycbxd6WQDKQ23Bohzy9jRPi3Yspw9QOgylnsPg-RJ3EKmVkmdWOnN6eYEmasgXpI-_wnjKg/exec') return;
  var sources = ['website','direct','tiktok','instagram','facebook','youtube','other'];
  var supplied = new URLSearchParams(window.location.search).get('from') || 'website';
  var source = sources.indexOf(supplied) >= 0 ? supplied : 'other';
  var active = 0;
  c.releases.forEach(function (r) {
    if (['android-mixer-1.0.5','ios-vocal-1.1-build2'].indexOf(r.id) < 0 || r.public_approved !== true || r.anonymous_access_verified !== true || !/^[a-z0-9][a-z0-9.-]{2,79}$/.test(r.id)) return;
    var slot = document.querySelector('[data-download-slot="' + r.id + '"]');
    if (!slot) return;
    var a = document.createElement('a'); a.className = 'button'; a.textContent = r.platform === 'Android' ? 'Download APK Android' : 'Download IPA iPhone';
    a.href = c.collector_url + '?release_id=' + encodeURIComponent(r.id) + '&source=' + encodeURIComponent(source);
    a.rel = 'noreferrer'; slot.replaceChildren(a); active++;
    var note = slot.nextElementSibling;
    if (note && note.classList.contains('fine')) note.textContent = 'Paket Limited Testing. Periksa checksum dan ikuti panduan instalasi atau signing sebelum memasang.';
  });
  if (active) {
    var status = document.getElementById('distribution-status');
    if (status) status.textContent = 'Paket yang disetujui tersedia melalui Google Drive. Baca status uji dan signing sebelum melanjutkan. Klik dicatat setelah Anda mengonfirmasi Mulai unduhan.';
  }
}());
