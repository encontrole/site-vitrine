// Les rappels du tableau de bord : ce fichier reste sur le téléphone et affiche le message, même quand l'outil est fermé. Il ne touche à rien d'autre
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let t='';try{t=e.data.json().t}catch{}
  e.waitUntil(self.registration.showNotification(typeof t==='string'&&t?t:'Ouvre ton tableau de bord.',{icon:'icone-180.png',lang:'fr',tag:'rappel'}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();const ici=self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const f=l.find(x=>x.url.startsWith(ici));return f?f.focus():self.clients.openWindow(ici)}));
});
