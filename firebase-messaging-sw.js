/* BLUE WORKS のプッシュ通知を受け取る（入口ページの裏で動く） */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js','fb-config.js');
firebase.initializeApp(FB_CONFIG);
firebase.messaging();
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
/* 通知を押したら BLUE WORKS を開く（開いていればそれを前に出す） */
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(L){
    for(var i=0;i<L.length;i++){if('focus' in L[i])return L[i].focus()}
    return self.clients.openWindow('./');
  }));
});
