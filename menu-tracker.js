(() => {
  if (location.pathname !== '/kerstkot/menu.html') return;
  const id = crypto.randomUUID();
  const api = 'https://kerstkot-statistieken.davidsoubry.workers.dev/view';
  let revision = 0;
  let current = 'nl';
  function send() {
    const body = JSON.stringify({id, page: location.pathname, lang: navigator.language, menu_lang: current, revision});
    fetch(api, {method:'POST', headers:{'Content-Type':'application/json'}, body, keepalive:true}).catch(()=>{});
  }
  function update() {
    const next = document.documentElement.lang;
    if (!['nl','en','fr','de','it','es'].includes(next) || next === current) return;
    current = next;
    revision++;
    send();
  }
  new MutationObserver(update).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  current = ['nl','en','fr','de','it','es'].includes(document.documentElement.lang) ? document.documentElement.lang : 'nl';
  send();
  addEventListener('pagehide', () => {update(); send();});
})();
