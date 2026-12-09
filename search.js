/**
 * Buscador Técnico Global - REYCO Sistemas Eléctricos S.L.
 */
(function() {
    const SEARCH_INDEX = [
        {
            title: "Boletín Eléctrico (CIE) · 200 € + IVA Todo Incluido",
            url: "boletines.html",
            category: "Legalización REBT",
            price: "200 € + IVA",
            desc: "Emisión y registro oficial del Certificado de Instalación Eléctrica en Madrid. Tasas OCA/EICI y CAM incluidas, 1ª visita gratis e inspección cubierta sin sobrecoste.",
            keywords: "boletin electrico cie certificado instalacion electricidad luz subida potencia alta nueva iberdrola endesa naturgy ufd i-de e-distribucion oca eici cam 200 euros cuadro electrico iga sobretensiones rebt"
        },
        {
            title: "Guía: Precio del Boletín Eléctrico (CIE) en Madrid en 2026",
            url: "precio-boletin-electrico-madrid.html",
            category: "Guía Técnica / Precios",
            price: "200 € + IVA",
            desc: "Desglose real de costes del boletín eléctrico en Madrid: honorarios, tasas OCA/EICI, derechos regulados de la distribuidora (BOE) y plazos de emisión.",
            keywords: "precio boletin electrico madrid 2026 cuanto cuesta tasas oca eici derechos extension acceso enganche boe factura luz presupuesto cie"
        },
        {
            title: "Calculadora de Costes: Boletín CIE + Derechos de Distribuidora",
            url: "boletines.html#calculadora",
            category: "Herramienta / Calculadora",
            price: "Gratis",
            desc: "Calcula al instante cuánto cobra tu compañía eléctrica (extensión, acceso, enganche) más el Boletín CIE cerrado de 200 € + IVA.",
            keywords: "calculadora potencia kw derechos extension acceso enganche cuanto cuesta subir potencia dar de alta luz tarifa boe"
        },
        {
            title: "Pre-chequeo de Cuadro Eléctrico por Foto (WhatsApp)",
            url: "boletines.html#formulario-cita",
            category: "Contacto / Cita",
            price: "1ª Visita Gratis",
            desc: "Envía una foto de tu cuadro eléctrico abierto y revisamos si cumple el REBT antes de desplazarnos.",
            keywords: "foto cuadro electrico revision prechequeo cita previa whatsapp diferencial magnetotermico derivacion individual"
        },
        {
            title: "Certificado de Eficiencia Energética (CEE) · Desde 50 € + IVA",
            url: "certificado-energetico.html",
            category: "Eficiencia Energética",
            price: "Desde 50 € + IVA",
            desc: "Visita técnica presencial, cálculo oficial CE3X y registro telemático en la Comunidad de Madrid en 24-48h para venta, alquiler, IRPF o subvenciones.",
            keywords: "certificado energetico cee etiqueta energetica letra consumo emisiones ce3x venta alquiler notaria irpf deduccion subvencion 50 euros rd 390/2021"
        },
        {
            title: "Ejemplos Reales de Certificados Energéticos Finalizados (PDF)",
            url: "certificado-energetico.html#ejemplos-pdf",
            category: "Porfolio / Documentos",
            price: "Ver PDF",
            desc: "Consulta y descarga 3 expedientes reales firmados por Ingeniero Colegiado (pisos y chalets) con mejoras de calificación.",
            keywords: "ejemplos certificado energetico pdf modelo cee real ce3x"
        },
        {
            title: "Canal Inmobiliarias y Gestorías: CEE + Boletín CIE en 24-48h",
            url: "certificado-energetico-inmobiliarias.html",
            category: "Profesionales B2B",
            price: "Desde 50 € / 200 €",
            desc: "Servicio urgente llave en mano para agencias inmobiliarias en Madrid: recogida de llaves en oficina, facturación flexible y entrega urgente para notaría.",
            keywords: "inmobiliarias gestoria notaria agencia inmobiliaria alquiler venta urgente 24h 48h recogida llaves pack cee cie idealista fotocasa sancion"
        },
        {
            title: "Asistente de Legalización para Reformistas, Arquitectos y Proyectistas",
            url: "legalizacion-reformistas-arquitectos.html",
            category: "Profesionales de Obra",
            price: "Diagnóstico 30s",
            desc: "Descubre en 30 segundos si tu reforma o proyecto necesita Boletín CIE + MTD o Proyecto Visado + Dirección de Obra + OCA.",
            keywords: "reformistas reformas arquitecto aparejador proyectista interiorista obra nueva aerotermia induccion licencia apertura mtd proyecto visado quien firma"
        },
        {
            title: "Proyectos Eléctricos de Baja Tensión e Ingeniería (ITC-BT-04)",
            url: "ingenieria-proyectos.html",
            category: "Ingeniería Visada",
            price: "Presupuesto 24h",
            desc: "Redacción de proyectos visados, dirección facultativa de obra y legalización ante Industria para locales de pública concurrencia, naves (>20 kW) y recarga VE.",
            keywords: "proyecto electrico baja tension ingenieria visado cfo direccion obra local publica concurrencia bar restaurante clinica gimnasio academia nave industrial itc-bt-04 itc-bt-28 recarga vehiculo electrico itc-bt-52 fotovoltaica"
        },
        {
            title: "Desclasificación de Garajes ATEX (ITC-BT-29 · UNE-EN 60079-10)",
            url: "ingenieria-proyectos.html#proyectos-realizados",
            category: "Ingeniería / Comunidades",
            price: "3–4 días lab.",
            desc: "Certificados de ventilación y desclasificación de atmósferas explosivas en garajes comunitarios (> 5 plazas) para superar inspecciones OCA sin sobrecostes.",
            keywords: "garaje atex desclasificacion ventilacion forzada natural plazas comunidad propietarios oca itc-bt-29 une-en 60079-10"
        },
        {
            title: "Javier de los Reyes Cortés · Ingeniero Técnico Industrial (Col. 27.041)",
            url: "ingenieria-proyectos.html#perfil-ingeniero",
            category: "Equipo Técnico",
            price: "+20 años exp.",
            desc: "Dirección técnica y firma colegiada de REYCO Sistemas Eléctricos S.L. en Madrid desde 2006. Software AutoCAD, CYPELEC REBT, DIALux evo y CE3X.",
            keywords: "javier de los reyes cortes ingeniero colegiado 27041 reyco sistemas electricos trayectoria experiencia cypelec dialux"
        },
        {
            title: "Zonas de Cobertura en Madrid Capital y Comunidad de Madrid",
            url: "index.html#zonas-madrid",
            category: "Cobertura Geográfica",
            price: "Toda la CAM",
            desc: "Sede en C/ Algorta 21 (Carabanchel, 28019 Madrid). Desplazamiento a todos los distritos de Madrid, Zona Sur, Norte, Noroeste y Corredor del Henares.",
            keywords: "madrid carabanchel latina centro salamanca chamberi getafe leganes mostoles alcorcon fuenlabrada alcobendas pozuelo majadahonda las rozas alcala de henares torrejon"
        }
    ];

    function normalizeText(str) {
        return (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    }

    function createSearchModal() {
        if (document.getElementById("reyco-search-modal")) return;

        const modalHTML = `
        <div id="reyco-search-modal" class="fixed inset-0 z-50 hidden bg-brand-950/75 backdrop-blur-sm flex items-start justify-center pt-12 sm:pt-20 p-4" role="dialog" aria-modal="true" aria-label="Buscador de servicios REYCO">
            <div class="bg-white rounded-sm max-w-2xl w-full shadow-2xl border border-slate-300 overflow-hidden">
                <div class="p-4 border-b border-slate-200 flex items-center gap-3 bg-[#F8FAFC]">
                    <i class="fa-solid fa-magnifying-glass text-volt-500 text-base"></i>
                    <input type="search" id="reyco-search-input" autocomplete="off" placeholder="Buscar servicio, trámite o normativa (ej. boletín, 50€, pública concurrencia, ATEX, reformas)..."
                        class="w-full bg-transparent text-brand-900 placeholder-slate-400 text-sm sm:text-base font-medium focus:outline-none">
                    <button type="button" id="reyco-search-close" class="text-xs font-mono font-bold text-slate-500 hover:text-brand-900 border border-slate-300 bg-white px-2.5 py-1 rounded-sm shrink-0">ESC</button>
                </div>
                <div class="px-4 py-2.5 bg-white border-b border-slate-100 flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                    <span class="text-slate-400 mr-1">Búsquedas rápidas:</span>
                    <button type="button" class="reyco-quick-tag bg-slate-100 hover:bg-brand-900 hover:text-white text-brand-900 px-2 py-0.5 rounded-sm transition" data-q="Boletín CIE">Boletín CIE (200 €)</button>
                    <button type="button" class="reyco-quick-tag bg-slate-100 hover:bg-brand-900 hover:text-white text-brand-900 px-2 py-0.5 rounded-sm transition" data-q="Certificado Energético">Certificado CEE (50 €)</button>
                    <button type="button" class="reyco-quick-tag bg-slate-100 hover:bg-brand-900 hover:text-white text-brand-900 px-2 py-0.5 rounded-sm transition" data-q="Inmobiliaria">Inmobiliarias</button>
                    <button type="button" class="reyco-quick-tag bg-slate-100 hover:bg-brand-900 hover:text-white text-brand-900 px-2 py-0.5 rounded-sm transition" data-q="Reforma">Reformistas / Arquitectos</button>
                    <button type="button" class="reyco-quick-tag bg-slate-100 hover:bg-brand-900 hover:text-white text-brand-900 px-2 py-0.5 rounded-sm transition" data-q="ATEX">Garajes ATEX</button>
                </div>
                <div id="reyco-search-results" class="max-h-[60vh] overflow-y-auto divide-y divide-slate-100"></div>
                <div class="px-4 py-2.5 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>REYCO Sistemas Eléctricos S.L. · Madrid</span>
                    <span>¿Dudas? Tel. 673 653 349</span>
                </div>
            </div>
        </div>`;

        document.body.insertAdjacentHTML("beforeend", modalHTML);

        const modal = document.getElementById("reyco-search-modal");
        const input = document.getElementById("reyco-search-input");
        const closeBtn = document.getElementById("reyco-search-close");
        const resultsContainer = document.getElementById("reyco-search-results");

        function renderResults(query) {
            const terms = normalizeText(query).split(/\s+/).filter(Boolean);
            const scored = SEARCH_INDEX.map(item => {
                if (terms.length === 0) return { item, score: 1 };
                const titleN = normalizeText(item.title);
                const descN = normalizeText(item.desc);
                const keyN = normalizeText(item.keywords);
                const catN = normalizeText(item.category);
                let score = 0;
                for (const t of terms) {
                    let termScore = 0;
                    if (titleN.includes(t)) termScore += 10;
                    if (catN.includes(t)) termScore += 6;
                    if (keyN.includes(t)) termScore += 4;
                    if (descN.includes(t)) termScore += 2;
                    if (termScore === 0) return null;
                    score += termScore;
                }
                return { item, score };
            }).filter(Boolean).sort((a, b) => b.score - a.score);

            if (scored.length === 0) {
                resultsContainer.innerHTML = `
                    <div class="p-8 text-center space-y-3">
                        <p class="text-sm font-bold text-brand-900">No hemos encontrado resultados exactos para "${query}"</p>
                        <p class="text-xs text-slate-500">Consúltanos directamente por WhatsApp o teléfono:</p>
                        <div class="pt-1 flex justify-center gap-2">
                            <a href="https://wa.me/34673653349?text=${encodeURIComponent('Hola REYCO, busco información sobre: ' + query)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 bg-[#16A34A] text-white text-xs font-bold px-4 py-2 rounded-sm">
                                <i class="fa-brands fa-whatsapp"></i> Consultar por WhatsApp
                            </a>
                            <a href="tel:+34673653349" class="inline-flex items-center gap-1.5 bg-brand-900 text-white font-mono text-xs font-bold px-4 py-2 rounded-sm">673 653 349</a>
                        </div>
                    </div>`;
                return;
            }

            resultsContainer.innerHTML = scored.map(({ item }) => `
                <a href="${item.url}" class="reyco-result-link block p-4 hover:bg-[#F8FAFC] transition group">
                    <div class="flex items-center justify-between gap-2 mb-1">
                        <span class="font-mono text-[10px] font-bold uppercase tracking-wider text-volt-500">${item.category}</span>
                        <span class="font-mono text-[11px] font-bold bg-slate-100 text-brand-900 px-2 py-0.5 rounded-sm">${item.price}</span>
                    </div>
                    <h4 class="text-sm sm:text-base font-extrabold text-brand-900 group-hover:text-volt-500 transition">${item.title}</h4>
                    <p class="text-xs text-slate-600 mt-1 leading-relaxed">${item.desc}</p>
                </a>
            `).join("");

            resultsContainer.querySelectorAll(".reyco-result-link").forEach(link => {
                link.addEventListener("click", () => modal.classList.add("hidden"));
            });
        }

        function openSearch(initialQuery = "") {
            modal.classList.remove("hidden");
            input.value = initialQuery;
            renderResults(initialQuery);
            setTimeout(() => input.focus(), 40);
        }

        input.addEventListener("input", () => renderResults(input.value));
        closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
        modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

        document.querySelectorAll(".reyco-quick-tag").forEach(btn => {
            btn.addEventListener("click", () => {
                const q = btn.getAttribute("data-q");
                input.value = q;
                renderResults(q);
                input.focus();
            });
        });

        document.addEventListener("keydown", (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                modal.classList.contains("hidden") ? openSearch() : modal.classList.add("hidden");
            } else if (e.key === "Escape" && !modal.classList.contains("hidden")) {
                modal.classList.add("hidden");
            }
        });

        document.querySelectorAll("[data-open-search]").forEach(trigger => {
            trigger.addEventListener("click", (e) => {
                e.preventDefault();
                openSearch();
            });
        });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", createSearchModal);
    else createSearchModal();
})();
