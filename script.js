const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Zamknij menu':'Otwórz menu')});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}))}const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
/* Google Analytics 4 — uruchamiany dopiero po zgodzie użytkownika */
(function(){
  const GA_ID='G-KLTW7KY1RR';
  const KEY='tdsl_analytics_consent';
  function loadAnalytics(){
    if(window.__tdslGaLoaded) return;
    window.__tdslGaLoaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments);};
    window.gtag('js',new Date());
    window.gtag('config',GA_ID);
    const script=document.createElement('script');
    script.async=true;
    script.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
    document.head.appendChild(script);
  }
  let saved=null;
  try{saved=localStorage.getItem(KEY);}catch(e){}
  if(saved==='granted'){loadAnalytics();return;}
  if(saved==='denied') return;

  const banner=document.createElement('section');
  banner.setAttribute('role','dialog');
  banner.setAttribute('aria-label','Ustawienia prywatności');
  banner.style.cssText='position:fixed;z-index:9999;left:16px;right:16px;bottom:16px;max-width:760px;margin:auto;background:#151c1e;color:#f3f0e8;padding:20px;border:1px solid #bd6d4e;box-shadow:0 8px 32px #0005;font:14px/1.6 Arial,sans-serif';
  const text=document.createElement('p');
  text.textContent='Używamy Google Analytics do anonimowej w ujęciu statystycznym analizy odwiedzin i korzystania z portalu. Narzędzie uruchomi się dopiero po Twojej zgodzie. Możesz odmówić bez wpływu na korzystanie ze strony. Szczegóły znajdziesz w Polityce prywatności.';
  text.style.margin='0 0 14px';
  const actions=document.createElement('div');
  actions.style.cssText='display:flex;gap:10px;flex-wrap:wrap';
  function button(label,accept){
    const b=document.createElement('button');
    b.type='button';b.textContent=label;
    b.style.cssText='padding:10px 14px;border:1px solid #bd6d4e;background:'+(accept?'#bd6d4e':'transparent')+';color:#fff;font-weight:700;cursor:pointer';
    b.addEventListener('click',function(){
      try{localStorage.setItem(KEY,accept?'granted':'denied');}catch(e){}
      banner.remove();
      if(accept) loadAnalytics();
    });
    return b;
  }
  actions.appendChild(button('Akceptuję analitykę',true));
  actions.appendChild(button('Odrzucam',false));
  banner.appendChild(text);banner.appendChild(actions);
  document.body.appendChild(banner);
})();