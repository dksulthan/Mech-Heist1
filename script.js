/**
 * MECH HEIST' 26 script.js
 * Handles the "Cinematic" scroll reveal, tab switching, and particle effect initialization.
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Particles
    if (window.particlesJS) {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 40,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": ["#ff0000", "#cc0000", "#777777"]
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": false,
                        "speed": 40,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": false
                },
                "move": {
                    "enable": true,
                    "speed": 1,
                    "direction": "top",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "bubble"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "bubble": {
                        "distance": 200,
                        "size": 6,
                        "duration": 0.3,
                        "opacity": 1,
                        "speed": 3
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
    }

    // 2. Custom Cursor Logic
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Immediate position for dot
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });

    // Smooth follow for outline
    const animateCursor = () => {
        const distX = mouseX - cursorX;
        const distY = mouseY - cursorY;

        cursorX += distX * 0.15;
        cursorY += distY * 0.15;

        cursorOutline.style.left = `${cursorX}px`;
        cursorOutline.style.top = `${cursorY}px`;

        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Cursor interactions
    const interactiveElements = document.querySelectorAll('a, button, .info-card, .footer-box');
    interactiveElements.forEach(el => {
        el.addEventListener("mouseenter", () => {
            document.body.classList.add("cursor-hovering");
        });
        el.addEventListener("mouseleave", () => {
            document.body.classList.remove("cursor-hovering");
        });
        el.addEventListener("mousedown", () => {
            document.body.classList.add("cursor-active");
        });
        el.addEventListener("mouseup", () => {
            document.body.classList.remove("cursor-active");
        });
    });

    // 3. Magnetic Button Effect
    const magneticButtons = document.querySelectorAll('.btn');
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px) scale(1)`;
        });
    });

    // 4. Intersection Observer for Cinematic Scroll Reveal
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add a small delay based on index if multiple items appear at once
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 5. Loading Screen Handling
    const loader = document.getElementById('loader');
    if (loader) {
        // Minimum time for cinematic feel (2s)
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 2500);
    }

    // 6. Terminal Data Micro-animations
    const createTerminalData = () => {
        const dataContainer = document.createElement('div');
        dataContainer.className = 'terminal-data-stream';
        document.body.appendChild(dataContainer);

        const dataStrings = [
            "DECRYPTING SECTOR 7G...",
            "ENCRYPT_KEY: 0x8842",
            "BYPASSING FIREWALL...",
            "NODE_HEIST_AUTH: ONLINE",
            "UPLINK STABLE: 98%",
            "EXTRACTING_PAYLOAD..."
        ];

        setInterval(() => {
            const dataEl = document.createElement('div');
            dataEl.className = 'data-bit';
            dataEl.innerText = dataStrings[Math.floor(Math.random() * dataStrings.length)];
            dataEl.style.left = `${Math.random() * 90}%`;
            dataEl.style.top = `${Math.random() * 90}%`;
            dataContainer.appendChild(dataEl);

            setTimeout(() => {
                dataEl.style.opacity = '1';
                dataEl.style.transform = 'translateY(-20px)';
            }, 50);

            setTimeout(() => {
                dataEl.style.opacity = '0';
                setTimeout(() => dataEl.remove(), 1000);
            }, 3000);
        }, 4000);
    };
    createTerminalData();
});

// 3. Tab Switching Logic (Technical / Non-Technical)
function showTechnical() {
    document.getElementById('techBtn').classList.add('active');
    document.getElementById('nonTechBtn').classList.remove('active');

    document.getElementById('technical-section').style.display = 'flex';
    // Small timeout to allow display: grid to apply before adding opacity class
    setTimeout(() => {
        document.getElementById('technical-section').classList.add('fade-in');
    }, 10);

    document.getElementById('nontechnical-section').style.display = 'none';
    document.getElementById('nontechnical-section').classList.remove('fade-in');
}

function showNonTechnical() {
    document.getElementById('nonTechBtn').classList.add('active');
    document.getElementById('techBtn').classList.remove('active');

    document.getElementById('nontechnical-section').style.display = 'flex';
    setTimeout(() => {
        document.getElementById('nontechnical-section').classList.add('fade-in');
    }, 10);

    document.getElementById('technical-section').style.display = 'none';
    document.getElementById('technical-section').classList.remove('fade-in');
}

// 4. LinkedIn App Redirection Logic
document.addEventListener('click', (e) => {
    const linkedinLink = e.target.closest('.linkedin-link');
    if (linkedinLink) {
        e.preventDefault();
        const webUrl = linkedinLink.href;
        const slug = "department-of-mechanical-engineering-nec-9b1a105b";
        const appUrl = `linkedin://in/${slug}`;

        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        if (isMobile) {
            // Attempt to open the app
            window.location.href = appUrl;

            // Fallback to web if app doesn't open in 500ms
            setTimeout(() => {
                window.open(webUrl, '_blank');
            }, 500);
        } else {
            // Deskstop - open in new tab
            window.open(webUrl, '_blank');
        }
    }
});
