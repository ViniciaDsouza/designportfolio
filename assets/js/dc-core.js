/* Shared template engine for the portfolio (used by the browser runtime and the Node pre-renderer). */
(function (root) {
  function look(path, scope) {
    var parts = path.trim().split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return ''; v = v[parts[i]]; }
    return v;
  }
  function prep(tpl) {
    // onClick="{{fn}}" -> data-dc-click="{{fn}}"
    return tpl.replace(/\son([A-Z][A-Za-z]*)="\{\{([^}]+)\}\}"/g, function (m, ev, p) { return ' data-dc-' + ev.toLowerCase() + '="{{' + p + '}}"'; });
  }
  function expand(html, scope, reg) {
    var res = '', i = 0;
    while (true) {
      var a = html.indexOf('<sc-for', i), b = html.indexOf('<sc-if', i), n = -1, tag = null;
      if (a >= 0 && (b < 0 || a < b)) { n = a; tag = 'sc-for'; } else if (b >= 0) { n = b; tag = 'sc-if'; }
      if (n < 0) { res += sub(html.slice(i), scope, reg); break; }
      res += sub(html.slice(i, n), scope, reg);
      var gt = html.indexOf('>', n), open = html.slice(n, gt + 1), depth = 1, j = gt + 1, ot = '<' + tag, ct = '</' + tag + '>';
      while (depth > 0) { var no = html.indexOf(ot, j), nc = html.indexOf(ct, j); if (no >= 0 && no < nc) { depth++; j = no + ot.length; } else { depth--; j = nc + ct.length; } }
      var inner = html.slice(gt + 1, j - ct.length);
      if (tag === 'sc-for') {
        var list = look(open.match(/list="\{\{(.*?)\}\}"/)[1], scope) || [], as = open.match(/as="(.*?)"/)[1];
        for (var k = 0; k < list.length; k++) { var s2 = Object.assign({}, scope); s2[as] = list[k]; res += expand(inner, s2, reg); }
      } else if (look(open.match(/value="\{\{(.*?)\}\}"/)[1], scope)) { res += expand(inner, scope, reg); }
      i = j;
    }
    return res;
  }
  function sub(str, scope, reg) {
    return str.replace(/\{\{([^}]*)\}\}/g, function (m, p) {
      var v = look(p, scope);
      if (typeof v === 'function') { if (!reg) return ''; reg.push(v); return 'f' + (reg.length - 1); }
      return v == null ? '' : v;
    });
  }
  root.DCCore = { prep: prep, expand: expand };
})(typeof window !== 'undefined' ? window : global);
