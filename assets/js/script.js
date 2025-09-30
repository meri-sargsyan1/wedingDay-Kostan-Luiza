   // SLAYDER
   const slides = document.getElementById('slides');
   let index = 0;
   let total = slides.children.length;

   // 👉 slide-ի բարձրությունը (100vh = ամբողջ էկրան)
   const slideHeight = 100;

   function go(i) {
       index = (i + total) % total;
       slides.style.transform = `translateY(-${index * slideHeight}vh)`;
   }

   // scroll event → շարժում միայն եթե slider-ը էկրանի մեջ ա
   document.querySelector('.slider').addEventListener('wheel', e => {
       if (Math.abs(e.deltaY) > 30) { // move only if user scrolls hard
           e.preventDefault(); // prevent ONLY inside slider
           go(index + (e.deltaY > 0 ? 1 : -1));
       }
   }, { passive: false });

   // touch event → շարժում մատով
   let sy = 0;
   slides.addEventListener('touchstart', e => {
       sy = e.touches[0].clientY;
   });
   slides.addEventListener('touchend', e => {
       const dy = e.changedTouches[0].clientY - sy;
       if (Math.abs(dy) > 90) go(index + (dy < 0 ? 1 : -1));
       sy = 0;
   });

   // optional → click event-ով էլ կարող ես անցկացնել
   slides.addEventListener('click', () => {
       go(index + 1);
   });


   (function() {
       const grid = document.getElementById('calendarGrid');

       const Y = 2025,
           M = 9; // Հոկտեմբեր (0=Հունվար, 9=Հոկտեմբեր)
       const SPECIAL = 26;

       const daysInMonth = new Date(Y, M + 1, 0).getDate();
       const startDay = new Date(Y, M, 1).getDay(); // 0=Կիրակի
       const offset = (startDay + 6) % 7; // Monday = 0

       // դատարկ բջիջներ
       for (let i = 0; i < offset; i++) {
           grid.appendChild(document.createElement('div'));
       }

       // օրերի ստեղծում
       for (let d = 1; d <= daysInMonth; d++) {
           const cell = document.createElement('div');
           cell.className = 'day';
           cell.textContent = d;
           if (d === SPECIAL) {
               cell.classList.add('special');
           }
           grid.appendChild(cell);
       }
   })();



   //    ----------------------


   // Robust countdown for your <div class="timer"> with pills #s #m #h #d
   (function() {
       'use strict';

       // find timer container
       const container = document.querySelector('.timer');
       if (!container) {
           console.error('Timer container .timer not found on the page.');
           return;
       }

       // helper: get existing pill by id or create it (so script still works)
       function getOrCreatePill(id) {
           let el = container.querySelector('#' + id);
           if (!el) {
               el = document.createElement('span');
               el.className = 'pill';
               el.id = id;
               el.textContent = '00';
               container.appendChild(el);
               console.info('Created missing pill #' + id);
           }
           return el;
       }

       // ensure we have the four elements (s, m, h, d)
       const sEl = getOrCreatePill('s');
       const mEl = getOrCreatePill('m');
       const hEl = getOrCreatePill('h');
       const dEl = getOrCreatePill('d');

       // target date (26 Oct 2025 00:00 local time)
       const target = new Date(2025, 9, 26, 0, 0, 0).getTime();

       // ms constants (plain numbers for max compatibility)
       const DAY = 86400000;
       const HOUR = 3600000;
       const MIN = 60000;
       const SEC = 1000;

       function pad2(n) { return String(n).padStart(2, '0'); }

       let timer = null;

       function tick() {
           try {
               const now = Date.now();
               let diff = target - now;

               if (diff <= 0) {
                   // target reached or passed
                   dEl.textContent = '00';
                   hEl.textContent = '00';
                   mEl.textContent = '00';
                   sEl.textContent = '00';
                   // small visual/accessibility hint
                   container.setAttribute('aria-label', 'Հարսանիքի օրը — Շնորհավոր!');
                   container.classList.add('countdown-done');
                   if (timer) {
                       clearInterval(timer);
                       timer = null;
                   }
                   return;
               }

               const days = Math.floor(diff / DAY);
               diff -= days * DAY;
               const hours = Math.floor(diff / HOUR);
               diff -= hours * HOUR;
               const minutes = Math.floor(diff / MIN);
               diff -= minutes * MIN;
               const seconds = Math.floor(diff / SEC);

               // write to page (days can be more than 2 digits; pad to at least 2)
               dEl.textContent = pad2(days);
               hEl.textContent = pad2(hours);
               mEl.textContent = pad2(minutes);
               sEl.textContent = pad2(seconds);
           } catch (err) {
               console.error('Countdown tick error:', err);
               // stop to avoid spamming console if something is very wrong
               if (timer) {
                   clearInterval(timer);
                   timer = null;
               }
           }
       }

       // run immediately then every second
       tick();
       timer = setInterval(tick, 1000);

       console.info('Countdown script initialized. Target:', new Date(target).toString());
   })();

   //---------------------երգ


   // Music player
   const btn = document.getElementById('music-btn');

   // Ստեղծում ենք audio էլեմենտ (եթե դեռ չկա HTML-ում)
   let audio = document.getElementById('music');
   if (!audio) {
       audio = document.createElement('audio');
       audio.id = 'music';
       audio.src = 'music.mp3'; // այստեղ դնել իրական ֆայլի ճանապարհը
       audio.loop = true; // եթե ուզում ես կրկնել
       document.body.appendChild(audio);
   }

   // Քլիք event
   btn.addEventListener('click', () => {
       if (audio.paused) {
           audio.play()
               .then(() => {
                   btn.textContent = '⏸️'; // փոխել կոճակի նշանը
               })
               .catch(err => {
                   console.error('Music play error:', err);
               });
       } else {
           audio.pause();
           btn.textContent = '▶️'; // փոխել կոճակի նշանը
       }
   });