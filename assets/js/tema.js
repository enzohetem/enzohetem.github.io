// Applies the saved/system theme before styles paint. Storage failures are safe.
(() => {
 const root = document.documentElement;
 const query = matchMedia('(prefers-color-scheme: dark)');
 const key = 'enzo-portfolio-theme';
 let selected = null;
 try {const saved=localStorage.getItem(key); if(saved==='dark'||saved==='light') selected=saved;} catch {}
 const system = () => query.matches ? 'dark' : 'light';
 function apply(value) {
  root.dataset.theme=value;
  const dark=value==='dark';
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.content=dark?'#111522':'#f9fafc';
  for(const button of document.querySelectorAll('.theme-toggle')){
    button.hidden=false;
    const label=dark?'Ativar tema claro':'Ativar tema escuro';
    button.setAttribute('aria-label',label);
    button.title=label;
  }
 }
 apply(selected||system());
 query.addEventListener?.('change',()=>{if(!selected) apply(system());});
 document.addEventListener('DOMContentLoaded',()=>{
  apply(selected||system());
  document.querySelectorAll('.theme-toggle').forEach(button=>button.addEventListener('click',()=>{
    selected=root.dataset.theme==='dark'?'light':'dark';
    try{localStorage.setItem(key,selected);}catch{}
    apply(selected);
  }));
 });
})();
