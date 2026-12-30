// Les rappels d'EC GAMES : ce fichier reste sur le téléphone et affiche le message, même quand l'outil est fermé. Il ne touche à rien d'autre
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let t='',k='';try{({t,k}=e.data.json())}catch{}
  e.waitUntil(self.registration.showNotification(typeof t==='string'&&t?t:'Ouvre EC GAMES.',{icon:'icone-180.png',lang:'fr',...(k==='binome'?{tag:k,renotify:true}:{tag:'rappel'})}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();const ici=self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const f=l.find(x=>x.url.startsWith(ici));return f?f.focus():self.clients.openWindow(ici)}));
});
