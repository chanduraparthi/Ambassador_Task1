// 1. Loading Screen
window.addEventListener('load', () => {
    const progressBar = document.getElementById('progress-bar');
    const loaderText = document.getElementById('loader-status');
    const loaderPercent = document.getElementById('loader-percent');
    const loadingScreen = document.getElementById('loading-screen');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // Fade out loader
            gsap.to(loadingScreen, {
                opacity: 0,
                duration: 1,
                delay: 0.5,
                onComplete: () => {
                    loadingScreen.style.display = 'none';
                    // Trigger Hero Animations
                    animateHero();
                }
            });
        }
        
        progressBar.style.width = `${progress}%`;
        loaderPercent.innerText = `${Math.floor(progress)}%`;
        
        if (progress > 20) loaderText.innerText = "Connecting to Neural Core...";
        if (progress > 50) loaderText.innerText = "Syncing Quantum Nodes...";
        if (progress > 80) loaderText.innerText = "Decrypting Bios-Interface...";
    }, 100);
});

// 2. Custom Cursor
const cursor = document.getElementById('custom-cursor');
const cursorOutline = document.getElementById('cursor-outline');

window.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
    });
    gsap.to(cursorOutline, {
        x: e.clientX - 10,
        y: e.clientY - 10,
        duration: 0.3
    });
});

// Cursor Hover Effects
document.querySelectorAll('a, button, .feature-card, .showcase-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(cursorOutline, { scale: 1.5, borderColor: '#00f0ff', duration: 0.2 });
        gsap.to(cursor, { scale: 0.5, backgroundColor: '#7f00ff', duration: 0.2 });
    });
    el.addEventListener('mouseleave', () => {
        gsap.to(cursorOutline, { scale: 1, borderColor: '#7f00ff', duration: 0.2 });
        gsap.to(cursor, { scale: 1, backgroundColor: '#00f0ff', duration: 0.2 });
    });
});

// 3. Hero Animations
function animateHero() {
    gsap.from(".logo", { y: -50, opacity: 0, duration: 1, ease: "power4.out" });
    gsap.from(".nav-links li", { y: -50, opacity: 0, duration: 1, stagger: 0.1, ease: "power4.out" });
    gsap.from(".hero-title", { scale: 1.2, opacity: 0, duration: 1.5, ease: "expo.out" });
    gsap.from(".hero-subtitle", { y: 30, opacity: 0, duration: 1, delay: 0.5, ease: "power3.out" });
    gsap.from(".hero-btns .btn", { x: -30, opacity: 0, duration: 1, stagger: 0.2, delay: 0.8, ease: "power3.out" });
}

// 4. Particles.js Config
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#00f0ff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5, "random": true },
        "size": { "value": 3, "random": true },
        "line_linked": { "enable": true, "distance": 150, "color": "#7f00ff", "opacity": 0.4, "width": 1 },
        "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" } },
        "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 1 } }, "push": { "particles_nb": 4 } }
    },
    "retina_detect": true
});

// 5. Scroll Animations (GSAP ScrollTrigger)
gsap.registerPlugin(ScrollTrigger);

// Reveal Titles
document.querySelectorAll('.section-title').forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: "top 80%",
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// Reveal Feature Cards
gsap.from(".feature-card", {
    scrollTrigger: {
        trigger: ".features-grid",
        start: "top 70%",
    },
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});

// Stats Counter
const stats = document.querySelectorAll('.stat-number');
stats.forEach(stat => {
    const target = parseFloat(stat.getAttribute('data-target'));
    const countObj = { val: 0 };
    
    gsap.to(countObj, {
        scrollTrigger: {
            trigger: stat,
            start: "top 90%",
        },
        val: target,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
            stat.innerText = countObj.val.toLocaleString(undefined, {
                minimumFractionDigits: target % 1 === 0 ? 0 : 2,
                maximumFractionDigits: target % 1 === 0 ? 0 : 2
            });
        }
    });
});

// 6. Interactive Terminal
const terminalOutput = document.getElementById('terminal-output');
const messages = [
    "> Initializing Neural Network...",
    "> Establishing Quantum Tunnel...",
    "> Connection Secure: 256-bit encryption active.",
    "> Analyzing System Vitals...",
    "> SYNC COMPLETE: Heart rate 72bpm, Brain Alpha-waves normal.",
    "> Loading CYBER-X Operating System...",
    "> Login successful: Welcome Admin.",
    "> Warning: Unauthorized access attempt detected from 192.168.0.x...",
    "> Counter-protocol initiated. IP Trace complete.",
    "> ALL SYSTEMS NOMINAL."
];

let msgIndex = 0;
function typeTerminal() {
    if (msgIndex < messages.length) {
        let p = document.createElement('p');
        p.style.marginBottom = "5px";
        terminalOutput.appendChild(p);
        
        let charIndex = 0;
        let text = messages[msgIndex];
        
        function typeChar() {
            if (charIndex < text.length) {
                p.textContent += text[charIndex];
                charIndex++;
                setTimeout(typeChar, 30);
            } else {
                msgIndex++;
                setTimeout(typeTerminal, 800);
                terminalOutput.scrollTop = terminalOutput.scrollHeight;
            }
        }
        typeChar();
    }
}

// Start terminal typing when in view
ScrollTrigger.create({
    trigger: "#terminal",
    start: "top 60%",
    onEnter: () => typeTerminal(),
    once: true
});

// 7. Digital Clock (Bonus)
function updateClock() {
    const clock = document.getElementById('clock');
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour12: false });
    clock.innerText = time;
}
setInterval(updateClock, 1000);
updateClock();

// 8. Form Submission Effect
const form = document.getElementById('cyber-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = "TRANSMITTING...";
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerText = "DATA RECEIVED";
        btn.style.boxShadow = "0 0 20px #00ff00";
        btn.style.borderColor = "#00ff00";
        btn.style.color = "#00ff00";
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.disabled = false;
            btn.style.boxShadow = "";
            btn.style.borderColor = "";
            btn.style.color = "";
            form.reset();
        }, 2000);
    }, 2000);
});

// 9. Tilt Effect Initialization
VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2,
});
