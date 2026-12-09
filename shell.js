(function () {
  // Casca comum do app do aluno (aluno/) e do app do professor (prof/).
  var CHAVE = 'vigoris:pagina';
  var SERVIDOR = 'https://script.google.com/macros/s/AKfycbxByTkqx601B43HAfJHOFZPCANrfEByc0BzMCRu7O0UN4W9nyh1sOvKe5deCGOyAVDdIQ/exec';
  var q = new URLSearchParams(location.search);
  var codigo = (q.get('p') || '').toLowerCase();
  if (!/^[a-z0-9-]{3,30}$/.test(codigo)) codigo = '';

  // Endereço da página do personal: ?d=<código da implantação> ou ?u=<URL /exec completa>.
  function paginaDoLink() {
    var d = q.get('d'), u = q.get('u');
    if (u && /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)) return u;
    if (d && /^[\w-]{20,}$/.test(d)) return 'https://script.google.com/macros/s/' + d + '/exec';
    return null;
  }
  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) { /* sem armazenamento */ } }

  function lerChave(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function gravarChave(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sem armazenamento */ } }
  var chaveCodigo = codigo ? 'vigoris:p:' + codigo : '';

  // Link curto (?p=codigo): usa o endereço guardado e confere no servidor em segundo plano.
  var pagina = paginaDoLink() || (codigo ? lerChave(chaveCodigo) : ler());
  if (pagina && !codigo) gravar(pagina);

  function resolver(depois) {
    fetch(SERVIDOR + '?acao=resolver&codigo=' + encodeURIComponent(codigo))
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.url) { if (depois) depois(null); return; }
        var mudou = j.url !== pagina;
        gravarChave(chaveCodigo, j.url);
        if (depois) depois(j.url);
        else if (mudou && document.getElementById('quadro').src) { pagina = j.url; abrir(); }
      })
      .catch(function () { if (depois) depois(null); });
  }

  var instalado = window.navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  var iPhone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function abrir() {
    document.getElementById('instalar').hidden = true;
    if (!pagina) { document.getElementById('semLink').hidden = false; return; }
    // repassa os parâmetros do aluno (a, prof, ficha) para a página do Vigoris
    var extra = new URLSearchParams();
    q.forEach(function (v, k) { if (k !== 'd' && k !== 'u' && k !== 'p') extra.set(k, v); });
    var s = extra.toString();
    document.getElementById('quadro').src = pagina + (s ? '?' + s : '');
    document.getElementById('app').hidden = false;
  }

  function iniciar() {
    if (iPhone && !instalado && pagina) {
      document.getElementById('instalar').hidden = false;
      document.getElementById('continuar').onclick = abrir;
    } else {
      abrir();
    }
  }

  if (codigo && !paginaDoLink()) {
    if (pagina) { iniciar(); resolver(null); }
    else resolver(function (u) { pagina = u; iniciar(); });
  } else {
    iniciar();
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('../sw.js', { scope: '../' }).catch(function () { /* segue sem */ });
  }
})();
