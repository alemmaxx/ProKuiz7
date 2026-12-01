/* Pembungkus ringkas supaya ProKuiz boleh dipasang sebagai aplikasi. Tiada cache: kandungan sentiasa terkini. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
