self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open("gm1").then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)));
});
