// Voz do Fato - JavaScript Functionality - MENU HAMBÚRGUER CORRIGIDO

// Theme toggle functionality
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    const currentTheme = body.getAttribute('data-theme');
    
    if (currentTheme === 'light') {
        body.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀';
    } else {
        body.setAttribute('data-theme', 'light');
        themeIcon.textContent = '🌙';
    }
}

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({ 
        top: 0, 
        behavior: 'smooth' 
    });
}

// Show/hide scroll to top button
function handleScrollButton() {
    const scrollButton = document.getElementById('scroll-top');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 300) {
        scrollButton.classList.add('visible');
    } else {
        scrollButton.classList.remove('visible');
    }
}

// Update date only
function updateDateTime() {
    const now = new Date();
    const dateOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    
    document.getElementById('current-date').textContent = 
        now.toLocaleDateString('pt-BR', dateOptions);
}

// Search functionality
function performSearch() {
    const searchTerm = document.getElementById('search-input').value;
    if (searchTerm.trim()) {
        alert(`Busca realizada por: "${searchTerm}"\n\nEm um site real, isso redirecionaria para uma página de resultados.`);
    } else {
        alert('Digite algo para buscar!');
    }
}

// Show different sections
function showSection(section) {
    const content = document.getElementById('news-content');
    const sectionTitles = {
        'home': 'Últimas Notícias',
        'police': 'Notícias Policiais',
        'sports': 'Esportes',
        'politics': 'Política',
        'economy': 'Economia',
        'technology': 'Tecnologia',
        'jobs': 'Empregos',
        'contact': 'Contato'
    };

    let newsHTML = `<h2 class="section-title">${sectionTitles[section] || 'Seção'}</h2>`;

    if (section === 'contact') {
        newsHTML += `
            <div style="background: var(--bg-secondary); padding: 30px; border-radius: 10px; margin-bottom: 20px; border: 1px solid var(--border-color);">
                <h3 style="color: #1e40af; margin-bottom: 20px;">Entre em Contato</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;" class="contact-form-grid">
                    <div>
                        <h4 style="margin-bottom: 10px;">📧 E-mail</h4>
                        <p>contato@vozdofato.com</p>
                        <p>redacao@vozdofato.com</p>
                        
                        <h4 style="margin: 20px 0 10px 0;">📱 Telefone</h4>
                        <p>(17) 3000-0000</p>
                        
                        <h4 style="margin: 20px 0 10px 0;">📍 Endereço</h4>
                        <p>Rua Principal, 123<br>Centro - Olímpia/SP<br>CEP: 15400-000</p>
                    </div>
                    <div>
                        <h4 style="margin-bottom: 15px;">Envie sua mensagem:</h4>
                        <form onsubmit="sendMessage(event)">
                            <input type="text" placeholder="Seu nome" required style="width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid var(--border-color); border-radius: 5px; background: var(--bg-secondary); color: var(--text-primary);">
                            <input type="email" placeholder="Seu e-mail" required style="width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid var(--border-color); border-radius: 5px; background: var(--bg-secondary); color: var(--text-primary);">
                            <textarea placeholder="Sua mensagem" required style="width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid var(--border-color); border-radius: 5px; height: 100px; resize: vertical; background: var(--bg-secondary); color: var(--text-primary);"></textarea>
                            <button type="submit" style="background: #ef4444; color: white; border: none; padding: 12px 24px; border-radius: 5px; cursor: pointer; font-weight: bold;">Enviar Mensagem</button>
                        </form>
                    </div>
                </div>
            </div>
        `;
    } else {
        newsHTML += `
            <div class="news-item">
                <div class="news-thumb">
                    <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='150' height='100' viewBox='0 0 150 100'><rect width='150' height='100' fill='%23e5e7eb'/><text x='75' y='50' text-anchor='middle' font-size='10' fill='%23374151'>${section}</text></svg>" alt="Notícia">
                </div>
                <div class="news-content">
                    <h3>Notícias da seção ${sectionTitles[section]}</h3>
                    <p class="news-excerpt">Conteúdo específico desta seção seria carregado dinamicamente em um sistema real...</p>
                    <div class="news-meta">
                        <span>📍 Região</span>
                        <span>🕘 Recente</span>
                        <span>👁 Em tempo real</span>
                    </div>
                </div>
            </div>
        `;
    }

    content.innerHTML = newsHTML;
}

// Show city specific news
function showCity(city) {
    const content = document.getElementById('news-content');
    const cityNames = {
        'olimpia': 'Olímpia',
        'altair': 'Altair', 
        'guaraci': 'Guaraci',
        'barretos': 'Barretos',
        'severinia': 'Severínia',
        'bebedouro': 'Bebedouro'
    };

    const cityNews = {
        'olimpia': [
            'Prefeitura inaugura nova praça no centro',
            'Hospital municipal recebe novos equipamentos',
            'Feira de artesanato acontece neste fim de semana'
        ],
        'barretos': [
            'Festa do Peão movimenta economia local',
            'Nova rodoviária será construída',
            'Campanha de doação de sangue supera meta'
        ]
    };

    let newsHTML = `<h2 class="section-title">Notícias de ${cityNames[city]}</h2>`;
    
    const newsArray = cityNews[city] || [`Últimas notícias de ${cityNames[city]}`, `Acontecimentos recentes em ${cityNames[city]}`];
    
    newsArray.forEach((title, index) => {
        newsHTML += `
            <div class="news-item">
                <div class="news-thumb">
                    <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='150' height='100' viewBox='0 0 150 100'><rect width='150' height='100' fill='%23dbeafe'/><text x='75' y='50' text-anchor='middle' font-size='10' fill='%231e40af'>${cityNames[city]}</text></svg>" alt="Notícia">
                </div>
                <div class="news-content">
                    <h3>${title}</h3>
                    <p class="news-excerpt">Detalhes sobre esta notícia específica de ${cityNames[city]} seriam carregados dinamicamente...</p>
                    <div class="news-meta">
                        <span>📍 ${cityNames[city]}</span>
                        <span>🕘 Há ${index + 1} hora${index > 0 ? 's' : ''}</span>
                        <span>👁 ${Math.floor(Math.random() * 500) + 100} visualizações</span>
                    </div>
                </div>
            </div>
        `;
    });

    content.innerHTML = newsHTML;
}

// CORREÇÃO PRINCIPAL: Mobile menu functions com ícone X funcionando
function toggleMobileMenu() {
    const mobileNavMenu = document.getElementById('mobile-nav-menu');
    const searchBox = document.getElementById('search-box');
    const hamburgerIcon = document.querySelector('.hamburger-icon');
    const isActive = mobileNavMenu.classList.contains('active');
    
    if (isActive) {
        // Close menu
        mobileNavMenu.classList.remove('active');
        hamburgerIcon.textContent = '☰'; // Volta para hamburger
        
        // Show search box again
        if (window.innerWidth <= 768) {
            searchBox.style.display = 'flex';
        }
    } else {
        // Open menu
        mobileNavMenu.classList.add('active');
        hamburgerIcon.textContent = '✖'; // Muda para X
        
        // Hide search box
        searchBox.style.display = 'none';
    }
}

function closeMobileMenu() {
    const mobileNavMenu = document.getElementById('mobile-nav-menu');
    const searchBox = document.getElementById('search-box');
    const hamburgerIcon = document.querySelector('.hamburger-icon');
    
    mobileNavMenu.classList.remove('active');
    hamburgerIcon.textContent = '☰'; // Volta para hamburger
    
    // Show search box again if on mobile
    if (window.innerWidth <= 768) {
        searchBox.style.display = 'flex';
    }
    
    // Reset all dropdowns
    document.querySelectorAll('.mobile-nav-menu li').forEach(li => {
        li.classList.remove('active');
        const arrow = li.querySelector('.dropdown-arrow');
        if (arrow) arrow.textContent = '▼';
    });
}

// Função toggleDropdown melhorada
function toggleDropdown(element) {
    const dropdown = element.querySelector('.dropdown');
    
    // Se o elemento tiver a classe dropdown, ele é um item de menu que precisa de toggle
    if (dropdown) {
        // Fecha todos os outros dropdowns
        document.querySelectorAll('.mobile-nav-menu li').forEach(li => {
            if (li !== element && li.classList.contains('active')) {
                li.classList.remove('active');
                const otherArrow = li.querySelector('.dropdown-arrow');
                if (otherArrow) {
                    otherArrow.textContent = '▼';
                }
            }
        });

        // Alterna a classe 'active' no elemento clicado
        element.classList.toggle('active');

        // Alterna a seta
        const arrow = element.querySelector('.dropdown-arrow');
        if (arrow) {
            arrow.textContent = element.classList.contains('active') ? '▲' : '▼';
        }
    }
}

// Send contact message
function sendMessage(event) {
    event.preventDefault();
    alert('Mensagem enviada com sucesso!\n\nEntraremos em contato em breve.');
    event.target.reset();
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    // Add touch class for better mobile styling
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
    
    // Search on Enter key
    document.getElementById('search-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Click effects
    document.addEventListener('click', function(e) {
        if (e.target.closest('.news-item h3')) {
            const title = e.target.textContent || e.target.closest('h3').textContent;
            alert(`Abrindo notícia: "${title}"\n\nEm um site real, isso abriria a página completa da notícia.`);
        }
        
        if (e.target.closest('.most-read-content h4')) {
            const title = e.target.textContent || e.target.closest('h4').textContent;
            alert(`Abrindo notícia mais lida: "${title}"\n\nEm um site real, isso abriria a página completa da notícia.`);
        }
        
        // Close mobile menu when clicking outside
        const mobileNavMenu = document.getElementById('mobile-nav-menu');
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const searchBox = document.getElementById('search-box');
        const hamburgerIcon = document.querySelector('.hamburger-icon');
        
        if (mobileNavMenu && !mobileNavMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            mobileNavMenu.classList.remove('active');
            hamburgerIcon.textContent = '☰'; // Volta para hamburger
            
            // Show search box again if on mobile
            if (window.innerWidth <= 768) {
                searchBox.style.display = 'flex';
            }
            
            // Reset dropdowns
            document.querySelectorAll('.mobile-nav-menu li').forEach(li => {
                li.classList.remove('active');
                const arrow = li.querySelector('.dropdown-arrow');
                if (arrow) arrow.textContent = '▼';
            });
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        const mobileNavMenu = document.getElementById('mobile-nav-menu');
        const searchBox = document.getElementById('search-box');
        const hamburgerIcon = document.querySelector('.hamburger-icon');
        
        if (window.innerWidth > 768) {
            // Desktop - ensure mobile menu is closed and search is visible
            mobileNavMenu.classList.remove('active');
            hamburgerIcon.textContent = '☰'; // Reset para hamburger
            searchBox.style.display = 'flex';
            
            // Reset dropdowns
            document.querySelectorAll('.mobile-nav-menu li').forEach(li => {
                li.classList.remove('active');
                const arrow = li.querySelector('.dropdown-arrow');
                if (arrow) arrow.textContent = '▼';
            });
        } else {
            // Mobile - ensure search is visible if menu is closed
            if (!mobileNavMenu.classList.contains('active')) {
                searchBox.style.display = 'flex';
                hamburgerIcon.textContent = '☰'; // Hamburger quando fechado
            }
        }
    });

    // Handle scroll events
    window.addEventListener('scroll', handleScrollButton);
    
    console.log('Voz do Fato carregado com sucesso!');
});

// Mobile viewport height fix
function setViewportHeight() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

// Initialize viewport height
setViewportHeight();
window.addEventListener('resize', setViewportHeight);
window.addEventListener('orientationchange', function() {
    setTimeout(setViewportHeight, 100);
});

// --- Lógica para o tocador de áudio minimalista ---

document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('radio-player');
    const playButton = document.querySelector('.minimal-player .play');
    const progressBar = document.querySelector('.minimal-player .progress-bar');
    const progress = document.querySelector('.minimal-player .progress');
    const timeDisplay = document.querySelector('.minimal-player .time');

    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // Play/Pause
    playButton.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            playButton.classList.add('playing');
        } else {
            audio.pause();
            playButton.classList.remove('playing');
        }
    });

    // Atualiza a barra de progresso e o tempo
    audio.addEventListener('timeupdate', () => {
        if (!isNaN(audio.duration)) {
            const percentage = (audio.currentTime / audio.duration) * 100;
            progress.style.width = `${percentage}%`;
            timeDisplay.textContent = formatTime(audio.currentTime);
        }
    });

    // Clica na barra para pular para uma parte do áudio
    progressBar.addEventListener('click', (e) => {
        if (!isNaN(audio.duration)) {
            const rect = progressBar.getBoundingClientRect();
            const clickPosition = (e.clientX - rect.left) / rect.width;
            audio.currentTime = audio.duration * clickPosition;
        }
    });

    // Quando o áudio terminar, reseta o player
    audio.addEventListener('ended', () => {
        playButton.classList.remove('playing');
        progress.style.width = '0%';
        timeDisplay.textContent = '0:00';
    });

    // Quando o áudio carregar, mostra a duração total
    audio.addEventListener('loadedmetadata', () => {
        if (!isNaN(audio.duration)) {
            const totalTime = formatTime(audio.duration);
            timeDisplay.textContent = `0:00 / ${totalTime}`;
        }
    });
});

// --- Modern Radio Player ---
document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('radio-player');
    const playPauseBtn = document.getElementById('play-pause-btn');

    if (audio && playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                playPauseBtn.textContent = '⏸'; // pause
            } else {
                audio.pause();
                playPauseBtn.textContent = '▶'; // play
            }
        });
    }
});