/* euDj service worker — instalabilidade sem prender versão velha.
   HTML e versao.json: SEMPRE rede primeiro (cache só como último
   recurso sem internet). Cache guarda só ícone e manifest.
   Foi cache de versão velha que prendeu a TV; aqui isso não se repete. */
const CACHE = "eudj-estatico-v122";
const ESTATICOS = ["icone-192.png", "icone-512.png", "manifest.webmanifest"];

self.addEventListener("install", function(ev){
  ev.waitUntil(
    caches.open(CACHE)
      .then(function(c){ return c.addAll(ESTATICOS); })
      .then(function(){ return self.skipWaiting(); })
      .catch(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(ev){
  ev.waitUntil(
    caches.keys().then(function(chaves){
      return Promise.all(chaves
        .filter(function(k){ return k !== CACHE; })
        .map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(ev){
  const req = ev.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return; // Firebase/YouTube: direto
  const arquivo = url.pathname.split("/").pop();
  if(ESTATICOS.indexOf(arquivo) >= 0){
    ev.respondWith(
      caches.match(req).then(function(hit){
        return hit || fetch(req).then(function(resp){
          const copia = resp.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copia); });
          return resp;
        });
      })
    );
    return;
  }
  // página, versao.json e o resto: rede primeiro, sem cache do HTML
  ev.respondWith(fetch(req, { cache: "no-store" }));
});
