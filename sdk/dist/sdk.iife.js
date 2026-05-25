(function(){var e={theme:{primary:`#6366f1`,onPrimary:`#ffffff`,background:`#ffffff`,text:`#1f2937`,border:`#e5e7eb`,fontFamily:`system-ui, sans-serif`,borderRadius:`8px`,spacing:`16px`},labels:{dismiss:`Close`,cta:`Claim now`}},t=()=>{let t=window.YourSdk?.config||{};return{theme:{...e.theme,...t.theme},labels:{...e.labels,...t.labels}}},n=`:host{all:initial!important;z-index:2147483647!important;color-scheme:normal!important;width:0!important;height:0!important;font-family:var(--font-family)!important;pointer-events:none!important;position:fixed!important;top:0!important;left:0!important}`,r=()=>{let e=document.createElement(`div`);e.id=`your-sdk-root`,document.body.appendChild(e);let t=e.attachShadow({mode:`open`}),r=document.createElement(`style`);return r.textContent=n,t.appendChild(r),t},i=(e,t)=>{let n=e.ownerDocument.createElement(`style`);n.textContent=`
    :host {
      /* Theme tokens — defined on :host so every widget inherits them. */
      --primary: ${t.primary};
      --on-primary: ${t.onPrimary};
      --background: ${t.background};
      --text: ${t.text};
      --border: ${t.border};
      --font-family: ${t.fontFamily};
      --border-radius: ${t.borderRadius};
      --spacing: ${t.spacing};
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: ${t.fontFamily};
      line-height: normal;
      letter-spacing: normal;
    }

    button {
      cursor: pointer;
      border: none;
      outline: none;
      background: none;
      font-family: ${t.fontFamily};
      font-size: 14px;
    }

    a {
      text-decoration: none;
      color: inherit;
    }
  `,e.appendChild(n)},a=`.toast-container{z-index:999999;flex-direction:column;gap:12px;display:flex;position:fixed;bottom:24px;right:24px}.toast{background:var(--background);color:var(--text);border:1px solid var(--border);border-radius:var(--border-radius);padding:var(--spacing);align-items:flex-start;gap:12px;min-width:300px;max-width:400px;animation:.3s slideIn;display:flex;box-shadow:0 4px 12px #00000026}.toast-content{flex:1}.toast-title{color:var(--text);margin-bottom:4px;font-size:14px;font-weight:600}.toast-body{color:var(--text);opacity:.8;font-size:13px}.toast-cta{background:var(--primary);color:var(--on-primary);border-radius:calc(var(--border-radius) / 2);margin-top:8px;padding:6px 12px;font-size:13px;font-weight:500;text-decoration:none;display:inline-block}.toast-dismiss{color:var(--text);opacity:.5;padding:0 4px;font-size:18px}.toast-dismiss:hover{opacity:1}.toast.hiding{animation:.3s forwards slideOut}.toast-container{pointer-events:none}.toast{pointer-events:auto}@keyframes slideIn{0%{opacity:0;transform:translate(100%)}to{opacity:1;transform:translate(0)}}@keyframes slideOut{0%{opacity:1;transform:translate(0)}to{opacity:0;transform:translate(100%)}}`,o=e=>{if(e.querySelector(`#toast-styles`))return;let t=e.ownerDocument.createElement(`style`);t.id=`toast-styles`,t.textContent=a,e.appendChild(t)},s=e=>{let t=e.querySelector(`.toast-container`);return t||(t=e.ownerDocument.createElement(`div`),t.className=`toast-container`,e.appendChild(t)),t},c=e=>{if(e.classList.contains(`hiding`))return;e.classList.add(`hiding`);let t=()=>e.remove();e.addEventListener(`animationend`,t,{once:!0}),setTimeout(t,400)},l=(e,t,n)=>{o(e);let r=e.ownerDocument,i=s(e),a=r.createElement(`div`);a.className=`toast`,a.innerHTML=`
    <div class="toast-content">
      ${t.title?`<div class="toast-title">${t.title}</div>`:``}
      ${t.body?`<div class="toast-body">${t.body}</div>`:``}
      ${t.cta?`<a class="toast-cta" href="${t.cta.url}">${t.cta.label||n.cta}</a>`:``}
    </div>
    <button class="toast-dismiss">&times;</button>
  `,a.querySelector(`.toast-dismiss`).addEventListener(`click`,()=>{c(a)}),i.appendChild(a),setTimeout(()=>{a.isConnected&&c(a)},5e3)},u=`.modal-backdrop{z-index:999999;background:#00000080;justify-content:center;align-items:center;animation:.2s fadeIn;display:flex;position:fixed;inset:0}.modal{background:var(--background);color:var(--text);border-radius:var(--border-radius);padding:var(--spacing);width:90%;min-width:320px;max-width:480px;animation:.2s scaleIn;box-shadow:0 8px 32px #0003}.modal-header{justify-content:space-between;align-items:center;margin-bottom:12px;display:flex}.modal-title{color:var(--text);font-size:18px;font-weight:600}.modal-dismiss{color:var(--text);opacity:.5;padding:0 4px;font-size:22px}.modal-dismiss:hover{opacity:1}.modal-body{color:var(--text);opacity:.8;margin-bottom:20px;font-size:14px;line-height:1.6}.modal-footer{justify-content:flex-end;gap:8px;display:flex}.modal-cta{background:var(--primary);color:var(--on-primary);border-radius:calc(var(--border-radius) / 2);text-align:center;padding:10px 20px;font-size:14px;font-weight:500;text-decoration:none;display:inline-block}.modal-backdrop.hiding{animation:.2s forwards fadeOut}.modal-backdrop.hiding .modal{animation:.2s forwards scaleOut}.modal-backdrop{pointer-events:auto}@keyframes fadeIn{0%{opacity:0}to{opacity:1}}@keyframes fadeOut{0%{opacity:1}to{opacity:0}}@keyframes scaleIn{0%{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}@keyframes scaleOut{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.95)}}`,d=e=>{if(e.querySelector(`#modal-styles`))return;let t=e.ownerDocument.createElement(`style`);t.id=`modal-styles`,t.textContent=u,e.appendChild(t)},f=e=>{if(e.classList.contains(`hiding`))return;e.classList.add(`hiding`);let t=()=>e.remove();e.addEventListener(`animationend`,t,{once:!0}),setTimeout(t,300)},p=(e,t)=>{let n=e.getRootNode(),r=e.querySelectorAll(`button, a, input, [tabindex]`),i=r[0],a=r[r.length-1];i?.focus(),e.addEventListener(`keydown`,e=>{if(e.key===`Escape`){f(t);return}if(e.key===`Tab`){let t=n.activeElement;e.shiftKey&&t===i?(e.preventDefault(),a.focus()):!e.shiftKey&&t===a&&(e.preventDefault(),i.focus())}})},m=(e,t,n)=>{d(e);let r=e.ownerDocument.createElement(`div`);r.className=`modal-backdrop`,r.innerHTML=`
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-header">
        ${t.title?`<div class="modal-title">${t.title}</div>`:``}
        <button class="modal-dismiss" aria-label="${n.dismiss}">&times;</button>
      </div>
      ${t.body?`<div class="modal-body">${t.body}</div>`:``}
      ${t.cta?`
        <div class="modal-footer">
          <a class="modal-cta" href="${t.cta.url}">
            ${t.cta.label||n.cta}
          </a>
        </div>
      `:``}
    </div>
  `,r.querySelector(`.modal-dismiss`).addEventListener(`click`,()=>{f(r)}),r.addEventListener(`click`,e=>{e.target===r&&f(r)}),e.appendChild(r),p(r.querySelector(`.modal`),r)},h=`.banner{padding:12px var(--spacing);background:var(--primary);color:var(--on-primary);z-index:999999;justify-content:space-between;align-items:center;gap:12px;font-size:14px;display:flex;position:fixed;left:0;right:0;box-shadow:0 2px 8px #00000026}.banner.top{animation:.3s slideDown;top:0}.banner.bottom{animation:.3s slideUp;bottom:0}.banner-content{flex:1;align-items:center;gap:12px;display:flex}.banner-title{font-size:14px;font-weight:600}.banner-body{opacity:.9;font-size:13px}.banner-cta{background:var(--on-primary);color:var(--primary);border-radius:calc(var(--border-radius) / 2);white-space:nowrap;padding:6px 14px;font-size:13px;font-weight:500;text-decoration:none;display:inline-block}.banner-dismiss{color:var(--on-primary);opacity:.7;flex-shrink:0;padding:0 4px;font-size:20px}.banner-dismiss:hover{opacity:1}.banner.hiding.top{animation:.3s forwards slideUpOut}.banner.hiding.bottom{animation:.3s forwards slideDownOut}.banner{pointer-events:auto}@keyframes slideDown{0%{opacity:0;transform:translateY(-100%)}to{opacity:1;transform:translateY(0)}}@keyframes slideUp{0%{opacity:0;transform:translateY(100%)}to{opacity:1;transform:translateY(0)}}@keyframes slideUpOut{0%{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-100%)}}@keyframes slideDownOut{0%{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(100%)}}`,g=e=>{if(e.querySelector(`#banner-styles`))return;let t=e.ownerDocument.createElement(`style`);t.id=`banner-styles`,t.textContent=h,e.appendChild(t)},_=e=>{if(e.classList.contains(`hiding`))return;e.classList.add(`hiding`);let t=()=>e.remove();e.addEventListener(`animationend`,t,{once:!0}),setTimeout(t,400)},v=(e,t,n)=>{g(e);let r=e.ownerDocument,i=e.querySelector(`.banner`);i&&i.remove();let a=t.position||`top`,o=r.createElement(`div`);o.className=`banner ${a}`,o.innerHTML=`
    <div class="banner-content">
      ${t.title?`<span class="banner-title">${t.title}</span>`:``}
      ${t.body?`<span class="banner-body">${t.body}</span>`:``}
      ${t.cta?`
        <a class="banner-cta" href="${t.cta.url}">
          ${t.cta.label||n.cta}
        </a>
      `:``}
    </div>
    <button class="banner-dismiss" aria-label="${n.dismiss}">&times;</button>
  `,o.querySelector(`.banner-dismiss`).addEventListener(`click`,()=>{_(o)}),e.appendChild(o)},y=null,b=null,x=(e,t)=>{y=e,b=t},S=e=>{let{component:t,payload:n}=e;if(!y){console.error(`Renderer not initialized`);return}switch(t){case`toast`:l(y,n,b);break;case`modal`:m(y,n,b);break;case`banner`:v(y,n,b);break;default:console.warn(`Unknown component: ${t}`)}},C=`http://localhost:4000`,w=e=>{let t=new EventSource(`${C}/connect?merchantId=${e}`);t.onopen=()=>{console.log(`SDK connected to server`)},t.onmessage=e=>{let t=JSON.parse(e.data);if(t.type===`connected`){console.log(`SSE connection confirmed`);return}S(t)},t.onerror=e=>{console.error(`SSE connection error:`,e),t.close()}};(()=>{let e=document.currentScript?.getAttribute(`data-merchant-id`);if(!e){console.error(`YourSdk: data-merchant-id is required`);return}let n=t(),a=r();i(a,n.theme),x(a,n.labels),w(e),console.log(`SDK initialized for merchant:`,e),console.log(`Config:`,n)})()})();