/* Il bosco delle fate: il «programmino». Tiene il gioco anche senza rete e, se hai acceso i richiami, ogni tanto ti chiama. */
const C = "fate-v10", FILE = ["./", "index.html", "pers.js", "icona-192.png", "icona-512.png"];
const FRASI = ["Alice ti cerca nel bosco.", "Le fate si sono svegliate: vieni a vedere.", "Maffin e Tequila ti aspettano.", "Il razzo è scappato di nuovo…", "Nel bosco è cambiata la luce: passa a guardare.", "Qualcuno ha lasciato una porta aperta.", "Il gatto nella casa ti aspetta.", "C'è un posto nuovo oltre la porta.", "I fiori chiedono di te.", "Più interagisci, più esperienza. Torni?"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => { if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
function chiama(t) { return self.registration.showNotification("Il bosco delle fate", { body: t || FRASI[Math.random() * FRASI.length | 0], icon: "icona-192.png", badge: "icona-192.png", tag: "richiamo", renotify: true, vibrate: [40, 60, 40, 60, 120] }); }
self.addEventListener("periodicsync", e => { if (e.tag === "richiamo") e.waitUntil(chiama()); });
self.addEventListener("message", e => { if (e.data && e.data.chiama) e.waitUntil(chiama(e.data.testo)); });
self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: "window" }).then(l => l.length ? l[0].focus() : self.clients.openWindow("./"))); });
