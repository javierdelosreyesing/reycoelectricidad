/**
 * Layout Unificado (Cabecera, Menú Móvil, Buscador y Footer)
 * REYCO Sistemas Eléctricos S.L.
 */
(function () {
    const rawPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    const currentPage = rawPage === "" ? "index.html" : (rawPage.endsWith(".html") ? rawPage : rawPage + ".html");

    const BLOG_PAGES = [
        "blog-tramites-electricos.html",
        "precio-boletin-electrico-madrid.html",
        "proyecto-electrico-baja-tension-requisitos.html"
    ];

    function isActive(pages) {
        return pages.includes(currentPage);
    }

    function navClass(pages) {
        return isActive(pages)
            ? "text-brand-900 font-bold border-b-2 border-volt-500 py-1 whitespace-nowrap"
            : "hover:text-brand-900 transition whitespace-nowrap";
    }

    function mobileNavClass(pages) {
        return isActive(pages)
            ? "mobile-nav-link block px-3 py-2.5 rounded-sm font-bold text-brand-900 bg-slate-50"
            : "mobile-nav-link block px-3 py-2.5 rounded-sm font-semibold text-slate-700 hover:bg-slate-50";
    }

    function footerLinkClass(pages) {
        return isActive(pages)
            ? "text-white font-semibold hover:underline transition"
            : "hover:text-white transition";
    }

    // Configuración contextual del botón CTA de cabecera y barra móvil según página
    const isCeePage = isActive(["certificado-energetico.html", "certificado-energetico-inmobiliarias.html"]);
    const isBlogPage = isActive(BLOG_PAGES);

    const headerCtaHref = isActive(["boletines.html"])
        ? "#formulario-cita"
        : isCeePage
            ? "certificado-energetico.html#formulario-cee"
            : "boletines.html#formulario-cita";

    const headerCtaLabel = isCeePage ? "Solicitar CEE (50 €)" : "Pre-chequeo Cuadro";

    const mobileRightHref = isActive(["boletines.html"])
        ? "#formulario-cita"
        : isBlogPage
            ? "https://wa.me/34673653349?text=Hola%20REYCO,%20vengo%20de%20la%20Gu%C3%ADa%20de%20Tr%C3%A1mites%20y%20quiero%20hacer%20una%20consulta."
            : "https://wa.me/34673653349";

    const mobileRightTarget = mobileRightHref.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
    const mobileRightText = isActive(["boletines.html"]) ? "Enviar Foto Cuadro" : "Consultar WhatsApp";

    const HEADER_HTML = `
    <!-- Barra Superior Corporativa -->
    <div class="bg-brand-900 text-slate-300 text-xs py-2.5 px-4 border-b border-slate-800">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
            <div class="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
                <span class="font-semibold text-white">REYCO SISTEMAS ELÉCTRICOS S.L.</span>
                <span class="hidden md:inline text-slate-600">|</span>
                <span class="text-slate-300">Boletín CIE: <strong class="text-white font-mono">200 € + IVA</strong> · Certificado CEE: <strong class="text-white font-mono">Desde 50 € + IVA</strong></span>
            </div>
            <div class="flex items-center gap-5">
                <a href="tel:+34673653349" class="hover:text-white transition font-mono font-semibold text-white">
                    Tel. 673 653 349
                </a>
                <a href="${headerCtaHref}" class="text-white underline underline-offset-4 hover:text-slate-200 font-semibold transition">
                    Solicitar cita previa →
                </a>
            </div>
        </div>
    </div>

    <!-- Cabecera / Navbar Unificada -->
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-20 gap-3">
                <a href="index.html" title="REYCO Sistemas Eléctricos S.L. - Inicio" class="flex items-center gap-3 shrink-0 group">
                    <img src="logo.png" alt="Logo REYCO Sistemas Eléctricos S.L." class="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-slate-200 shadow-sm shrink-0">
                    <div class="border-l border-slate-200 pl-3">
                        <span class="text-lg sm:text-xl font-extrabold tracking-tight text-brand-900 block leading-none group-hover:text-volt-500 transition">
                            REYCO
                        </span>
                        <span class="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mt-1 block whitespace-nowrap">
                            Sistemas Eléctricos S.L.
                        </span>
                    </div>
                </a>

                <nav aria-label="Navegación principal" class="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-slate-600">
                    <a href="index.html" class="${navClass(["index.html"])}">Inicio</a>
                    <a href="boletines.html" class="${navClass(["boletines.html"])}">Boletines CIE <span class="font-mono text-xs text-volt-500 font-bold">(200 €)</span></a>
                    <a href="certificado-energetico.html" class="${navClass(["certificado-energetico.html"])}">Certificados CEE <span class="font-mono text-xs text-volt-500 font-bold">(50 €)</span></a>
                    <a href="ingenieria-proyectos.html" class="${navClass(["ingenieria-proyectos.html"])}">Proyectos e Ingeniería</a>
                    <a href="blog-tramites-electricos.html" class="${navClass(BLOG_PAGES)}">Guías y Trámites</a>
                    <div id="pro-dropdown-wrapper" class="relative group">
                        <button id="pro-dropdown-btn" type="button" aria-expanded="false" class="${isActive(["certificado-energetico-inmobiliarias.html", "legalizacion-reformistas-arquitectos.html"]) ? "text-brand-900 font-bold border-b-2 border-volt-500 py-1" : "hover:text-brand-900 transition"} whitespace-nowrap inline-flex items-center gap-1">
                            <span class="pointer-events-none">Profesionales</span>
                            <i class="fa-solid fa-chevron-down text-[10px] opacity-70 pointer-events-none"></i>
                        </button>
                        <div id="pro-dropdown-menu" class="hidden group-hover:block group-focus-within:block absolute right-0 top-full pt-2 w-72 z-50">
                            <div class="bg-white border border-slate-200 rounded-sm shadow-xl p-2 space-y-1">
                                <a href="certificado-energetico-inmobiliarias.html" class="block px-3 py-2.5 rounded-sm hover:bg-[#F8FAFC] transition">
                                    <span class="font-mono text-[10px] font-bold text-volt-500 uppercase block">Canal B2B · 24-48h</span>
                                    <span class="font-bold text-brand-900 text-xs block">Inmobiliarias y Gestorías</span>
                                    <span class="text-[11px] text-slate-500 block">CEE + CIE urgente para notaría y alquiler</span>
                                </a>
                                <a href="legalizacion-reformistas-arquitectos.html" class="block px-3 py-2.5 rounded-sm hover:bg-[#F8FAFC] transition border-t border-slate-100">
                                    <span class="font-mono text-[10px] font-bold text-volt-500 uppercase block">Asistente REBT · Obras</span>
                                    <span class="font-bold text-brand-900 text-xs block">Reformistas, Arquitectos y Proyectistas</span>
                                    <span class="text-[11px] text-slate-500 block">Diagnóstico de legalización y firma oficial</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </nav>

                <div class="flex items-center gap-2 shrink-0">
                    <button type="button" data-open-search aria-label="Buscar servicios o trámites" class="inline-flex items-center gap-2 bg-[#F8FAFC] hover:bg-slate-100 border border-slate-300 text-slate-600 hover:text-brand-900 px-3 py-2.5 rounded-sm text-xs transition">
                        <i class="fa-solid fa-magnifying-glass text-volt-500 pointer-events-none"></i>
                        <span class="hidden xl:inline font-medium pointer-events-none">Buscar...</span>
                        <kbd class="hidden xl:inline font-mono text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded-sm text-slate-400 pointer-events-none">Ctrl K</kbd>
                    </button>

                    <a href="tel:+34673653349" class="hidden sm:inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-brand-900 text-brand-900 font-mono font-semibold text-xs xl:text-sm px-3.5 py-2.5 rounded-sm transition whitespace-nowrap">
                        <i class="fa-solid fa-phone text-xs text-volt-500"></i>
                        <span>673 653 349</span>
                    </a>

                    <a href="${headerCtaHref}" class="hidden md:inline-flex items-center justify-center gap-2 bg-brand-900 hover:bg-brand-800 text-white font-semibold text-xs xl:text-sm px-4 py-2.5 rounded-sm transition whitespace-nowrap">
                        <span>${headerCtaLabel}</span>
                    </a>

                    <button id="mobile-menu-btn" type="button" aria-label="Abrir menú" aria-expanded="false" class="lg:hidden p-2.5 rounded-sm border border-slate-200 text-slate-700 hover:bg-slate-100 transition shrink-0">
                        <i class="fa-solid fa-bars text-lg pointer-events-none"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- Menú Móvil Desplegable Unificado -->
        <div id="mobile-menu" class="hidden lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto">
            <button type="button" data-open-search class="w-full flex items-center justify-between px-3 py-2.5 mb-2 bg-[#F8FAFC] border border-slate-300 rounded-sm text-xs font-semibold text-slate-600">
                <span class="pointer-events-none"><i class="fa-solid fa-magnifying-glass text-volt-500 mr-2"></i>Buscar boletín, CEE, ATEX, reformas...</span>
                <span class="font-mono text-[10px] text-slate-400 pointer-events-none">Buscar</span>
            </button>
            <a href="index.html" class="${mobileNavClass(["index.html"])}">Inicio · REYCO Sistemas Eléctricos S.L.</a>
            <a href="boletines.html" class="${mobileNavClass(["boletines.html"])}">Boletines Eléctricos CIE (200 € + IVA)</a>
            <a href="certificado-energetico.html" class="${mobileNavClass(["certificado-energetico.html"])}">Certificados Energéticos CEE (Desde 50 €)</a>
            <a href="ingenieria-proyectos.html" class="${mobileNavClass(["ingenieria-proyectos.html"])}">Proyectos Eléctricos e Ingeniería BT</a>
            <a href="blog-tramites-electricos.html" class="${mobileNavClass(BLOG_PAGES)}">Blog: Guías y Trámites Eléctricos</a>
            <div class="pt-2 mt-2 border-t border-slate-100">
                <span class="px-3 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1">Canales Profesionales</span>
                <a href="certificado-energetico-inmobiliarias.html" class="${mobileNavClass(["certificado-energetico-inmobiliarias.html"])}">Inmobiliarias y Gestorías (24-48h)</a>
                <a href="legalizacion-reformistas-arquitectos.html" class="${mobileNavClass(["legalizacion-reformistas-arquitectos.html"])}">Reformistas, Arquitectos y Proyectistas</a>
            </div>
            <div class="pt-3 grid grid-cols-2 gap-2">
                <a href="tel:+34673653349" class="mobile-nav-link flex items-center justify-center gap-1.5 border border-slate-300 text-brand-900 font-mono font-bold py-3 rounded-sm text-sm whitespace-nowrap">
                    <i class="fa-solid fa-phone text-xs text-volt-500"></i>
                    <span>673 653 349</span>
                </a>
                <a href="${headerCtaHref}" class="mobile-nav-link flex items-center justify-center bg-brand-900 text-white font-semibold py-3 rounded-sm text-sm whitespace-nowrap">
                    Pedir Cita
                </a>
            </div>
        </div>
    </header>
    `;

    const FOOTER_HTML = `
    <!-- FOOTER CORPORATIVO UNIFICADO -->
    <footer class="bg-brand-950 text-slate-400 border-t border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-800">
                <div>
                    <a href="index.html" class="inline-flex items-center gap-3 text-white mb-4 group">
                        <img src="logo.png" alt="Logo REYCO Sistemas Eléctricos S.L." class="w-10 h-10 rounded-full object-cover bg-white p-0.5 border border-slate-700 shrink-0">
                        <div>
                            <span class="text-lg font-extrabold tracking-tight block leading-none group-hover:text-slate-200 transition">REYCO</span>
                            <span class="text-[10px] text-slate-400 uppercase tracking-widest block mt-0.5">Sistemas Eléctricos S.L.</span>
                        </div>
                    </a>
                    <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        Empresa Instaladora Eléctrica Autorizada en Baja Tensión e Ingeniería Colegiada desde 2006. Boletines Eléctricos (CIE) por <strong class="text-white font-mono">200 € + IVA</strong> con tasas de OCA/EICI y Comunidad de Madrid incluidas, Proyectos Visados y Certificados Energéticos CEE (<strong class="text-white font-mono">desde 50 € + IVA</strong>).
                    </p>
                </div>

                <div>
                    <h4 class="font-mono text-white font-bold text-xs uppercase tracking-widest mb-4">Todas las Áreas y Guías</h4>
                    <ul class="text-xs sm:text-sm text-slate-400 space-y-2">
                        <li><a href="index.html" class="${footerLinkClass(["index.html"])}">Inicio · Ingeniería Eléctrica</a></li>
                        <li><a href="boletines.html" class="${footerLinkClass(["boletines.html"])}">Boletines Eléctricos CIE (200 € + IVA)</a></li>
                        <li><a href="certificado-energetico.html" class="${footerLinkClass(["certificado-energetico.html"])}">Certificados Energéticos CEE (Desde 50 €)</a></li>
                        <li><a href="ingenieria-proyectos.html" class="${footerLinkClass(["ingenieria-proyectos.html"])}">Proyectos Eléctricos e Ingeniería BT</a></li>
                        <li><a href="blog-tramites-electricos.html" class="${footerLinkClass(["blog-tramites-electricos.html"])}">Blog: Guías y Trámites Eléctricos</a></li>
                        <li><a href="precio-boletin-electrico-madrid.html" class="${footerLinkClass(["precio-boletin-electrico-madrid.html"])}">Guía: Precio Boletín Eléctrico Madrid 2026</a></li>
                        <li><a href="proyecto-electrico-baja-tension-requisitos.html" class="${footerLinkClass(["proyecto-electrico-baja-tension-requisitos.html"])}">Guía: Proyecto Eléctrico BT y Dirección de Obra</a></li>
                        <li><a href="certificado-energetico-inmobiliarias.html" class="${footerLinkClass(["certificado-energetico-inmobiliarias.html"])}">Canal Inmobiliarias y Gestorías</a></li>
                        <li><a href="legalizacion-reformistas-arquitectos.html" class="${footerLinkClass(["legalizacion-reformistas-arquitectos.html"])}">Asistente Reformistas y Arquitectos</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="font-mono text-white font-bold text-xs uppercase tracking-widest mb-4">Contacto Directo</h4>
                    <ul class="text-xs sm:text-sm text-slate-400 space-y-2.5">
                        <li>
                            <a href="https://wa.me/34673653349" target="_blank" rel="noopener" class="font-mono text-white font-bold hover:underline transition">
                                WhatsApp / Tel: 673 653 349
                            </a>
                        </li>
                        <li>
                            <a href="mailto:javier.delosreyes.ing@gmail.com" class="hover:text-white transition">
                                javier.delosreyes.ing@gmail.com
                            </a>
                        </li>
                        <li>C/ Algorta, 21 · 28019 Madrid</li>
                        <li>Lunes a Viernes · 08:30 – 20:00 h</li>
                    </ul>
                </div>
            </div>

            <div class="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                <p>© <span id="reyco-layout-year"></span> REYCO SISTEMAS ELÉCTRICOS S.L. Todos los derechos reservados.</p>
                <div class="flex flex-wrap items-center gap-4 font-mono">
                    <a href="privacidad.html" class="${footerLinkClass(["privacidad.html"])} underline underline-offset-4">Política de Privacidad y Aviso Legal</a>
                    <span>· Col. 27.041</span>
                </div>
            </div>
        </div>
    </footer>

    <!-- BARRA FIJA INFERIOR PARA MÓVIL -->
    <div class="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-300 px-3 py-2 grid grid-cols-2 gap-2.5 shadow-[0_-4px_12px_rgba(15,23,42,0.08)]">
        <a href="tel:+34673653349" class="flex items-center justify-center gap-2 bg-brand-900 text-white font-mono font-bold text-xs py-3 rounded-sm">
            <i class="fa-solid fa-phone text-volt-400"></i>
            <span>Llamar 673 653 349</span>
        </a>
        <a href="${mobileRightHref}"${mobileRightTarget} class="flex items-center justify-center gap-2 bg-[#16A34A] text-white font-bold text-xs py-3 rounded-sm">
            <i class="fa-brands fa-whatsapp text-base"></i>
            <span>${mobileRightText}</span>
        </a>
    </div>
    `;

    // Helper para abrir el buscador (compatible con search.js aunque se haya inyectado dinámicamente)
    function openReycoSearch() {
        const mobileMenu = document.getElementById("mobile-menu");
        if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
            mobileMenu.classList.add("hidden");
            const menuBtn = document.getElementById("mobile-menu-btn");
            if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
        }

        if (typeof window.openSearchModal === "function") {
            window.openSearchModal();
            return;
        }

        const modal = document.getElementById("search-modal") || document.getElementById("reyco-search-modal");
        if (modal) {
            modal.classList.remove("hidden");
            const input = modal.querySelector("input");
            if (input) {
                setTimeout(() => input.focus(), 30);
            }
        }
    }

    function mountLayout() {
        const headerTarget = document.getElementById("reyco-header");
        const footerTarget = document.getElementById("reyco-footer");

        if (headerTarget) {
            headerTarget.innerHTML = HEADER_HTML;
        }
        if (footerTarget) {
            footerTarget.innerHTML = FOOTER_HTML;
        }

        const yearEl = document.getElementById("reyco-layout-year");
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    }

    // Delegación global de eventos (inmune a orden de carga o scripts duplicados en subpáginas)
    if (!window.__reycoLayoutBound) {
        window.__reycoLayoutBound = true;

        document.addEventListener("click", function (event) {
            // 1. Botón de búsqueda (cabecera escritorio y menú móvil)
            const searchBtn = event.target.closest("[data-open-search]");
            if (searchBtn) {
                event.preventDefault();
                openReycoSearch();
                return;
            }

            // 2. Desplegable "Profesionales" en escritorio (soporte clic/táctil además de hover)
            const proBtn = event.target.closest("#pro-dropdown-btn");
            const proMenu = document.getElementById("pro-dropdown-menu");
            if (proBtn && proMenu) {
                event.preventDefault();
                const isHidden = proMenu.classList.toggle("hidden");
                proBtn.setAttribute("aria-expanded", String(!isHidden));
                return;
            }
            if (proMenu && !proMenu.classList.contains("hidden") && !event.target.closest("#pro-dropdown-wrapper")) {
                proMenu.classList.add("hidden");
                const btn = document.getElementById("pro-dropdown-btn");
                if (btn) btn.setAttribute("aria-expanded", "false");
            }

            // 3. Menú hamburguesa móvil (las 3 rayitas)
            const mobileBtn = event.target.closest("#mobile-menu-btn");
            const mobileMenu = document.getElementById("mobile-menu");

            if (mobileBtn && mobileMenu) {
                event.preventDefault();
                event.stopImmediatePropagation();
                const isHidden = mobileMenu.classList.toggle("hidden");
                mobileBtn.setAttribute("aria-expanded", String(!isHidden));
                return;
            }

            if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
                const clickedLink = event.target.closest(".mobile-nav-link");
                const clickedOutside = !event.target.closest("header");
                if (clickedLink || clickedOutside) {
                    mobileMenu.classList.add("hidden");
                    const menuBtn = document.getElementById("mobile-menu-btn");
                    if (menuBtn) {
                        menuBtn.setAttribute("aria-expanded", "false");
                    }
                }
            }
        }, true);
    }

    // Montaje inmediato si el DOM ya existe o al terminar de parsear
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountLayout);
    } else {
        mountLayout();
    }
})();
