/* Adaptador HTTP del cliente. */
window.GatoApi={async request(session,action,extra={}){const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({},session||{},extra,{action}))});const d=await r.json();if(!r.ok)throw Error(d.error);return d}};
