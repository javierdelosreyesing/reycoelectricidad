(function () {
    'use strict';

    // 1. CONFIGURACIÓN SUPABASE REYCO (ReycoSistemasElectricos_DATABASE)
    const SUPABASE_URL = 'https://eidetakeshhqfmqreulk.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_sbidDJOOKgUQ5Qh5F4d2BQ_0nM4oB1R';
    const SUPABASE_TABLE = 'solicitudes_clientes';

    // 2. GENERADOR DE REFERENCIA ÚNICA
    function generarReferencia(prefijo) {
        const cleanPrefix = (prefijo || 'REY').toUpperCase().replace(/[^A-Z0-9]/g, '');
        const year = new Date().getFullYear();
        const rand = Math.floor(1000 + Math.random() * 9000);
        return `${cleanPrefix}-${year}-${rand}`;
    }

    // 3. REGISTRO DE SOLICITUD EN SUPABASE
    async function registrarSolicitud(datos) {
        try {
            // Protección anti-spam (Honeypot)
            if (datos && datos.honeypot && String(datos.honeypot).trim() !== '') {
                return { ok: false, motivo: 'spam_detectado' };
            }

            if (!SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.includes('PEGA_AQUI')) {
                console.warn('[REYCO Leads] Configura SUPABASE_ANON_KEY en leads.js');
                return { ok: false, motivo: 'sin_configurar' };
            }

            const payload = {
                referencia: datos.referencia || generarReferencia('REY'),
                servicio: datos.servicio || 'Consulta Web',
                nombre: datos.nombre || 'Sin nombre',
                telefono: datos.telefono || '',
                ubicacion: datos.ubicacion || '',
                detalles: datos.detalles || '',
                acepta_rgpd: true,
                acepta_comercial: Boolean(datos.aceptaComercial),
                origen_pagina: window.location.pathname || '/'
            };

            const headers = {
                'Content-Type': 'application/json',
                'apikey': SUPABASE_ANON_KEY,
                'Prefer': 'return=minimal'
            };

            // Solo añadir Authorization Bearer si es la clave JWT clásica (eyJ...)
            if (SUPABASE_ANON_KEY.startsWith('eyJ')) {
                headers['Authorization'] = `Bearer ${SUPABASE_ANON_KEY}`;
            }

            const response = await fetch(`${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}`, {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(payload),
                keepalive: true
            });

            if (!response.ok) {
                const errText = await response.text();
                console.error('[REYCO Leads] Error al guardar en Supabase:', response.status, errText);
                return { ok: false, status: response.status, error: errText };
            }

            console.info('[REYCO Leads] Registro guardado correctamente:', payload.referencia);
            return { ok: true, referencia: payload.referencia };
        } catch (err) {
            console.error('[REYCO Leads] Error de red al conectar con Supabase:', err);
            return { ok: false, error: err.message };
        }
    }

    window.REYCOLeads = {
        generarReferencia,
        registrarSolicitud
    };
})();
