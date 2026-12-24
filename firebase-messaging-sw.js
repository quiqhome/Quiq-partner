importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyAm-6R85DjHjSdTXUcQQ4F1Pth5WCOLPBw",authDomain:"quiq-partner.firebaseapp.com",projectId:"quiq-partner",storageBucket:"quiq-partner.firebasestorage.app",messagingSenderId:"661870531462",appId:"1:661870531462:web:a927a9afce40fb65581207"});
var messaging=firebase.messaging();
messaging.onBackgroundMessage(function(payload){
var t=payload.notification?payload.notification.title:'QUIQ: Nayi Lead';
var b=payload.notification?payload.notification.body:'Nayi lead aayi hai, app kholo';
self.registration.showNotification(t,{body:b,icon:'/icon-192.png',badge:'/icon-192.png',vibrate:[500,200,500,200,500],requireInteraction:true,renotify:true,tag:'quiq-lead'});
});
self.addEventListener('notificationclick',function(e){
e.notification.close();
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){
for(var i=0;i<list.length;i++){if('focus' in list[i])return list[i].focus();}
return clients.openWindow('/');}));
});
