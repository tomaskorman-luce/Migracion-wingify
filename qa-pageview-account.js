/* ============================================================================
   QA · SCRIPT DE CUENTA DE PRUEBA: DOS EVENTOS DE PAGE VIEW
   Para pegar en el JavaScript de cuenta de la cuenta SANDBOX de Wingify (1310236).
   NO es el script de VECI y no usa ninguno de sus eventos.

   Qué hace: en cada carga de página envía dos eventos, uno con cada función:
     1. Wingify.event(WINGIFY_EVENT)              -> API nativa de Wingify
     2. ABTastyClickTracking(ABTASTY_EVENT)       -> función del motor AB Tasty

   Antes de usarlo:
     - Crea en Data Platform > Eventos de la sandbox un evento llamado igual que
       ABTASTY_EVENT y otro cuyo NOMBRE DE API sea WINGIFY_EVENT. Cambia las dos
       constantes de abajo si les pones otros nombres.
     - Los nombres son de prueba y claros a propósito, para no mezclarlos con eventos reales.

   Cada línea de consola lleva el prefijo [QA PAGEVIEW] para filtrar fácil.
   ============================================================================ */
(function () {
  'use strict';

  // ----- Nombres de los dos eventos (edítalos si hace falta) -----
  var WINGIFY_EVENT = 'qaPageviewWingify';        // nombre de API en Wingify
  var ABTASTY_EVENT = 'QA - Pageview - ABTasty';  // nombre visible para ABTastyClickTracking

  // Evita enviar dos veces si el script de cuenta se ejecuta más de una vez en la misma carga.
  if (window.__qaPageviewEnviado) {
    console.log('[QA PAGEVIEW] Ya enviado en esta carga, no se repite.');
    return;
  }
  window.__qaPageviewEnviado = true;

  // ----- 1. Wingify.event (snippet oficial de Data Platform > Eventos > API) -----
  try {
    window.Wingify = window.Wingify || [];
    Wingify.event = Wingify.event || function () { Wingify.push(["event"].concat([].slice.call(arguments))); };
    Wingify.event(WINGIFY_EVENT);
    console.log('[QA PAGEVIEW] Enviado con Wingify.event("' + WINGIFY_EVENT + '")');
  } catch (e) {
    console.warn('[QA PAGEVIEW] Error en Wingify.event: ' + e.message);
  }

  // ----- 2. ABTastyClickTracking -----
  if (typeof ABTastyClickTracking === 'function') {
    try {
      ABTastyClickTracking(ABTASTY_EVENT);
      console.log('[QA PAGEVIEW] Enviado con ABTastyClickTracking("' + ABTASTY_EVENT + '")');
    } catch (e) {
      console.warn('[QA PAGEVIEW] Error en ABTastyClickTracking: ' + e.message);
    }
  } else {
    console.warn('[QA PAGEVIEW] ABTastyClickTracking no existe en esta página: no se envió el segundo evento.');
  }
})();
