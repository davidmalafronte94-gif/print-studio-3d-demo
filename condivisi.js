// Riceve i file dal menu Condividi di Android. Restano sul dispositivo: nessun invio in rete.
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), base = new URL('./condividi', self.registration.scope)
  if (e.request.method !== 'POST' || u.pathname !== base.pathname) return
  e.respondWith((async () => {
    try { const f = (await e.request.formData()).get('file'); if (f) await (await caches.open('ps3d-condivisi')).put(new URL('./file-condiviso', self.registration.scope), new Response(f, { headers: { 'x-nome': encodeURIComponent(f.name) } })) } catch (x) { /* si apre comunque la pagina */ }
    return Response.redirect(new URL('./#/nuova?condiviso=1', self.registration.scope), 303)
  })())
})
