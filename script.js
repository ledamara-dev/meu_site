document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // 2. Pricing Plan Selection -> Form
    const planButtons = document.querySelectorAll('.btn-select');
    const selectForm = document.getElementById('plano');

    planButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Let the default anchor click happen to scroll, but we set the value
            const planName = e.target.getAttribute('data-plan');
            if (selectForm && planName) {
                selectForm.value = planName;
                // Highlight the form briefly to show it was selected
                selectForm.style.transition = 'box-shadow 0.3s ease';
                selectForm.style.boxShadow = '0 0 15px #E67E22';
                setTimeout(() => {
                    selectForm.style.boxShadow = 'none';
                }, 1500);
            }
        });
    });

    // 3. Navbar Glass Effect on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 5%';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            navbar.style.padding = '1rem 5%';
            navbar.style.background = 'rgba(255, 255, 255, 0.85)';
        }
    });

    // 4. Form Submission Simulation (Hackathon Demo)
    const form = document.getElementById('leadForm');
    const feedbackMsg = document.getElementById('formFeedback');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nome = document.getElementById('nome').value;
            const whatsapp = document.getElementById('whatsapp').value;
            const plano = document.getElementById('plano').value;

            // Simulate sending to backend / WhatsApp API
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Enviando...';
            btn.disabled = true;

            setTimeout(() => {
                feedbackMsg.innerText = `Pronto, ${nome}! Nossa equipe vai te chamar no WhatsApp em breve para fechar o ${plano}.`;
                feedbackMsg.className = 'feedback-msg success';
                
                // Reset form
                form.reset();
                btn.innerText = originalText;
                btn.disabled = false;
                
                // Remove message after 5 seconds
                setTimeout(() => {
                    feedbackMsg.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }

    // 5. Background Sound Toggle & Welcome Screen
    const bgMusic = document.getElementById('bgMusic');
    const soundToggle = document.getElementById('soundToggle');
    const welcomeScreen = document.getElementById('welcomeScreen');
    const btnStartTrip = document.getElementById('btnStartTrip');

    if (btnStartTrip && welcomeScreen && bgMusic && soundToggle) {
        
        // Quando o usuário clicar no botão de entrada
        btnStartTrip.addEventListener('click', () => {
            // Esconde a tela de entrada suavemente
            welcomeScreen.classList.add('hidden');
            
            // Inicia a música com segurança
            bgMusic.play();
            soundToggle.innerText = '🔊';
            soundToggle.classList.remove('muted');
        });
        
        // Controle manual do som durante a navegação
        soundToggle.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play();
                soundToggle.innerText = '🔊';
                soundToggle.classList.remove('muted');
            } else {
                bgMusic.pause();
                soundToggle.innerText = '🔇';
                soundToggle.classList.add('muted');
            }
        });
    }
});
