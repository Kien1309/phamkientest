/* Học khi mất mạng. Có mạng: luôn lấy bản mới nhất. */
var C="pkb-academy-v75",F=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("pkb-academy-")==0&&x!=C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url),home=new URL("./",self.registration.scope).href;if(r.method!="GET")return;
if(r.mode=="navigate"){var p=u.origin+u.pathname;if(p!=home&&p!=home+"index.html")return;
e.respondWith(fetch(r).then(function(x){if(x.ok&&!x.redirected){var y=x.clone();e.waitUntil(caches.open(C).then(function(c){return c.put("./",y)}))}return x}).catch(function(){return caches.match("./")}));return}
if(/^(thumb|upload)\.wikimedia\.org$/.test(u.hostname)){e.respondWith(caches.open("pkb-img-1").then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(x){if(x.ok&&x.type=="cors"){var y=x.clone();e.waitUntil(c.keys().then(function(k){return k.length>500?c.delete(k[0]):0}).then(function(){return c.put(r,y)}))}return x})})}));return}
var own=F.some(function(f){return f!="./"&&u.href==home+f});if(!own&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(x){if(x.ok||x.type=="opaque"){var y=x.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(r,y)}))}return x})}))});
