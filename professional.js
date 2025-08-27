// Voz do Fato - Professional Features Enhancement
// Este arquivo adiciona funcionalidades profissionais sem alterar o código existente

// Sistema de SEO dinâmico
class SEOManager {
    static updatePageSEO(title, description, keywords, image = null) {
        // Atualiza título da página
        document.title = `${title} - Voz do Fato`;
        
        // Atualiza ou cria meta tags
        this.updateMetaTag('description', description);
        this.updateMetaTag('keywords', keywords);
        
        // Open Graph tags para redes sociais
        this.updateMetaTag('og:title', title, 'property');
        this.updateMetaTag('og:description', description, 'property');
        this.updateMetaTag('og:type', 'article', 'property');
        this.updateMetaTag('og:site_name', 'Voz do Fato', 'property');
        
        if (image) {
            this.updateMetaTag('og:image', image, 'property');
        }
        
        // Twitter Cards
        this.updateMetaTag('twitter:card', 'summary_large_image', 'name');
        this.updateMetaTag('twitter:title', title, 'name');
        this.updateMetaTag('twitter:description', description, 'name');
        
        // Canonical URL
        this.updateLinkTag('canonical', window.location.href);
    }
    
    static updateMetaTag(name, content, attribute = 'name') {
        let meta = document.querySelector(`meta[${attribute}="${name}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute(attribute, name);
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
    }
    
    static updateLinkTag(rel, href) {
        let link = document.querySelector(`link[rel="${rel}"]`);
        if (!link) {
            link = document.createElement('link');
            link.setAttribute('rel', rel);
            document.head.appendChild(link);
        }
        link.setAttribute('href', href);
    }
}

// Sistema de Analytics profissional
class AnalyticsManager {
    constructor() {
        this.sessionStart = Date.now();
        this.pageViews = 0;
        this.interactions = [];
        this.init();
    }
    
    init() {
        this.trackPageView();
        this.setupInteractionTracking();
        this.setupTimeTracking();
    }
    
    trackPageView() {
        this.pageViews++;
        const data = {
            type: 'pageview',
            url: window.location.href,
            timestamp: Date.now(),
            referrer: document.referrer || 'direct',
            userAgent: navigator.userAgent,
            screenSize: `${window.screen.width}x${window.screen.height}`,
            viewportSize: `${window.innerWidth}x${window.innerHeight}`
        };
        
        this.sendAnalytics(data);
        console.log('📊 Page view tracked:', data);
    }
    
    trackInteraction(element, action, value = null) {
        const data = {
            type: 'interaction',
            element: element,
            action: action,
            value: value,
            timestamp: Date.now(),
            url: window.location.href
        };
        
        this.interactions.push(data);
        this.sendAnalytics(data);
        console.log('🎯 Interaction tracked:', data);
    }
    
    setupInteractionTracking() {
        // Track clicks em notícias
        document.addEventListener('click', (e) => {
            if (e.target.closest('.news-item h3')) {
                this.trackInteraction('news-headline', 'click', e.target.textContent);
            }
            
            if (e.target.closest('.most-read-item')) {
                this.trackInteraction('most-read', 'click', e.target.textContent);
            }
            
            if (e.target.closest('.nav-menu a') || e.target.closest('.mobile-nav-menu a')) {
                this.trackInteraction('navigation', 'click', e.target.textContent);
            }
            
            if (e.target.closest('.social-links a')) {
                this.trackInteraction('social-media', 'click', e.target.title || e.target.textContent);
            }
        });
        
        // Track searches
        const originalPerformSearch = window.performSearch;
        window.performSearch = () => {
            const searchTerm = document.getElementById('search-input').value;
            this.trackInteraction('search', 'perform', searchTerm);
            originalPerformSearch();
        };
    }
    
    setupTimeTracking() {
        // Track tempo na página
        let timeOnPage = 0;
        const interval = setInterval(() => {
            timeOnPage += 10;
            if (timeOnPage % 300 === 0) { // A cada 30 segundos
                this.trackInteraction('engagement', 'time-spent', timeOnPage);
            }
        }, 1000);
        
        // Cleanup quando sair da página
        window.addEventListener('beforeunload', () => {
            clearInterval(interval);
            this.trackInteraction('session', 'end', timeOnPage);
        });
    }
    
    sendAnalytics(data) {
        // Em produção, enviaria para Google Analytics, Mixpanel, etc.
        // Por enquanto, salva localmente para demonstração
        const analytics = JSON.parse(localStorage.getItem('vozdofato_analytics') || '[]');
        analytics.push(data);
        
        // Manter apenas os últimos 100 registros para demonstração
        if (analytics.length > 100) {
            analytics.splice(0, analytics.length - 100);
        }
        
        localStorage.setItem('vozdofato_analytics', JSON.stringify(analytics));
    }
    
    getAnalyticsReport() {
        const analytics = JSON.parse(localStorage.getItem('vozdofato_analytics') || '[]');
        const today = new Date().toDateString();
        const todayData = analytics.filter(item => 
            new Date(item.timestamp).toDateString() === today
        );
        
        return {
            total: analytics.length,
            today: todayData.length,
            pageViews: analytics.filter(item => item.type === 'pageview').length,
            interactions: analytics.filter(item => item.type === 'interaction').length,
            topPages: this.getTopItems(analytics, 'url'),
            topInteractions: this.getTopItems(analytics.filter(item => item.type === 'interaction'), 'element')
        };
    }
    
    getTopItems(data, field) {
        const counts = {};
        data.forEach(item => {
            const value = item[field];
            counts[value] = (counts[value] || 0) + 1;
        });
        
        return Object.entries(counts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([item, count]) => ({ item, count }));
    }
}

// Sistema de Newsletter profissional
class NewsletterManager {
    static async subscribe(email, name = '') {
        // Validação de email
        if (!this.validateEmail(email)) {
            throw new Error('Email inválido');
        }
        
        // Simula envio para servidor
        const subscriber = {
            email: email,
            name: name,
            subscribeDate: new Date().toISOString(),
            confirmed: false,
            id: this.generateId()
        };
        
        // Salva localmente (em produção seria enviado para API)
        const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
        
        // Verifica se já está inscrito
        if (subscribers.find(sub => sub.email === email)) {
            throw new Error('Este email já está cadastrado');
        }
        
        subscribers.push(subscriber);
        localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
        
        // Simula envio de email de confirmação
        console.log('📧 Email de confirmação enviado para:', email);
        
        return subscriber;
    }
    
    static validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    static getSubscribers() {
        return JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
    }
}

// Sistema de Comentários
class CommentSystem {
    constructor() {
        this.comments = JSON.parse(localStorage.getItem('news_comments') || '{}');
    }
    
    addComment(newsId, comment) {
        if (!this.comments[newsId]) {
            this.comments[newsId] = [];
        }
        
        const newComment = {
            id: Date.now(),
            author: comment.author || 'Anônimo',
            email: comment.email || '',
            content: comment.content,
            timestamp: new Date().toISOString(),
            approved: true // Em produção, seria false até moderação
        };
        
        this.comments[newsId].push(newComment);
        this.saveComments();
        
        return newComment;
    }
    
    getComments(newsId) {
        return this.comments[newsId] || [];
    }
    
    saveComments() {
        localStorage.setItem('news_comments', JSON.stringify(this.comments));
    }
    
    renderComments(newsId, container) {
        const comments = this.getComments(newsId);
        const commentsHtml = comments.map(comment => `
            <div class="comment-item">
                <div class="comment-header">
                    <strong>${comment.author}</strong>
                    <span class="comment-date">${new Date(comment.timestamp).toLocaleString('pt-BR')}</span>
                </div>
                <div class="comment-content">${comment.content}</div>
            </div>
        `).join('');
        
        container.innerHTML = `
            <div class="comments-section">
                <h4>Comentários (${comments.length})</h4>
                <div class="comments-list">${commentsHtml}</div>
                <form class="comment-form" onsubmit="handleCommentSubmit(event, '${newsId}')">
                    <input type="text" placeholder="Seu nome" required>
                    <input type="email" placeholder="Seu email" required>
                    <textarea placeholder="Seu comentário" required></textarea>
                    <button type="submit">Enviar Comentário</button>
                </form>
            </div>
        `;
    }
}

// Sistema de Breadcrumbs
class BreadcrumbManager {
    static generate(path) {
        const breadcrumbs = [{ name: 'Início', url: '#' }];
        
        if (path.section) {
            breadcrumbs.push({ 
                name: this.getSectionName(path.section), 
                url: `#${path.section}` 
            });
        }
        
        if (path.city) {
            breadcrumbs.push({ 
                name: path.city, 
                url: `#city-${path.city}` 
            });
        }
        
        if (path.article) {
            breadcrumbs.push({ 
                name: path.article, 
                url: null 
            });
        }
        
        return breadcrumbs;
    }
    
    static getSectionName(section) {
        const sections = {
            'police': 'Polícia',
            'sports': 'Esportes',
            'politics': 'Política',
            'economy': 'Economia',
            'technology': 'Tecnologia',
            'jobs': 'Empregos',
            'contact': 'Contato'
        };
        return sections[section] || section;
    }
    
    static render(breadcrumbs, container) {
        const breadcrumbHtml = breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            if (isLast || !crumb.url) {
                return `<span class="breadcrumb-current">${crumb.name}</span>`;
            }
            return `<a href="${crumb.url}" class="breadcrumb-link">${crumb.name}</a>`;
        }).join(' <span class="breadcrumb-separator">›</span> ');
        
        container.innerHTML = `<div class="breadcrumbs">${breadcrumbHtml}</div>`;
    }
}

// Sistema de Cache inteligente
class CacheManager {
    constructor() {
        this.cache = new Map();
        this.maxAge = 5 * 60 * 1000; // 5 minutos
    }
    
    set(key, data) {
        this.cache.set(key, {
            data: data,
            timestamp: Date.now()
        });
    }
    
    get(key) {
        const item = this.cache.get(key);
        if (!item) return null;
        
        if (Date.now() - item.timestamp > this.maxAge) {
            this.cache.delete(key);
            return null;
        }
        
        return item.data;
    }
    
    clear() {
        this.cache.clear();
    }
}

// Sistema de Loading profissional
class LoadingManager {
    static show(message = 'Carregando...') {
        const existing = document.querySelector('.professional-loader');
        if (existing) return;
        
        const loader = document.createElement('div');
        loader.className = 'professional-loader';
        loader.innerHTML = `
            <div class="loader-backdrop">
                <div class="loader-content">
                    <div class="spinner"></div>
                    <p>${message}</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(loader);
        document.body.classList.add('loading');
    }
    
    static hide() {
        const loader = document.querySelector('.professional-loader');
        if (loader) {
            loader.remove();
            document.body.classList.remove('loading');
        }
    }
}

// Sistema de Notificações Toast
class ToastManager {
    static show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <span class="toast-icon">${this.getIcon(type)}</span>
                <span class="toast-message">${message}</span>
                <button class="toast-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        const container = document.querySelector('.toast-container') || this.createContainer();
        container.appendChild(toast);
        
        // Auto remove
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, duration);
        
        // Animate in
        setTimeout(() => toast.classList.add('toast-show'), 100);
    }
    
    static getIcon(type) {
        const icons = {
            'success': '✓',
            'error': '✗',
            'warning': '⚠',
            'info': 'ℹ'
        };
        return icons[type] || icons.info;
    }
    
    static createContainer() {
        const container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    }
}

// Inicialização dos sistemas profissionais
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa Analytics
    window.analytics = new AnalyticsManager();
    
    // Inicializa Sistema de Comentários
    window.commentSystem = new CommentSystem();
    
    // Inicializa Cache
    window.cacheManager = new CacheManager();
    
    // Atualiza SEO da página inicial
    SEOManager.updatePageSEO(
        'Voz do Fato - Notícias da sua região',
        'Portal de notícias com informações atualizadas de Olímpia, Barretos, Guaraci e região. Polícia, esportes, política, economia e muito mais.',
        'notícias, Olímpia, Barretos, Guaraci, portal de notícias, região'
    );
    
    // Melhora o sistema de Newsletter existente
    const originalNewsletterButton = document.querySelector('.widget button[onclick*="alert"]');
    if (originalNewsletterButton) {
        originalNewsletterButton.onclick = async function() {
            const emailInput = this.parentElement.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (!email) {
                ToastManager.show('Digite seu email', 'warning');
                return;
            }
            
            LoadingManager.show('Inscrevendo...');
            
            try {
                await NewsletterManager.subscribe(email);
                ToastManager.show('Inscrição realizada com sucesso!', 'success');
                emailInput.value = '';
            } catch (error) {
                ToastManager.show(error.message, 'error');
            } finally {
                LoadingManager.hide();
            }
        };
    }
    
    // Adiciona controle de qualidade das imagens
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="150" height="100" viewBox="0 0 150 100"><rect width="150" height="100" fill="%23f3f4f6"/><text x="75" y="50" text-anchor="middle" font-size="12" fill="%236b7280">Imagem não encontrada</text></svg>';
        });
        
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
    });
    
    // Sistema de lazy loading para melhor performance
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    console.log('🚀 Sistemas profissionais inicializados com sucesso!');
});

// Funções globais para compatibilidade
window.handleCommentSubmit = function(event, newsId) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const comment = {
        author: formData.get('name') || form.querySelector('input[type="text"]').value,
        email: formData.get('email') || form.querySelector('input[type="email"]').value,
        content: formData.get('content') || form.querySelector('textarea').value
    };
    
    try {
        window.commentSystem.addComment(newsId, comment);
        ToastManager.show('Comentário adicionado com sucesso!', 'success');
        form.reset();
        
        // Re-render comments
        const container = form.closest('.comments-section').parentElement;
        window.commentSystem.renderComments(newsId, container);
    } catch (error) {
        ToastManager.show('Erro ao adicionar comentário', 'error');
    }
};

// Função para mostrar relatório de analytics (para administradores)
window.showAnalyticsReport = function() {
    const report = window.analytics.getAnalyticsReport();
    console.log('📈 Relatório de Analytics:', report);
    
    alert(`Relatório de Analytics:
    
Total de eventos: ${report.total}
Eventos hoje: ${report.today}
Page views: ${report.pageViews}
Interações: ${report.interactions}

Top páginas:
${report.topPages.map(p => `${p.item}: ${p.count}`).join('\n')}

Top interações:
${report.topInteractions.map(i => `${i.item}: ${i.count}`).join('\n')}`);
};