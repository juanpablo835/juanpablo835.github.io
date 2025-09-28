// ===== CELULARES R-Z - JAVASCRIPT OPTIMIZADO =====

// Forzar modo oscuro permanente
document.addEventListener('DOMContentLoaded', function() {
    // Aplicar modo oscuro inmediatamente
    document.body.classList.add('dark-mode');
    localStorage.setItem('darkMode', 'true');
    
    // Ocultar el botón de cambio de tema
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.style.display = 'none';
    }
    
    // Inicializar todas las funcionalidades
    initEnhancedFeatures();
    
    console.log('Celulares R-Z - Sitio completamente optimizado');
});

// Inicializar todas las funcionalidades mejoradas
function initEnhancedFeatures() {
    setupScrollAnimations();
    setupMobileNavigation();
    setupSmoothScrolling();
    setupForms();
    setupLazyLoading();
    setupTouchOptimizations();
    preventInputZoom();
    setupExploreButton();
    setupNewsletterSubscription();
    applyGlassEffects();
    setupModalAnimations();
}

// 1. Observer para animaciones al hacer scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    entry.target.classList.add('visible');
                });
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// 2. Menú hamburguesa para móviles - MEJORADO
function setupMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const isActive = hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = isActive ? 'hidden' : '';
            
            // Efecto de sonido táctil (opcional)
            if (isActive) {
                hamburger.style.transform = 'scale(0.95)';
                setTimeout(() => hamburger.style.transform = '', 150);
            }
        });

        // Cerrar menú al hacer clic en enlaces
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });

        // Cerrar menú al tocar fuera
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && 
                !navMenu.contains(e.target) && 
                !hamburger.contains(e.target)) {
                closeMobileMenu();
            }
        });

        // Cerrar menú al cambiar orientación
        window.addEventListener('orientationchange', () => {
            setTimeout(closeMobileMenu, 300);
        });
    }
}

function closeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// 3. Scroll suave mejorado
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header')?.offsetHeight || 80;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                closeMobileMenu();
            }
        });
    });
}

// 4. Botón Explorar Productos que lleva al video del iPhone
function setupExploreButton() {
    const exploreBtn = document.querySelector('.hero .btn.pulse');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const iphoneVideo = document.getElementById('video-promocional-iphone');
            if (iphoneVideo) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = iphoneVideo.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Efecto visual de click
                this.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    this.style.animation = 'pulse 2s infinite';
                }, 500);
            }
        });
    }
}

// 5. Configurar formularios
function setupForms() {
    // Formulario de valoración
    document.getElementById('valuation-form')?.addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmission(this, 'valoración');
    });

    // Formulario de contacto
    document.getElementById('contactForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmission(this, 'contacto');
    });

    // Formulario de consulta
    document.getElementById('consultForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmission(this, 'consulta');
        closeModal('consultar');
    });
}

// 6. Manejar envío de formularios a WhatsApp
function handleFormSubmission(form, type) {
    const phoneNumber = "50243387324";
    let message = '';
    
    switch(type) {
        case 'valoración':
            const deviceModel = form.querySelector('input[type="text"]:nth-of-type(2)')?.value || 'No especificado';
            const condition = form.querySelector('select')?.value || 'No especificada';
            const name = form.querySelector('input[type="text"]:first-of-type')?.value || 'No especificado';
            const phone = form.querySelector('input[type="tel"]')?.value || 'No especificado';
            
            message = `Hola Celulares R-z, solicito una valoración para mi dispositivo:

📱 **Modelo:** ${deviceModel}
⚙️ **Condición:** ${condition}
👤 **Nombre:** ${name}
📞 **Teléfono:** ${phone}

¡Gracias!`;
            break;
            
        case 'contacto':
            const contactName = form.querySelector('#name')?.value || 'No especificado';
            const email = form.querySelector('#email')?.value || 'No especificado';
            const contactMessage = form.querySelector('#message')?.value || 'No especificado';
            
            message = `Hola Celulares R-z, nuevo mensaje de contacto:

👤 **Nombre:** ${contactName}
📧 **Email:** ${email}
💬 **Mensaje:** ${contactMessage}

¡Espero su respuesta!`;
            break;
            
        case 'consulta':
            const product = form.querySelector('#product-interest')?.value || 'No especificado';
            const consultName = form.querySelector('#consult-name')?.value || 'No especificado';
            const consultPhone = form.querySelector('#consult-phone')?.value || 'No especificado';
            const consultMessage = form.querySelector('#consult-message')?.value || 'No especificado';
            
            message = `Hola Celulares R-z, consulta sobre producto:

📱 **Producto de interés:** ${product}
👤 **Nombre:** ${consultName}
📞 **Teléfono:** ${consultPhone}
💬 **Mensaje:** ${consultMessage}

¿Podrían ayudarme con información?`;
            break;
    }
    
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Abrir WhatsApp
    window.open(whatsappURL, '_blank');
    
    // Mostrar confirmación
    showMobileNotification(`¡${type.charAt(0).toUpperCase() + type.slice(1)} enviada correctamente!`);
    
    // Resetear formulario
    form.reset();
}

// 7. Suscripción a Instagram (Newsletter)
function setupNewsletterSubscription() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            const instagramURL = 'https://www.instagram.com/rz.kxx/';
            
            // Redirigir a Instagram
            window.open(instagramURL, '_blank');
            
            // Mostrar confirmación
            showMobileNotification('¡Redirigiendo a Instagram! Síguenos para las mejores ofertas 💫', 'success');
            
            // Guardar email localmente (opcional)
            if (email) {
                localStorage.setItem('newsletter_subscriber', email);
                console.log('Suscriptor guardado:', email);
            }
            
            this.reset();
        });
    }
}

// 8. Efectos de vidrio dinámicos
function applyGlassEffects() {
    const glassElements = document.querySelectorAll('.product-card, .testimonial-card, .trade-form, .modal-content, .contact-item');
    
    glassElements.forEach(element => {
        element.classList.add('glass-effect');
    });
    
    // Efecto de iluminación con movimiento del mouse
    document.addEventListener('mousemove', function(e) {
        const glassElements = document.querySelectorAll('.glass-effect');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        glassElements.forEach(element => {
            element.style.setProperty('--mouse-x', x);
            element.style.setProperty('--mouse-y', y);
        });
    });
}

// 9. Sistema de notificaciones móviles
function showMobileNotification(message, type = 'success') {
    // Remover notificaciones existentes
    document.querySelectorAll('.mobile-notification').forEach(notification => {
        notification.remove();
    });
    
    const notification = document.createElement('div');
    notification.className = `mobile-notification ${type}`;
    
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'notificationSlideOut 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 3000);
}

// 10. Modal con animaciones
function setupModalAnimations() {
    // Cerrar modal al hacer clic fuera
    document.addEventListener('click', function(event) {
        const modal = document.getElementById('consultModal');
        if (event.target === modal) {
            closeModal('consultar');
        }
    });
}

function openModal(type, productName = '') {
    if (productName) {
        document.getElementById('product-interest').value = productName;
    }
    
    const modal = document.getElementById('consultModal');
    if (modal) {
        modal.style.display = 'flex';
        
        // Animar entrada
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modal.querySelector('.modal-content').style.transform = 'scale(1)';
        });
    }
}

function closeModal(type) {
    const modal = document.getElementById('consultModal');
    if (modal) {
        modal.style.opacity = '0';
        modal.querySelector('.modal-content').style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// 11. Lazy loading para imágenes
function setupLazyLoading() {
    const lazyImages = document.querySelectorAll('.lazy-load');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        lazyImages.forEach(img => img.classList.add('loaded'));
    }
}

// 12. Optimizaciones táctiles
function setupTouchOptimizations() {
    const touchElements = document.querySelectorAll('.btn, .social-icon, .nav-link');
    
    touchElements.forEach(element => {
        element.style.webkitTapHighlightColor = 'transparent';
        
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
            this.style.transition = 'transform 0.1s ease';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        });
        
        element.addEventListener('touchcancel', function() {
            this.style.transform = '';
        });
    });
}

// 13. Prevenir zoom en inputs (iOS)
function preventInputZoom() {
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        const inputs = document.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                const viewport = document.querySelector('meta[name="viewport"]');
                if (viewport) {
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
                }
            });
            
            input.addEventListener('blur', function() {
                const viewport = document.querySelector('meta[name="viewport"]');
                if (viewport) {
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0');
                }
            });
        });
    }
}

// 14. Manejo de resize y orientación
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    }, 250);
});

window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
    }, 300);
});

// 15. Optimización de scroll
let scrollTimeout;
window.addEventListener('scroll', function() {
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(() => {
            scrollTimeout = null;
        }, 100);
    }
});

// 16. Prevenir comportamientos no deseados
document.addEventListener('touchstart', function(e) {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });

// 17. Efectos de sonido visuales
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn, .social-icon, .nav-link')) {
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);
    }
});

// 18. Inicialización completa
console.log('✅ JavaScript de Celulares R-Z cargado correctamente');
console.log('✨ Características activadas:');
console.log('   - Navegación móvil optimizada');
console.log('   - Efectos de vidrio dinámicos');
console.log('   - Formularios conectados a WhatsApp');
console.log('   - Scroll suave y animaciones');
console.log('   - Suscripción a Instagram');

// 19. Detectar características del navegador
if ('serviceWorker' in navigator) {
    console.log('🔧 Service Worker compatible');
}

if ('IntersectionObserver' in window) {
    console.log('👀 Intersection Observer activo');
}


























// ===== SISTEMA DE ACCESORIOS CON PESTAÑAS =====

function setupAccessoriesSystem() {
    // Variables globales
    let selectedBrand = '';
    let selectedAccessories = [];
    let selectedModel = '';

    // Elementos del DOM
    const sendBtn = document.getElementById('send-accessories-btn');
    const modelInput = document.getElementById('modelo-input');
    const brandCards = document.querySelectorAll('.brand-card');
    const accessoryCards = document.querySelectorAll('.accessory-card');
    const tabNavs = document.querySelectorAll('.tab-nav');
    const tabContents = document.querySelectorAll('.tab-content');
    const prevButton = document.querySelector('.tab-prev');

    // Inicializar sistema
    function initAccessoriesSystem() {
        setupTabsNavigation();
        setupBrandSelection();
        setupAccessorySelection();
        setupModelSelection();
        setupSendButton();
        
        console.log('✅ Sistema de accesorios con pestañas inicializado');
    }

    // Sistema de navegación por pestañas
    function setupTabsNavigation() {
        tabNavs.forEach(nav => {
            nav.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                switchTab(tabId);
            });
        });

        // Botón "Anterior"
        if (prevButton) {
            prevButton.addEventListener('click', function() {
                switchTab('step2');
            });
        }
    }

    function switchTab(tabId) {
        // Remover clase active de todas las pestañas y contenidos
        tabNavs.forEach(nav => nav.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Activar la pestaña seleccionada
        const selectedNav = document.querySelector(`.tab-nav[data-tab="${tabId}"]`);
        const selectedContent = document.getElementById(tabId);
        
        if (selectedNav && selectedContent) {
            selectedNav.classList.add('active');
            selectedContent.classList.add('active');
        }
    }

    function setupBrandSelection() {
        brandCards.forEach(card => {
            card.addEventListener('click', function() {
                // Remover selección anterior
                brandCards.forEach(c => c.classList.remove('selected'));
                
                // Seleccionar nueva marca
                this.classList.add('selected');
                selectedBrand = this.getAttribute('data-brand');
                
                // Auto-avanzar a la siguiente pestaña
                setTimeout(() => switchTab('step2'), 300);
                
                // Actualizar estado del botón
                updateSendButtonState();
                
                console.log('Marca seleccionada:', selectedBrand);
            });
        });
    }

    function setupAccessorySelection() {
        accessoryCards.forEach(card => {
            card.addEventListener('click', function() {
                const accessoryType = this.getAttribute('data-type');
                
                // Toggle selección
                this.classList.toggle('selected');
                
                if (this.classList.contains('selected')) {
                    if (!selectedAccessories.includes(accessoryType)) {
                        selectedAccessories.push(accessoryType);
                    }
                } else {
                    selectedAccessories = selectedAccessories.filter(
                        item => item !== accessoryType
                    );
                }
                
                // Auto-avanzar a la pestaña de modelo si hay selección
                if (selectedAccessories.length > 0) {
                    setTimeout(() => switchTab('step3'), 300);
                }
                
                // Actualizar estado del botón
                updateSendButtonState();
                
                console.log('Accesorios seleccionados:', selectedAccessories);
            });
        });
    }

    function setupModelSelection() {
        modelInput.addEventListener('input', function() {
            selectedModel = this.value.trim();
            updateSendButtonState();
            console.log('Modelo ingresado:', selectedModel);
        });

        // También validar al perder el foco
        modelInput.addEventListener('blur', function() {
            updateSendButtonState();
        });
    }

    function setupSendButton() {
        sendBtn.addEventListener('click', function() {
            if (sendBtn.disabled) return;
            sendWhatsAppOrder();
        });
    }

    function updateSendButtonState() {
        // Habilitar botón solo si hay marca, al menos un accesorio y modelo
        const hasBrand = selectedBrand !== '';
        const hasAccessories = selectedAccessories.length > 0;
        const hasModel = selectedModel.length > 0;
        
        sendBtn.disabled = !(hasBrand && hasAccessories && hasModel);
        
        if (!sendBtn.disabled) {
            sendBtn.classList.add('ready');
            sendBtn.style.opacity = '1';
            sendBtn.style.transform = 'translateY(0)';
        } else {
            sendBtn.classList.remove('ready');
            sendBtn.style.opacity = '0.7';
            sendBtn.style.transform = 'translateY(2px)';
        }
    }

    function sendWhatsAppOrder() {
        // Validar selecciones
        if (!selectedBrand || selectedAccessories.length === 0 || !selectedModel) {
            showNotification('Por favor, completa todos los pasos', 'error');
            return;
        }

        const phoneNumber = "50243387324";
        
        // Mapeo de marcas
        const brandMap = {
            'apple': 'Apple iPhone',
            'samsung': 'Samsung', 
            'xiaomi': 'Xiaomi',
            'huawei': 'Huawei',
            'otros': 'Otra Marca'
        };

        // Mapeo de accesorios
        const accessoryMap = {
            'estuche': '📱 Estuche/Funda',
            'vidrio': '🛡️ Vidrio Templado',
            'cargador': '⚡ Cargador Original',
            'audifonos': '🎧 Audífonos',
            'cable': '🔌 Cable USB',
            'powerbank': '🔋 Power Bank',
            'soporte': '🚗 Soporte para Auto',
            'inalambrico': '📶 Carga Inalámbrica'
        };

        const brandText = brandMap[selectedBrand] || selectedBrand;
        const modelText = selectedModel || 'No especificado';
        
        // Crear lista de accesorios
        const accessoriesList = selectedAccessories.map(acc => {
            return `• ${accessoryMap[acc] || acc}`;
        }).join('\n');

        // Mensaje optimizado
        const message = `¡Hola! Necesito información sobre accesorios:

🏷️ *Marca:* ${brandText}
📱 *Modelo:* ${modelText}

🛒 *Accesorios que necesito:*
${accessoriesList}

Por favor, envíenme precios y disponibilidad.

¡Gracias!`;

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        
        // Efecto de loading
        sendBtn.classList.add('btn-loading');
        sendBtn.disabled = true;
        
        // Abrir WhatsApp después de breve delay
        setTimeout(() => {
            window.open(whatsappURL, '_blank');
            
            // Restaurar botón después de 2 segundos
            setTimeout(() => {
                sendBtn.classList.remove('btn-loading');
                updateSendButtonState();
                
                // Mostrar confirmación
                showNotification('¡Pedido enviado por WhatsApp!', 'success');
                
                // Opcional: Resetear el formulario
                resetForm();
                
            }, 2000);
            
        }, 500);
    }

    function resetForm() {
        // Limpiar selecciones
        brandCards.forEach(c => c.classList.remove('selected'));
        accessoryCards.forEach(c => c.classList.remove('selected'));
        modelInput.value = '';
        
        // Resetear variables
        selectedBrand = '';
        selectedAccessories = [];
        selectedModel = '';
        
        // Volver a la primera pestaña
        setTimeout(() => switchTab('step1'), 1000);
        
        // Actualizar estado del botón
        updateSendButtonState();
    }

    function showNotification(message, type) {
        // Crear notificación temporal
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#25D366' : '#e74c3c'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            z-index: 1000;
            font-weight: 600;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            animation: slideInRight 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Inicializar el sistema
    initAccessoriesSystem();
}

// Agregar estilos CSS para las animaciones de notificación
const notificationStyles = `
@keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}
`;

// Injectar estilos
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Agregar al sistema principal
function initEnhancedFeatures() {
    setupScrollAnimations();
    setupMobileNavigation();
    setupSmoothScrolling();
    setupForms();
    setupLazyLoading();
    setupTouchOptimizations();
    preventInputZoom();
    setupExploreButton();
    setupNewsletterSubscription();
    applyGlassEffects();
    setupModalAnimations();
    setupAccessoriesSystem(); // ← SISTEMA CON PESTAÑAS
}