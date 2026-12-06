/**
 * REYCO Sistemas Eléctricos S.L. — Conector de Base de Datos (Supabase REST)
 * Archivo: leads.js
 */
(function () {
    'use strict';

    const SUPABASE_URL = 'https://eidetakeshhqfmqreulk.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_sbidDJOOKgUQ5Qh5F4d2BQ_0nM4oB1R';

    function generarReferencia(prefijo = 'REY') {
        const year = new Date().getFullYear();
        const rand = Math.floor(1000 + Math.random() * 9000);
        return `${prefijo}-${year}-${rand}`;
    }

    function obtenerPaginaOrigen() {
        const path = window.location.pathname.split('/').pop() || 'index.html';
        return path.replace('.html', '');
    }

    async function registrarSolicitud(datos) {
        if (!SUPABASE_URL.includes('supabase.co') || SUPABASE_ANON_KEY.startsWith('TU_')) {
            console.warn('[REYCO Leads] Configura SUPABASE_URL y SUPABASE_ANON_KEY en leads.js');
            return null;
        }

        // Protección anti-spam (Honeypot)
        if (datos.honeypot && datos.honeypot.trim() !== '') {
            return null;
        }

        const payload = {
            referencia: datos.referencia || generarReferencia(),
            pagina_origen: obtenerPaginaOrigen(),
            servicio: String(datos.servicio || 'Consulta General').slice(0, 150),
            cliente_nombre: String(datos.nombre || '').trim().slice(0, 150),
            telefono: String(datos.telefono || '').trim().slice(0, 30),
            ubicacion: String(datos.ubicacion || 'Madrid').trim().slice(0, 150),
            detalles: String(datos.detalles || '').trim().slice(0, 2000),
            rgpd_aceptado: true,
            acepta_comunicaciones_comerciales: Boolean(datos.aceptaComercial),
            texto_consentimiento_version: 'v1.0-2026',
            estado: 'Pendiente'
        };

        try {
            const response = await fetch(`${SUPABASE_URL}/rest/v1/solicitudes_clientes`, {
                method: 'POST',
                keepalive: true,
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': SUPABASE_ANON_KEY,
                    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
                    'Prefer': 'return=minimal'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                console.error('[REYCO Leads] Error HTTP Supabase:', response.status);
                return null;
            }
            return payload.referencia;
        } catch (err) {
            console.error('[REYCO Leads] Error de red:', err);
            return null;
        }
    }

    window.REYCOLeads = {
        registrarSolicitud,
        generarReferencia
    };
})();
