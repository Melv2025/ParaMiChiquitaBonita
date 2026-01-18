document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const yesImage = document.getElementById('yesImage');
    const noImage = document.getElementById('noImage');
    const noCounter = document.getElementById('noCounter');
    
    // YOUR IMAGES - UPDATED WITH YOUR ACTUAL FILENAMES
    const noImages = [
        'Flork 1.png',    // Your first "no" image
        'flork2.jpg',     // Second
        'pic3.jpg',       // Third
        'pic 4.jpg',      // Fourth (has space)
        'picstart.jpg',       // Fifth
        'pic6.jpg',       // Sixth
        'pic7.jpg',       // Seventh
        'pic8.jpg',       // Eighth
        'pic9.jpg',       // Ninth
        'pic10.jpg',      // Tenth
        'pic11.jpg',      // Eleventh
        'pic12.jpg',
        "pic13.jpg",
        "pic14.jpg",
        "pic111.png",
        "pic16.jpg",
        "pic17.jpg",
        "pic18.jpg"      // Twelfth
    ];
    
    const yesImagePath = 'piccover.jpg'; // Your yes image
    
    // Initialize
    let noClickCount = 0;
    let noBtnSize = 1;
    
    // Yes button click handler
    yesBtn.addEventListener('click', function() {
        // Set the yes image to your custom image
        yesImage.src = yesImagePath;
        
        // Show yes image
        yesImage.classList.remove('hidden');
        noImage.classList.add('hidden');
        
        // Show fireworks
        showFireworks();
        
        // Play success sound
        playSuccessSound();
        
        // Change title
        document.querySelector('.title').innerHTML = `
            <i class="fas fa-heart title-heart"></i>
            ¡YAY!YO SABIA QUE SI QUERIAS! 
            <i class="fas fa-heart title-heart"></i>
        `;
        
        // Disable buttons
        yesBtn.disabled = true;
        noBtn.disabled = true;
        
        // Change yes button text
        yesBtn.innerHTML = '<i class="fas fa-heart"></i> ¡GRACIAS MI CHIQUITA! <i class="fas fa-heart"></i>';
        
        // Add celebration effect
        document.body.style.background = 'linear-gradient(135deg, #ff6b8b, #ff8e53)';
        
        // Add confetti effect
        createConfetti();
    });
    
    // No button click handler
    noBtn.addEventListener('click', function() {
        // Increment counter
        noClickCount++;
        noCounter.textContent = noClickCount;
        
        // Show different no image based on click count
        if (noClickCount <= noImages.length) {
            // Use corresponding image for this click count
            noImage.src = noImages[noClickCount - 1];
        } else {
            // If clicked more times than we have images, cycle through them
            const imageIndex = (noClickCount - 1) % noImages.length;
            noImage.src = noImages[imageIndex];
        }
        noImage.classList.remove('hidden');
        yesImage.classList.add('hidden');
        
        // Make no button bigger
        noBtnSize += 0.2;
        noBtn.style.transform = `scale(${noBtnSize})`;
        
        // Apply bounce down animation
        noBtn.style.animation = 'bounceDown 1s ease';
        
        // Reset animation after it completes
        setTimeout(() => {
            noBtn.style.animation = 'bounce 2s infinite';
        }, 1000);
        
        // Move no button to bottom on mobile
        if (window.innerWidth <= 768) {
            noBtn.style.marginTop = `${20 + noClickCount * 5}px`;
        }
        
        // Play sound
        playNoSound();
        
        // YOUR CUSTOM SPANISH MESSAGES
        const noTexts = [
            "¿Estas Segura :(?",
            "Segurisisima",
            "¿Netaa?",
            "Piensalo bien porfis",
            "Di que si",
            "porfa di que si",
            "¡PORFAAAA!",
            "¡DI QUE SI!",
            "Porfaaa chiquita",
            "¡Di que si!!!",
            "¿No?",
            "¿Estas segura segura?",
            "¿Segura Segura Segura?",
            "Porfaaa chiquita",
            "¡Di que si!!!",
            "Dime que sii hermosa",
            "piensalo bien",
            "te voy a dar otro intento",
            "uno mas :)",
            "un intento mas"
        ];
        
        if (noClickCount <= noTexts.length) {
            noBtn.innerHTML = `<i class="fas fa-times"></i> ${noTexts[noClickCount - 1]}`;
        } else {
            // If more clicks than messages, show random from the list
            const randomIndex = Math.floor(Math.random() * noTexts.length);
            noBtn.innerHTML = `<i class="fas fa-times"></i> ${noTexts[randomIndex]}`;
        }
        
        // If clicked too many times, reset size and counter
        if (noClickCount >= 20) {
            noBtnSize = 1;
            noBtn.style.transform = `scale(${noBtnSize})`;
            noClickCount = 0;
            noCounter.textContent = noClickCount;
            noBtn.innerHTML = '<i class="fas fa-times"></i> No quiero';
            noImage.src = noImages[0]; // Reset to first image
            alert("¡Ok, te doy otra oportunidad! ¡Ahora haz clic en SÍ!");
        }
    });
    
    // Function to show fireworks
    function showFireworks() {
        const fireworksContainer = document.getElementById('fireworks');
        fireworksContainer.style.display = 'block';
        
        // Create 50 firework particles
        for (let i = 0; i < 50; i++) {
            createFireworkParticle();
        }
        
        // Continue fireworks for 5 seconds
        const fireworksInterval = setInterval(() => {
            for (let i = 0; i < 10; i++) {
                createFireworkParticle();
            }
        }, 300);
        
        // Stop fireworks after 5 seconds
        setTimeout(() => {
            clearInterval(fireworksInterval);
            fireworksContainer.innerHTML = '';
        }, 5000);
    }
    
    // Function to create a firework particle
    function createFireworkParticle() {
        const fireworksContainer = document.getElementById('fireworks');
        const firework = document.createElement('div');
        firework.classList.add('firework');
        
        // Random position
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        
        // Random color
        const colors = ['#ff4d7e', '#ff8e53', '#36d1dc', '#5b86e5', '#ffeb3b', '#9c27b0'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Random size
        const size = Math.random() * 8 + 2;
        
        // Set styles
        firework.style.left = `${x}px`;
        firework.style.top = `${y}px`;
        firework.style.backgroundColor = color;
        firework.style.width = `${size}px`;
        firework.style.height = `${size}px`;
        firework.style.boxShadow = `0 0 10px ${color}`;
        
        // Add to container
        fireworksContainer.appendChild(firework);
        
        // Animation
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        
        let opacity = 1;
        let currentX = x;
        let currentY = y;
        
        const animateFirework = () => {
            opacity -= 0.02;
            currentX += vx;
            currentY += vy;
            
            firework.style.left = `${currentX}px`;
            firework.style.top = `${currentY}px`;
            firework.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animateFirework);
            } else {
                firework.remove();
            }
        };
        
        requestAnimationFrame(animateFirework);
    }
    
    // Function to create confetti
    function createConfetti() {
        const confettiCount = 150;
        const confettiContainer = document.createElement('div');
        confettiContainer.style.position = 'fixed';
        confettiContainer.style.top = '0';
        confettiContainer.style.left = '0';
        confettiContainer.style.width = '100%';
        confettiContainer.style.height = '100%';
        confettiContainer.style.pointerEvents = 'none';
        confettiContainer.style.zIndex = '5';
        
        document.body.appendChild(confettiContainer);
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.innerHTML = '❤';
            confetti.style.position = 'absolute';
            confetti.style.color = ['#ff4d7e', '#ff8e53', '#36d1dc', '#5b86e5'][Math.floor(Math.random() * 4)];
            confetti.style.fontSize = `${Math.random() * 20 + 10}px`;
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.top = '-30px';
            
            confettiContainer.appendChild(confetti);
            
            // Animate confetti falling
            const animation = confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
            });
            
            // Remove confetti after animation
            animation.onfinish = () => confetti.remove();
        }
        
        // Remove container after all confetti is gone
        setTimeout(() => {
            confettiContainer.remove();
        }, 5000);
    }
    
    // Function to play success sound
    function playSuccessSound() {
        try {
            // Create audio context for sound effects
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
            oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
            oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime + 0.3); // C6
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (e) {
            console.log("Audio context not supported");
        }
    }
    
    // Function to play no sound
    function playNoSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(220, audioContext.currentTime); // A3
            oscillator.frequency.setValueAtTime(196, audioContext.currentTime + 0.1); // G3
            
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (e) {
            console.log("Audio context not supported");
        }
    }
    
    // Add some initial animation to buttons
    setTimeout(() => {
        yesBtn.style.animation = 'bounce 2s infinite';
        noBtn.style.animation = 'bounce 2s infinite 0.5s';
    }, 500);
});