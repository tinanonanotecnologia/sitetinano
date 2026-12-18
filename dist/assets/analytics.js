(() => {
  const id = 'G-MCXE8ED0HM';
  if (!/^G-[A-Z0-9]+$/.test(id) || !['www.tinano.com.br','tinano.com.br'].includes(location.hostname)) return;
  const key = 'tinano.analytics.v1';
  let active = false;
  function start() {
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js', new Date());
    gtag('config', id, {allow_google_signals:false,allow_ad_personalization_signals:false});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }
  const style = document.createElement('style');
  style.textContent = `
    #tn-consent{position:fixed;z-index:2147483646;bottom:18px;left:16px;width:min(460px,calc(100% - 32px));padding:20px;background:#fff;color:#0b1f44;border:1px solid #d7e4ef;border-radius:16px;box-shadow:0 8px 35px #04132b33;font:500 15px/1.5 Manrope,system-ui,sans-serif;max-height:85vh;overflow:auto}
    #tn-consent strong{font:600 17px Lexend,system-ui,sans-serif}
    #tn-consent p{margin:8px 0 15px}
    #tn-consent div{display:flex;gap:12px}
    #tn-consent button{flex:1;cursor:pointer;font:600 15px system-ui;border-radius:24px;border:1px solid #0b1f44;background:#fff;color:#0b1f44;padding:11px}
    #tn-consent button:last-child{background:#0b1f44;color:white}
    #tn-pref{cursor:pointer;color:inherit;background:none;border:0;text-decoration:underline;font:inherit;padding:10px 0}
    .foot #tn-pref{display:block;margin:15px auto 0}
  `;
  document.head.append(style);
  const panel = document.createElement('section');
  panel.id = 'tn-consent';
  panel.setAttribute('aria-label','Cookies de análise');
  panel.innerHTML = '<strong>Cookies de análise</strong><p>Com sua autorização, usamos o Google Analytics para medir visitas e entender quais páginas você acessa. Você pode mudar sua escolha no rodapé. <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR" target="_blank" rel="noopener noreferrer">Como o Google usa os dados</a></p><div><button>Recusar</button><button>Aceitar</button></div>';
  const pref = document.createElement('button');
  pref.id = 'tn-pref';
  pref.textContent = 'Preferências de cookies';
  pref.onclick = () => {panel.hidden=false;panel.querySelector('button').focus();};
  (document.querySelector('footer > .wrap') || document.querySelector('footer') || document.body).append(pref);
  function choose(allow){
    panel.hidden = true;
    try { localStorage.setItem(key,allow?'yes':'no'); } catch {}
    if(allow) return start();
    window['ga-disable-'+id]=true;
    for(const pair of document.cookie.split(';')){
      const name=pair.trim().split('=')[0];
      if(name==='_ga'||name==='_ga_'+id.slice(2)){
        for(const suffix of ['', '; Domain=tinano.com.br','; Domain=www.tinano.com.br'])
          document.cookie=name+'=; Max-Age=0; Path=/'+suffix;
      }
    }
    if(active) location.reload();
  }
  panel.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{if(i)window['ga-disable-'+id]=false;choose(i===1)});
  let saved;
  try {saved=localStorage.getItem(key)}catch{}
  panel.hidden = saved==='yes'||saved==='no';
  document.body.append(panel);
  if(saved==='yes') start();
  window.addEventListener('storage',e=>{if(e.key===key && e.newValue==='no' && active) location.reload()});
})();
