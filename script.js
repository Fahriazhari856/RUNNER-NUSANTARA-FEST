const navbar = document.getElementById('navbar');
        const navContainer = document.getElementById('nav-container');
        const menuBtn = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        const bgAnimationContainer = document.getElementById('bg-animation-container');
        
        let leaves = [];
        let scrollY = window.scrollY;
        let lastScrollY = window.scrollY;
        let scrollVelocity = 0;

        // Menu toggle
        menuBtn.addEventListener('click', () => { mobileMenu.classList.toggle('hidden'); });

        // Logic Scroll Dasar
        window.addEventListener('scroll', () => {
            scrollY = window.scrollY;
            scrollVelocity = (scrollY - lastScrollY) * 0.4;
            lastScrollY = scrollY;

            // Update Header
            if (scrollY > 80) {
                navbar.classList.remove('bg-transparent');
                navbar.classList.add('bg-sky-600', 'shadow-2xl', 'backdrop-blur-lg');
                navContainer.classList.replace('h-20', 'h-16');
            } else {
                navbar.classList.add('bg-transparent');
                navbar.classList.remove('bg-sky-600', 'shadow-2xl', 'backdrop-blur-lg');
                navContainer.classList.replace('h-16', 'h-20');
            }

            // Adaptasi Warna Daun (Samar)
            if (scrollY > window.innerHeight * 0.6) {
                bgAnimationContainer.classList.add('scrolled-leaves');
            } else {
                bgAnimationContainer.classList.remove('scrolled-leaves');
            }
        });

        // Kelas Daun Interaktif (Samar & Sedikit)
        class InteractiveLeaf {
            constructor() {
                this.init();
            }

            init() {
                this.el = document.createElement('div');
                this.el.className = 'leaf';
                
                this.x = Math.random() * 100;
                this.y = Math.random() * 120 - 10;
                
                this.size = Math.random() * 10 + 6;
                this.baseSpeed = Math.random() * 0.8 + 0.3;
                this.swayFreq = Math.random() * 0.002 + 0.001;
                this.swayAmp = Math.random() * 1.2 + 0.3;
                this.rotation = Math.random() * 360;
                this.rotSpeed = (Math.random() - 0.5) * 1.5;
                
                this.el.style.width = `${this.size}px`;
                this.el.style.height = `${this.size}px`;
                this.el.style.opacity = Math.random() * 0.2 + 0.1; // Sangat samar
                
                bgAnimationContainer.appendChild(this.el);
            }

            update() {
                this.y += this.baseSpeed;
                this.y -= scrollVelocity * (this.baseSpeed * 0.12);
                this.x += Math.sin(Date.now() * this.swayFreq) * this.swayAmp * 0.04;
                this.rotation += this.rotSpeed;

                if (this.y > 110) {
                    this.y = -10;
                    this.x = Math.random() * 100;
                } else if (this.y < -20) {
                    this.y = 105;
                }

                this.draw();
            }

            draw() {
                this.el.style.transform = `translate3d(${this.x}vw, ${this.y}vh, 0) rotate(${this.rotation}deg)`;
            }
        }

        // Inisialisasi Sistem (Jumlah sedikit)
        function initSystem() {
            // Jumlah dikurangi agar tidak penuh
            const leafCount = window.innerWidth < 768 ? 6 : 12;
            for (let i = 0; i < leafCount; i++) {
                leaves.push(new InteractiveLeaf());
            }

            // Angin juga dibuat sangat jarang
            setInterval(() => {
                if (Math.random() > 0.7) createWindStreak();
            }, 5000);

            animateLoop();
        }

        function animateLoop() {
            scrollVelocity *= 0.94;
            if (Math.abs(scrollVelocity) < 0.01) scrollVelocity = 0;
            leaves.forEach(leaf => leaf.update());
            requestAnimationFrame(animateLoop);
        }

        function createWindStreak() {
            const streak = document.createElement('div');
            streak.className = 'wind-streak';
            const width = Math.random() * 150 + 100;
            streak.style.width = `${width}px`;
            streak.style.top = `${Math.random() * 100}%`;
            streak.style.left = `-200px`;
            
            const anim = streak.animate([
                { transform: 'translateX(0)', opacity: 0 },
                { transform: 'translateX(60vw)', opacity: 0.2, offset: 0.5 },
                { transform: `translateX(${window.innerWidth + 300}px)`, opacity: 0 }
            ], { duration: 3000, easing: 'ease-in-out' });

            bgAnimationContainer.appendChild(streak);
            anim.onfinish = () => streak.remove();
        }

        const revealElements = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('active');
            });
        }, { threshold: 0.1 });
        revealElements.forEach(el => revealObserver.observe(el));

        window.addEventListener('load', initSystem);