/* =========================================================================
   Mathy — a small SVG plotter shared by the curve lessons.
   No libraries: it draws a grid, maps maths coordinates to pixels, samples
   a function into a path, and places markers. Each lesson owns its figure
   markup and asks this for the pieces.
   ========================================================================= */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  function mk(opts) {
    var svg =
      typeof opts.svg === "string"
        ? document.querySelector(opts.svg)
        : opts.svg;
    var W = opts.W || 680,
      H = opts.H || 560;
    var PL = opts.PL || 46,
      PR = opts.PR || 26,
      PT = opts.PT || 26,
      PB = opts.PB || 38;
    var v = opts.view || { x0: -4, x1: 4, y0: -4, y1: 4 };
    var o = { svg: svg, W: W, H: H, PL: PL, PR: PR, PT: PT, PB: PB, view: v };

    o.el = function (tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs)
        if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]);
      (parent || svg).appendChild(e);
      return e;
    };
    o.clear = function (sel) {
      var g = typeof sel === "string" ? svg.querySelector(sel) : sel;
      if (g) while (g.firstChild) g.removeChild(g.firstChild);
      return g;
    };
    o.setView = function (nv) {
      v = o.view = nv;
      var clip = svg.querySelector("#plot rect");
      if (clip) {
        clip.setAttribute("x", PL);
        clip.setAttribute("y", PT);
        clip.setAttribute("width", W - PL - PR);
        clip.setAttribute("height", H - PT - PB);
      }
    };
    o.X = function (x) {
      return PL + ((x - v.x0) / (v.x1 - v.x0)) * (W - PL - PR);
    };
    o.Y = function (y) {
      return H - PB - ((y - v.y0) / (v.y1 - v.y0)) * (H - PT - PB);
    };
    o.invX = function (px) {
      return v.x0 + ((px - PL) / (W - PL - PR)) * (v.x1 - v.x0);
    };

    o.grid = function (selGrid, selAxes) {
      var g = o.clear(selGrid),
        a = o.clear(selAxes);
      var spanX = v.x1 - v.x0,
        spanY = v.y1 - v.y0;
      var stepX = spanX > 16 ? 4 : spanX > 9 ? 2 : 1;
      var stepY =
        spanY > 60 ? 20 : spanY > 24 ? 10 : spanY > 10 ? 4 : spanY > 5 ? 2 : 1;
      for (
        var x = Math.ceil(v.x0 / stepX) * stepX;
        x <= v.x1 + 1e-9;
        x += stepX
      ) {
        if (Math.abs(x) < 1e-9) continue;
        o.el(
          "line",
          {
            x1: o.X(x),
            y1: o.Y(v.y0),
            x2: o.X(x),
            y2: o.Y(v.y1),
            class: "grid-l",
          },
          g,
        );
        if (o.Y(0) >= PT - 1 && o.Y(0) <= H - PB + 1)
          o.el(
            "text",
            {
              x: o.X(x),
              y: o.Y(0) + 18,
              class: "tick",
              "text-anchor": "middle",
            },
            a,
          ).textContent = fmt(x);
      }
      for (
        var y = Math.ceil(v.y0 / stepY) * stepY;
        y <= v.y1 + 1e-9;
        y += stepY
      ) {
        if (Math.abs(y) < 1e-9) continue;
        o.el(
          "line",
          {
            x1: o.X(v.x0),
            y1: o.Y(y),
            x2: o.X(v.x1),
            y2: o.Y(y),
            class: "grid-l",
          },
          g,
        );
        if (o.X(0) >= PL - 1 && o.X(0) <= W - PR + 1)
          o.el(
            "text",
            {
              x: o.X(0) - 9,
              y: o.Y(y) + 6,
              class: "tick",
              "text-anchor": "end",
            },
            a,
          ).textContent = fmt(y);
      }
      o.el(
        "line",
        { x1: o.X(v.x0), y1: o.Y(0), x2: o.X(v.x1), y2: o.Y(0), class: "axis" },
        a,
      );
      o.el(
        "line",
        { x1: o.X(0), y1: o.Y(v.y0), x2: o.X(0), y2: o.Y(v.y1), class: "axis" },
        a,
      );
      o.el(
        "text",
        {
          x: o.X(v.x1) - 4,
          y: o.Y(0) - 9,
          class: "axis-name",
          "text-anchor": "end",
        },
        a,
      ).textContent = "x";
      o.el(
        "text",
        { x: o.X(0) + 9, y: o.Y(v.y1) + 14, class: "axis-name" },
        a,
      ).textContent = "y";
    };

    o.path = function (fn, n) {
      n = n || 460;
      var d = "",
        on = false;
      for (var i = 0; i <= n; i++) {
        var x = v.x0 + ((v.x1 - v.x0) * i) / n;
        var y = fn(x);
        if (y === null || !isFinite(y)) {
          on = false;
          continue;
        }
        d +=
          (on ? "L" : "M") + o.X(x).toFixed(1) + " " + o.Y(y).toFixed(1) + " ";
        on = true;
      }
      return d;
    };
    /* a path between two x values only */
    o.pathFrom = function (fn, a, b, n) {
      n = n || 240;
      var d = "",
        on = false;
      for (var i = 0; i <= n; i++) {
        var x = a + ((b - a) * i) / n;
        var y = fn(x);
        if (y === null || !isFinite(y)) {
          on = false;
          continue;
        }
        d +=
          (on ? "L" : "M") + o.X(x).toFixed(1) + " " + o.Y(y).toFixed(1) + " ";
        on = true;
      }
      return d;
    };
    o.point = function (g, x, y, label, cls, extra) {
      var grp = o.el("g", { class: "pt " + (cls || ""), "data-x": x }, g);
      o.el(
        "circle",
        {
          cx: o.X(x),
          cy: o.Y(y),
          r: 5.5,
          fill:
            cls && cls.indexOf("max") > -1
              ? "#a83a2a"
              : cls && cls.indexOf("min") > -1
                ? "#1d6280"
                : "#0b5a4d",
        },
        grp,
      );
      if (label) {
        var t = o.el("text", { x: o.X(x) + 11, y: o.Y(y) - 11 }, grp);
        t.textContent = label;
      }
      return grp;
    };
    o.vline = function (g, x, cls) {
      return o.el(
        "line",
        {
          x1: o.X(x),
          y1: o.Y(v.y0),
          x2: o.X(x),
          y2: o.Y(v.y1),
          class: cls || "guide",
        },
        g,
      );
    };
    o.hline = function (g, y, cls) {
      return o.el(
        "line",
        {
          x1: o.X(v.x0),
          y1: o.Y(y),
          x2: o.X(v.x1),
          y2: o.Y(y),
          class: cls || "guide",
        },
        g,
      );
    };
    o.band = function (g, x0, x1, cls) {
      return o.el(
        "rect",
        {
          x: o.X(x0),
          y: o.Y(v.y1),
          width: o.X(x1) - o.X(x0),
          height: o.Y(v.y0) - o.Y(v.y1),
          class: cls || "shade",
        },
        g,
      );
    };
    /* a tangent segment at x on the curve, drawn ±span in maths units */
    o.tangent = function (g, fn, x, span, cls) {
      var h = 1e-4,
        m = (fn(x + h) - fn(x - h)) / (2 * h),
        y0 = fn(x);
      var x1 = x - span,
        x2 = x + span;
      return o.el(
        "line",
        {
          x1: o.X(x1),
          y1: o.Y(y0 + m * (x1 - x)),
          x2: o.X(x2),
          y2: o.Y(y0 + m * (x2 - x)),
          class: cls || "tangent",
        },
        g,
      );
    };
    return o;
  }

  function fmt(n) {
    if (Math.abs(n - Math.round(n)) < 1e-9) n = Math.round(n);
    return String(n).replace("-", "−");
  }
  window.PLOT = { mk: mk, fmt: fmt };
})();
