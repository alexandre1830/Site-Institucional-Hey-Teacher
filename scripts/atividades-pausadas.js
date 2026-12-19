// ===== Atividades pausadas para o público (dez/2026) =====
// Leva o visitante ao aviso em /atividades-para-alunos/ sem perder de onde ele
// veio: repassa as UTMs e guarda o site de origem (lidos por medicao.js,
// agendar.js e pelo Google Analytics da página de aviso).
// Carregar no <head>, sem defer. Com ?embed=1 (portal do aluno) não faz nada.
(function () {
  if (/[?&]embed=1(&|$)/.test(window.location.search)) return;
  try {
    const ref = document.referrer;
    if (ref && new URL(ref).host !== window.location.host && !sessionStorage.getItem('ht_referrer')) {
      sessionStorage.setItem('ht_referrer', ref.slice(0, 300));
    }
  } catch (_) { /* sessionStorage bloqueado: redireciona sem a origem */ }
  window.location.replace('/atividades-para-alunos/' + window.location.search);
})();
