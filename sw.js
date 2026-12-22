const C='noor-v1';
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.headers.has('range'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
