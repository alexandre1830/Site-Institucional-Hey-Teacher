// ===== Origem do visitante e cliques no WhatsApp (todas as páginas) =====
(function () {
  // Guarda a origem na primeira página visitada, para chegar ao formulário de
  // /contato/ mesmo quando o visitante passa antes por outras páginas.
  // Vale só para a visita atual (sessionStorage). Lido por agendar.js.
  try {
    const UTMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    const params = new URLSearchParams(window.location.search);
    // utm_source=site vinha de botões internos antigos: não é origem de visita.
    // Para identificar um botão do próprio site, use ?botao= (lido por agendar.js).
    if (params.get('utm_source') !== 'site' && UTMS.some((key) => params.get(key))) {
      // Campanha nova substitui a anterior por inteiro, sem misturar as duas
      UTMS.forEach((key) => sessionStorage.setItem('ht_' + key, (params.get(key) || '').slice(0, 200)));
    }
    const ref = document.referrer;
    if (ref && new URL(ref).host !== window.location.host && !sessionStorage.getItem('ht_referrer')) {
      sessionStorage.setItem('ht_referrer', ref.slice(0, 300));
    }
  } catch (_) { /* sessionStorage bloqueado: segue sem origem */ }

  // Evento whatsapp_click no Google Analytics. O listener fica no document
  // porque o rodapé e o botão flutuante entram depois, via includes.js.
  document.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (!link || typeof window.gtag !== 'function') return;
    const local = link.classList.contains('wa-float') ? 'botao_flutuante'
      : link.closest('footer') ? 'rodape'
      : 'conteudo';
    window.gtag('event', 'whatsapp_click', { local: local, pagina: window.location.pathname });
  });
})();
