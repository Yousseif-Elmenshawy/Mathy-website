/* Mathy — offline shell.
   HTML: network first, so a new deploy shows up immediately.
   Fonts, images, icons: cache first, they never change without a new name. */
var V = "mathy-v4";
var CORE = [
  "./",
  "./index.html",
  "./lesson-9-1.html",
  "./lesson-9-2.html",
  "./lesson-9-3.html",
  "./lesson-9-4.html",
  "./lesson-9-5.html",
  "./lesson-9-6.html",
  "./lesson-9-7.html",
  "./lesson-9-8.html",
  "./lesson-10-1.html",
  "./lesson-10-2.html",
  "./lesson-10-3.html",
  "./lesson-10-4.html",
  "./lesson-10-5.html",
  "./lesson-10-6.html",
  "./lesson-10-7.html",
  "./lesson-10-8.html",
  "./assets/site.css",
  "./assets/lesson.js",
  "./assets/nav.js",
  "./assets/draw.js",
  "./fonts/fonts.css",
  "./fonts/plex-arabic-400.woff2",
  "./fonts/plex-arabic-600.woff2",
  "./fonts/plex-arabic-700.woff2",
  "./fonts/plex-latin-400.woff2",
  "./fonts/plex-latin-600.woff2",
  "./fonts/plex-latin-700.woff2",
  "./icon.svg",
  "./icon-192.png"
];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(V).then(function(c){ return c.addAll(CORE).catch(function(){}); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){ if (k !== V) return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(e){
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  var isHTML = req.mode === "navigate" || (req.headers.get("accept") || "").indexOf("text/html") > -1;

  if (isHTML){
    e.respondWith(
      fetch(req).then(function(res){
        var copy = res.clone();
        caches.open(V).then(function(c){ c.put(req, copy); });
        return res;
      }).catch(function(){
        return caches.match(req).then(function(hit){ return hit || caches.match("./index.html"); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function(hit){
      if (hit) return hit;
      return fetch(req).then(function(res){
        if (res && res.status === 200 && res.type === "basic"){
          var copy = res.clone();
          caches.open(V).then(function(c){ c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
