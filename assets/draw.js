/* =========================================================================
   Mathy — a small SVG kit for the algebra figures (Unit 10).
   No libraries. The curve lessons use assets/plot.js; the algebra lessons
   draw matrices, slots, trees and arrows, so they ask this for the pieces.
   Everything here is plain SVG created at run time.
   ========================================================================= */
window.DRAW = (function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs)
      if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function clear(g) {
    if (g) while (g.firstChild) g.removeChild(g.firstChild);
    return g;
  }

  function text(parent, x, y, str, o) {
    o = o || {};
    var t = el(
      "text",
      {
        x: x,
        y: y,
        class: o.cls || (o.ar ? "lbl-ar" : "lbl"),
        "text-anchor": o.anchor || "middle",
      },
      parent,
    );
    if (o.size) t.setAttribute("font-size", o.size);
    if (o.fill) t.setAttribute("fill", o.fill);
    if (o.weight) t.setAttribute("font-weight", o.weight);
    if (o.ar) t.setAttribute("direction", "rtl");
    if (o.ltr) t.setAttribute("direction", "ltr");
    if (o.cls) t.setAttribute("class", o.cls);
    t.textContent = str;
    return t;
  }
  function rect(parent, x, y, w, h, o) {
    o = o || {};
    return el(
      "rect",
      {
        x: x,
        y: y,
        width: w,
        height: h,
        rx: o.rx == null ? 8 : o.rx,
        class: o.cls || "slot",
      },
      parent,
    );
  }
  function line(parent, x1, y1, x2, y2, o) {
    o = o || {};
    return el(
      "line",
      { x1: x1, y1: y1, x2: x2, y2: y2, class: o.cls || "branch" },
      parent,
    );
  }
  function arrow(parent, x1, y1, x2, y2, o) {
    o = o || {};
    return el(
      "line",
      {
        x1: x1,
        y1: y1,
        x2: x2,
        y2: y2,
        class: o.cls || "branch",
        "marker-end": "url(#arw10)",
      },
      parent,
    );
  }
  function circle(parent, cx, cy, r, o) {
    o = o || {};
    return el(
      "circle",
      { cx: cx, cy: cy, r: r, class: o.cls || "node" },
      parent,
    );
  }
  function path(parent, d, o) {
    o = o || {};
    return el("path", { d: d, class: o.cls || "branch" }, parent);
  }

  /* A matrix drawn as rounded cells with the two vertical bars.
     values is an array of rows; every entry is a string.
     Returns the geometry so a lesson can highlight one cell. */
  function matrix(parent, o) {
    var cw = o.cw || 52,
      ch = o.ch || 42,
      gap = o.gap == null ? 4 : o.gap;
    var rows = o.values.length,
      cols = o.values[0].length;
    var x = o.x,
      y = o.y;
    var g = el("g", { class: "mx" }, parent);
    var cells = [];
    for (var r = 0; r < rows; r++) {
      cells[r] = [];
      for (var c = 0; c < cols; c++) {
        var cx = x + c * (cw + gap),
          cy = y + r * (ch + gap);
        var cell = el(
          "rect",
          { x: cx, y: cy, width: cw, height: ch, rx: 6, class: "mx-cell" },
          g,
        );
        var t = el(
          "text",
          {
            x: cx + cw / 2,
            y: cy + ch / 2 + 7,
            class: "mx-t",
            "text-anchor": "middle",
          },
          g,
        );
        t.textContent = o.values[r][c];
        cells[r][c] = {
          rect: cell,
          text: t,
          x: cx,
          y: cy,
          w: cw,
          h: ch,
          cx: cx + cw / 2,
          cy: cy + ch / 2,
        };
      }
    }
    var w = cols * cw + (cols - 1) * gap,
      h = rows * ch + (rows - 1) * gap;
    if (o.brackets !== false) {
      el(
        "path",
        {
          d: "M" + (x - 13) + " " + y + " h-7 V" + (y + h) + " h7",
          class: "mx-b",
        },
        g,
      );
      el(
        "path",
        {
          d: "M" + (x + w + 13) + " " + y + " h7 V" + (y + h) + " h-7",
          class: "mx-b",
        },
        g,
      );
    }
    return {
      g: g,
      w: w,
      h: h,
      cells: cells,
      cell: function (r, c) {
        return cells[r] && cells[r][c];
      },
      hot: function (r, c) {
        var k = cells[r] && cells[r][c];
        if (!k) return;
        k.rect.classList.add("hot");
        k.text.classList.add("hot");
      },
    };
  }

  /* a row of empty slots (n objects taken r at a time) */
  function slots(parent, o) {
    var n = o.n,
      x = o.x,
      y = o.y,
      w = o.w || 56,
      h = o.h || 62,
      gap = o.gap || 8;
    var g = el("g", { class: "slots" }, parent);
    var out = [];
    for (var i = 0; i < n; i++) {
      var cx = x + i * (w + gap);
      var r = el(
        "rect",
        { x: cx, y: y, width: w, height: h, rx: 9, class: "slot" },
        g,
      );
      var t = el(
        "text",
        {
          x: cx + w / 2,
          y: y + h / 2 + 8,
          class: "mx-t",
          "text-anchor": "middle",
        },
        g,
      );
      out.push({ rect: r, text: t, x: cx, cx: cx + w / 2 });
    }
    return { g: g, slots: out, width: n * w + (n - 1) * gap };
  }

  return {
    el: el,
    clear: clear,
    text: text,
    rect: rect,
    line: line,
    arrow: arrow,
    circle: circle,
    path: path,
    matrix: matrix,
    slots: slots,
  };
})();
