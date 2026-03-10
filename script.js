   // --- Configuration ---
        const loveMessage = `Thank you for saying yes to my courting. That moment meant more to me than I can ever explain. I waited for the day when you would finally give me a chance, and hearing your yes felt like one of the happiest moments of my life. It made my heart so full of joy and gratitude.

I want you to know that I truly appreciate you for trusting me and allowing me to prove my feelings for you. Your yes is not something I take lightly. It means that I now have the chance to show you how sincere my intentions are and how much I care about you.

From the very beginning, you have been someone very special to me. Your smile, your kindness, and the way you make everything feel brighter are the reasons why I admire you so much. Every little thing about you makes me grateful that I met you.

Now that you said yes, I promise to treat you with respect, patience, and genuine love. I will do my best to make you feel valued, appreciated, and happy. I want to create beautiful memories with you, laugh with you, support you, and stand beside you in every moment.

Thank you for giving me this chance. Your yes is something I will always be thankful for, and it motivates me to become a better person for you.

I am truly grateful to have you in my life, and I hope that this is just the beginning of a wonderful story for both of us.

Forever thankful for you

- Your Man Carl Crisostomo.`;

        // --- Elements ---
        const heart = document.getElementById('main-heart');
        const instructionText = document.getElementById('instruction-text');
        const heartWrapper = document.getElementById('heart-wrapper');
        const messageBox = document.getElementById('message-box');
        const typewriterElement = document.getElementById('typewriter-text');
        const canvas = document.getElementById('bgCanvas');
        const ctx = canvas.getContext('2d');

        let isRevealed = false;
        let typingInterval;

        // --- Interaction Logic ---
        heart.addEventListener('click', () => {
            if (isRevealed) return;
            isRevealed = true;

            // 1. Transform Heart
            heart.classList.add('active');
            instructionText.style.opacity = '0';
            
            // 2. Move Heart Up/Out
            setTimeout(() => {
                heartWrapper.style.transform = 'translateY(-50vh) scale(0.5)';
                heartWrapper.style.opacity = '0';
                
                // 3. Show Message Box
                messageBox.classList.remove('hidden');
                setTimeout(() => {
                    messageBox.classList.add('message-visible');
                    startTypewriter();
                }, 100);
            }, 500);

            // 4. Intensify Background Effects
            spawnFloatingHearts(30);
        });

        // --- Typewriter Effect ---
        let i = 0;
        function startTypewriter() {
            if (i < loveMessage.length) {
                let char = loveMessage.charAt(i);
                if (char === '\n') {
                    typewriterElement.innerHTML += '<br><br>';
                } else {
                    typewriterElement.innerHTML += char;
                }
                i++;
                
                // Auto-scroll to bottom as text types
                const card = document.querySelector('.glass-card');
                if (card && i % 3 === 0) {
                    card.scrollTop = card.scrollHeight;
                }
                
                typingInterval = setTimeout(startTypewriter, Math.random() * 30 + 20);
            }
        }

        // --- Background Floating Hearts (DOM) ---
        function createFloatingHeart() {
            const heartEl = document.createElement('div');
            heartEl.classList.add('floating-heart');
            heartEl.innerHTML = '❤';
            
            const size = Math.random() * 20 + 10;
            const left = Math.random() * 100;
            const duration = Math.random() * 5 + 5;
            
            heartEl.style.fontSize = `${size}px`;
            heartEl.style.left = `${left}%`;
            heartEl.style.animationDuration = `${duration}s`;
            
            document.body.appendChild(heartEl);
            
            setTimeout(() => {
                heartEl.remove();
            }, duration * 1000);
        }

        function spawnFloatingHearts(count) {
            for(let j=0; j<count; j++) {
                setTimeout(createFloatingHeart, j * 200);
            }
        }

        setInterval(createFloatingHeart, 800);

        // --- Canvas Sparkles/Particles ---
        let width, height;
        let particles = [];

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', () => {
            resize();
            // Adjust layout on resize
            if (isRevealed) {
                messageBox.style.maxHeight = `${window.innerHeight * 0.85}px`;
            }
        });
        resize();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2;
                this.alpha = Math.random();
                this.cycle = Math.random() * Math.PI * 2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.cycle += 0.02;
                this.alpha = (Math.sin(this.cycle) + 1) / 2 * 0.5;

                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;
            }

            draw() {
                ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < 100; i++) {
            particles.push(new Particle());
        }

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateParticles);
        }
        animateParticles();

        // Prevent zoom on double tap for mobile
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (event) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                event.preventDefault();
            }
            lastTouchEnd = now;
        }, false);