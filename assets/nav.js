/* =========================================================================
   Mathy — the side navigation.
   One list per unit, built in the browser from the tables below, so no
   lesson page carries a copy of it. Each page only needs:

     <ol class="sn-list" id="snlist"></ol>

   The current lesson is read from <body data-lesson="10-3">; the unit is the
   part of the id before the dash.
   ========================================================================= */
window.MATHY_NAV = (function () {
  "use strict";

  var UNITS = {
    9: [
      ["9-1", "المشتقات العليا وقواعد الاشتقاق"],
      ["9-2", "النقاط الحرجة"],
      ["9-3", "القيم العظمى والصغرى المحلية"],
      ["9-4", "القيم المطلقة على فترة مغلقة"],
      ["9-5", "التقعر ونقاط الانعطاف"],
      ["9-6", "رسم منحنى الدالة"],
      ["9-7", "تطبيقات على العظمى والصغرى"],
      ["9-8", "مراجعة وامتحان الوحدة"],
    ],
    10: [
      ["10-1", "التباديل"],
      ["10-2", "التوافيق"],
      ["10-3", "نظرية ذات الحدين والحد العام"],
      ["10-4", "المحددات"],
      ["10-5", "المصفوفات وعملياتها"],
      ["10-6", "المصفوفة المعكوسة"],
      ["10-7", "حل المعادلات بالمصفوفة المعكوسة"],
      ["10-8", "مراجعة وامتحان الوحدة"],
    ],
  };

  function item(id, title, current, steps) {
    var cls = "sn-item live" + (current ? " current" : "");
    var attrs =
      ' class="' +
      cls +
      '" data-lesson="' +
      id +
      '"' +
      (current ? ' aria-current="page"' : "");
    var inner =
      '<span class="sn-idx">' +
      id +
      '</span><span class="sn-t">' +
      title +
      "</span>";
    var body =
      '<a class="sn-link" href="lesson-' + id + '.html">' + inner + "</a>";
    if (current && steps) {
      body +=
        '<span class="sn-meta"><span class="sn-bar"><i id="snbar"></i></span>' +
        '<span class="sn-pct" id="snpct">خطوة 1 من ' +
        steps +
        "</span></span>";
    }
    return (
      "<li" +
      attrs +
      '>\n          <span class="sn-dot"></span>\n' +
      '          <span class="sn-body">' +
      body +
      "</span>\n        </li>"
    );
  }

  function render() {
    var list = document.getElementById("snlist");
    if (!list) return;
    var id = document.body.getAttribute("data-lesson") || "9-1";
    var unit = id.split("-")[0];
    var table = UNITS[unit] || UNITS["9"];
    var steps = parseInt(document.body.getAttribute("data-steps"), 10) || 0;
    var out = [];
    for (var i = 0; i < table.length; i++) {
      out.push(item(table[i][0], table[i][1], table[i][0] === id, steps));
    }
    list.innerHTML = out.join("\n");
  }

  return { render: render, units: UNITS };
})();
