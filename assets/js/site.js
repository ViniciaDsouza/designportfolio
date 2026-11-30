/* Small extras for the static site. */
(function () {
  // Contact note: "Send it" opens the visitor's email app with the note filled in.
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('form.note button.btn-dark');
    if (!btn) return;
    var f = btn.closest('form');
    var name = (f.querySelector('#b-name') || {}).value || '';
    var mail = (f.querySelector('#b-mail') || {}).value || '';
    var msg = (f.querySelector('#b-msg') || {}).value || '';
    var chip = f.querySelector('.chip[aria-pressed="true"]');
    var topic = chip ? chip.textContent.trim() : 'Hello';
    var body = 'Hi Vini,\n\nMy name is ' + name + ' and you can reach me at ' + mail + '.\nI\'m getting in touch about ' + topic + '.\n\n' + msg + '\n';
    window.location.href = 'mailto:work.viniciadsouza@gmail.com?subject=' + encodeURIComponent('Portfolio: ' + topic) + '&body=' + encodeURIComponent(body);
  });
})();
