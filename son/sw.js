// Service worker toi thieu: giup trinh duyet cho phep cai app. Khong luu du lieu bao cao.
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){});
