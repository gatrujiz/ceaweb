// Actualizar año del footer
(function () {
    var yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

// Navegación con scroll suave y estado activo
(function () {
    var navLinks = document.querySelectorAll('.main-nav .nav-list a[href^="#"]');
    var sectionIds = ['servicios', 'nosotros', 'herramientas', 'inscripciones', 'proposito', 'faq'];
    var headerOffset = 120;

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            var targetId = link.getAttribute('href').slice(1);
            var targetSection = document.getElementById(targetId);
            if (!targetSection) return;

            event.preventDefault();

            var targetTop = targetSection.offsetTop - headerOffset + 16;
            window.scrollTo({
                top: targetTop,
                behavior: 'smooth'
            });
            cerrarNavMobile();
        });
    });

    function cerrarNavMobile() {
        var nav = document.getElementById('main-nav');
        var toggle = document.getElementById('nav-toggle');
        if (nav && nav.classList.contains('nav-abierto')) {
            nav.classList.remove('nav-abierto');
            document.body.style.overflow = '';
            if (toggle) {
                toggle.setAttribute('aria-expanded', 'false');
                toggle.setAttribute('aria-label', 'Abrir menú');
            }
        }
    }

    var navToggle = document.getElementById('nav-toggle');
    var mainNav = document.getElementById('main-nav');
    if (navToggle && mainNav) {
        navToggle.addEventListener('click', function () {
            var abierto = mainNav.classList.toggle('nav-abierto');
            document.body.style.overflow = abierto ? 'hidden' : '';
            navToggle.setAttribute('aria-expanded', abierto ? 'true' : 'false');
            navToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
        });
        mainNav.addEventListener('click', function (e) {
            if (e.target === mainNav) cerrarNavMobile();
        });
    }

    function setActiveSection() {
        var current = null;
        var scrollPos = window.scrollY || window.pageYOffset;

        sectionIds.forEach(function (id) {
            var section = document.getElementById(id);
            if (!section) return;
            var sectionTop = section.offsetTop - headerOffset;
            var sectionBottom = sectionTop + section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                current = id;
            }
        });

        // Si estamos muy cerca del final de la página, forzar que "inscripciones" quede activa
        if (!current) {
            var nearBottom = (window.innerHeight + scrollPos) >= (document.documentElement.scrollHeight - 4);
            if (nearBottom) {
                current = sectionIds[sectionIds.length - 1];
            }
        }

        navLinks.forEach(function (link) {
            var href = link.getAttribute('href');
            if (href === '#' + current) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveSection, { passive: true });
    window.addEventListener('load', setActiveSection);
})();

// FAQ tipo acordeón
(function () {
    var faqHeaders = document.querySelectorAll('.faq-item-encabezado');
    if (!faqHeaders.length) return;

    faqHeaders.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var item = btn.closest('.faq-item');
            var body = item.querySelector('.faq-item-cuerpo');
            var isExpanded = btn.getAttribute('aria-expanded') === 'true';

            // Cerrar todos
            faqHeaders.forEach(function (otherBtn) {
                var otherItem = otherBtn.closest('.faq-item');
                var otherBody = otherItem.querySelector('.faq-item-cuerpo');
                otherBtn.setAttribute('aria-expanded', 'false');
                otherItem.classList.remove('faq-item--activo');
                if (otherBody) otherBody.hidden = true;
            });

            // Abrir el actual si estaba cerrado
            if (!isExpanded) {
                btn.setAttribute('aria-expanded', 'true');
                item.classList.add('faq-item--activo');
                if (body) body.hidden = false;
            }
        });
    });
})();

// Carrusel de cursos: infinito, 3 visibles (o 2/1 en pantallas pequeñas) con flechas
(function () {
    var wrapper = document.querySelector('.galeria-cursos-wrapper');
    if (!wrapper) return;

    var viewport = wrapper.querySelector('.galeria-cursos');
    var track = wrapper.querySelector('.galeria-cursos .rejilla-cursos');
    var btnPrev = wrapper.querySelector('.galeria-cursos-prev');
    var btnNext = wrapper.querySelector('.galeria-cursos-next');

    if (!viewport || !track || !btnPrev || !btnNext) return;

    var cards = wrapper.querySelectorAll('.galeria-cursos .tarjeta-curso');
    var originalCount = cards.length;
    if (originalCount === 0) return;

    // Duplicar tarjetas para loop infinito: [A2, B1, C1, Combo, A2, B1, C1, Combo]
    var i;
    for (i = 0; i < originalCount; i++) {
        track.appendChild(cards[i].cloneNode(true));
    }
    var totalCards = originalCount * 2;
    var currentIndex = 0;
    var gap = 20;
    var transitionDuration = 350;

    function getVisibleCount() {
        var w = window.innerWidth;
        if (w <= 768) return 1;
        if (w <= 900) return 2;
        return 3;
    }

    function getGapPx() {
        return window.innerWidth <= 768 ? 12 : (window.innerWidth <= 900 ? 16 : 20);
    }

    function setTransition(on) {
        track.style.transition = on ? 'transform ' + (transitionDuration / 1000) + 's ease-out' : 'none';
    }

    function updateCardWidth() {
        var visible = getVisibleCount();
        gap = getGapPx();
        var viewportWidth = viewport.offsetWidth;
        var cardWidthPx = (viewportWidth - (visible - 1) * gap) / visible;
        wrapper.style.setProperty('--galeria-card-width', cardWidthPx + 'px');
        return cardWidthPx;
    }

    function getStep() {
        var cardWidth = parseFloat(wrapper.style.getPropertyValue('--galeria-card-width')) || 280;
        return cardWidth + getGapPx();
    }

    function updateTrack(noTransition) {
        var step = getStep();
        var offset = -currentIndex * step;
        if (noTransition) setTransition(false);
        track.style.transform = 'translateX(' + offset + 'px)';
        if (noTransition) {
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    setTransition(true);
                });
            });
        }
    }

    // Carrusel infinito: flechas siempre activas
    function updateArrows() {
        btnPrev.disabled = false;
        btnNext.disabled = false;
        btnPrev.setAttribute('aria-hidden', 'false');
        btnNext.setAttribute('aria-hidden', 'false');
    }

    function onTransitionEnd() {
        // Al llegar a la copia del inicio (índice originalCount), saltar sin animación al inicio real
        if (currentIndex >= originalCount) {
            currentIndex = currentIndex % originalCount;
            setTransition(false);
            updateTrack(true);
        }
        track.removeEventListener('transitionend', onTransitionEnd);
    }

    function goPrev() {
        if (currentIndex === 0) {
            // Saltar al bloque duplicado (misma imagen) y luego animar a Combo
            currentIndex = originalCount;
            setTransition(false);
            updateTrack(true);
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    setTransition(true);
                    currentIndex = originalCount - 1;
                    updateTrack();
                });
            });
        } else {
            currentIndex--;
            updateTrack();
        }
        updateArrows();
    }

    function goNext() {
        currentIndex++;
        updateTrack();
        updateArrows();
        if (currentIndex >= originalCount) {
            track.addEventListener('transitionend', onTransitionEnd);
        }
    }

    function init() {
        updateCardWidth();
        setTransition(true);
        updateTrack();
        updateArrows();
    }

    btnPrev.addEventListener('click', goPrev);
    btnNext.addEventListener('click', goNext);

    window.addEventListener('load', init);
    window.addEventListener('resize', function () {
        updateCardWidth();
        var step = getStep();
        if (currentIndex >= originalCount) {
            currentIndex = currentIndex % originalCount;
        }
        updateTrack();
        updateArrows();
    });

    init();
})();

// Galería de herramientas: 2 visibles (o 1 en móvil), carrusel infinito; en no-web el orden es Hablar asesor → Consultar material → Iniciar prueba
(function () {
    var wrapper = document.querySelector('.galeria-herramientas-wrapper');
    if (!wrapper) return;

    var viewport = wrapper.querySelector('.galeria-herramientas');
    var track = wrapper.querySelector('.galeria-herramientas .rejilla-herramientas');
    var btnPrev = wrapper.querySelector('.galeria-herramientas-prev');
    var btnNext = wrapper.querySelector('.galeria-herramientas-next');

    if (!viewport || !track || !btnPrev || !btnNext) return;

    var cards = track.querySelectorAll('.tarjeta-herramienta');
    var totalOriginal = cards.length;
    if (totalOriginal === 0) return;

    // Clonar tarjetas para bucle infinito
    var i;
    for (i = 0; i < totalOriginal; i++) {
        track.appendChild(cards[i].cloneNode(true));
    }
    var totalCards = totalOriginal * 2;
    var currentIndex = 0;
    var transitionDuration = 350;
    var BREAKPOINT_WEB = 1024;
    var isMobileOrder = false;

    function setTransition(on) {
        track.style.transition = on ? 'transform ' + (transitionDuration / 1000) + 's ease-out' : 'none';
    }

    function getStep() {
        var firstCard = track.querySelector('.tarjeta-herramienta');
        if (firstCard) {
            var trackStyle = window.getComputedStyle(track);
            var gap = parseFloat(trackStyle.gap) || 0;
            return firstCard.offsetWidth + gap;
        }
        return viewport.offsetWidth;
    }

    function updateTrack(noTransition) {
        var step = getStep();
        var offset = -currentIndex * step;
        if (noTransition) setTransition(false);
        track.style.transform = 'translateX(' + offset + 'px)';
        if (noTransition) {
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    setTransition(true);
                });
            });
        }
    }

    function applyOrder(mobile) {
        var all = [].slice.call(track.querySelectorAll('.tarjeta-herramienta'));
        if (all.length !== 6) return;
        var byKey = { 'iniciar-prueba': [], 'consultar-material': [], 'hablar-asesor': [] };
        all.forEach(function (node) {
            var key = node.getAttribute('data-herramienta') || 'iniciar-prueba';
            if (byKey[key]) byKey[key].push(node);
        });
        var order = mobile
            ? ['hablar-asesor', 'consultar-material', 'iniciar-prueba']
            : ['iniciar-prueba', 'consultar-material', 'hablar-asesor'];
        var i;
        for (i = 0; i < 2; i++) {
            order.forEach(function (key) {
                if (byKey[key] && byKey[key][i]) track.appendChild(byKey[key][i]);
            });
        }
        currentIndex = 0;
        updateTrack(true);
    }

    function checkViewport() {
        var wantMobile = window.innerWidth <= BREAKPOINT_WEB;
        if (wantMobile && !isMobileOrder) {
            isMobileOrder = true;
            applyOrder(true);
        } else if (!wantMobile && isMobileOrder) {
            isMobileOrder = false;
            applyOrder(false);
        }
    }

    function onTransitionEnd() {
        if (currentIndex >= totalOriginal) {
            currentIndex = currentIndex % totalOriginal;
            setTransition(false);
            updateTrack(true);
        }
        track.removeEventListener('transitionend', onTransitionEnd);
    }

    function goPrev() {
        if (currentIndex === 0) {
            currentIndex = totalOriginal;
            setTransition(false);
            updateTrack(true);
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    setTransition(true);
                    currentIndex = totalOriginal - 1;
                    updateTrack();
                });
            });
        } else {
            currentIndex--;
            updateTrack();
        }
    }

    function goNext() {
        currentIndex++;
        updateTrack();
        if (currentIndex >= totalOriginal) {
            track.addEventListener('transitionend', onTransitionEnd);
        }
    }

    function init() {
        checkViewport();
        setTransition(true);
        updateTrack(true);
    }

    btnPrev.addEventListener('click', goPrev);
    btnNext.addEventListener('click', goNext);

    window.addEventListener('load', init);
    window.addEventListener('resize', function () {
        checkViewport();
        updateTrack(true);
    });

    init();
})();

// Checklist animado – Requisitos para Matrícula (marca uno por uno, borra y repite)
(function () {
    var list = document.getElementById('lista-requisitos');
    if (!list) return;

    var items = list.querySelectorAll('.requisito-item');
    if (!items.length) return;

    var delayMark = 900;
    var delayClear = 400;
    var delayBeforeRestart = 600;
    var index = 0;

    function clearAll() {
        items.forEach(function (item) {
            item.classList.remove('requisito-item--hecho');
        });
    }

    function markNext() {
        clearAll();
        index = 0;

        function step() {
            if (index < items.length) {
                items[index].classList.add('requisito-item--hecho');
                index += 1;
                setTimeout(step, delayMark);
            } else {
                setTimeout(function () {
                    clearAll();
                    setTimeout(markNext, delayBeforeRestart);
                }, delayClear);
            }
        }
        step();
    }

    setTimeout(markNext, 500);
})();

// Checklist animado – Contáctanos (mismo efecto, checklist en azul)
(function () {
    var list = document.getElementById('lista-contacto');
    if (!list) return;

    var items = list.querySelectorAll('.contacto-item');
    if (!items.length) return;

    var delayMark = 900;
    var delayClear = 400;
    var delayBeforeRestart = 600;
    var index = 0;

    function clearAll() {
        items.forEach(function (item) {
            item.classList.remove('contacto-item--hecho');
        });
    }

    function markNext() {
        clearAll();
        index = 0;

        function step() {
            if (index < items.length) {
                items[index].classList.add('contacto-item--hecho');
                index += 1;
                setTimeout(step, delayMark);
            } else {
                setTimeout(function () {
                    clearAll();
                    setTimeout(markNext, delayBeforeRestart);
                }, delayClear);
            }
        }
        step();
    }

    setTimeout(markNext, 500);
})();

// Popup Guías descargables: "Consulta próximamente nuevos materiales"
(function () {
    var btn = document.getElementById('btn-consultar-material');
    var overlay = document.getElementById('guias-modal-overlay');
    var btnCerrar = document.getElementById('guias-modal-cerrar');
    if (!btn || !overlay) return;

    function abrir() {
        overlay.classList.add('guias-modal--abierto');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
    function cerrar() {
        overlay.classList.remove('guias-modal--abierto');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    btn.addEventListener('click', abrir);
    if (btnCerrar) btnCerrar.addEventListener('click', cerrar);
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) cerrar();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('guias-modal--abierto')) cerrar();
    });
})();


