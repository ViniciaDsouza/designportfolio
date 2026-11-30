/* dc-lite: a tiny runtime that renders the page template from its component's state and re-renders on setState. */
(function () {
  var core = window.DCCore;
  var tplEl = document.getElementById('dc-template'), scEl = document.getElementById('dc-component'), app = document.getElementById('app');
  if (!tplEl || !scEl || !app) return;
  var TPL = core.prep(JSON.parse(tplEl.textContent));
  function DCLogic() { this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    var p = typeof patch === 'function' ? patch(this.state) : patch;
    this.state = Object.assign({}, this.state, p);
    schedule();
  };
  var Component = new Function('DCLogic', scEl.textContent + ';return Component;')(DCLogic);
  var comp = new Component(); comp.state = comp.state || {};
  var handlers = [], queued = false;
  function schedule() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; render(); }); }
  function render() {
    handlers = [];
    var html = core.expand(TPL, comp.renderVals(), handlers);
    var next = document.createElement('div'); next.innerHTML = html;
    morphChildren(app, next);
  }
  function syncAttrs(a, b) {
    var i, at;
    for (i = a.attributes.length - 1; i >= 0; i--) { at = a.attributes[i]; if (!b.hasAttribute(at.name)) a.removeAttribute(at.name); }
    for (i = 0; i < b.attributes.length; i++) { at = b.attributes[i]; if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value); }
  }
  function same(a, b) { return a.nodeType === b.nodeType && (a.nodeType !== 1 || a.tagName === b.tagName); }
  function morphChildren(from, to) {
    var fk = Array.prototype.slice.call(from.childNodes), tk = Array.prototype.slice.call(to.childNodes);
    for (var i = 0; i < tk.length; i++) {
      var f = fk[i], t = tk[i];
      if (!f) { from.appendChild(t); continue; }
      if (!same(f, t)) { from.replaceChild(t, f); continue; }
      if (f.nodeType === 3 || f.nodeType === 8) { if (f.nodeValue !== t.nodeValue) f.nodeValue = t.nodeValue; continue; }
      syncAttrs(f, t);
      if (f.tagName === 'TEXTAREA' || f.tagName === 'INPUT' || f.tagName === 'SVG' && false) continue;
      morphChildren(f, t);
    }
    for (var j = fk.length - 1; j >= tk.length; j--) from.removeChild(fk[j]);
  }
  ['click', 'input', 'change', 'keydown'].forEach(function (ev) {
    app.addEventListener(ev, function (e) {
      var el = e.target.closest && e.target.closest('[data-dc-' + ev + ']');
      if (!el || !app.contains(el)) return;
      var id = el.getAttribute('data-dc-' + ev), fn = handlers[+id.slice(1)];
      if (fn) fn.call(comp, e);
    });
  });
  render();
  if (comp.componentDidMount) comp.componentDidMount();
})();
