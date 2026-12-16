const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-CQwHR4Ht.js","assets/index-BMMUcnq5.css"])))=>i.map(i=>d[i]);
var c=Object.defineProperty;var d=(a,e,n)=>e in a?c(a,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):a[e]=n;var o=(a,e,n)=>d(a,typeof e!="symbol"?e+"":e,n);import{H as h,_ as m,c as u,e as i,f as p}from"./index-CQwHR4Ht.js";class g{constructor(){o(this,"element");o(this,"header");o(this,"store",null);o(this,"booking",null);o(this,"formPanel",null);o(this,"confirmPanel",null);o(this,"successPanel",null);o(this,"errorPanel",null);this.header=new h({currentPage:"cancelar",showBookingCTA:!1}),this.element=this.render(),this.cachePanels(),this.init()}render(){const e=document.createElement("main");e.id="conteudo",e.className="container booking-main",e.innerHTML=`
      ${this.header.getElement().outerHTML}

      <section class="booking-hero cancel-hero">
        <p class="eyebrow">Cancelamento</p>
        <h1>Cancelar <span>agendamento.</span></h1>
        <p>Insira o link de cancelamento ou use o link que recebeu por WhatsApp/e-mail.</p>
      </section>

      <div id="cancelArea">
        <div class="panel" id="formPanel">
          <span class="step">01</span>
          <h2>Link de cancelamento</h2>
          <p class="hint">Cole abaixo o link de cancelamento que você recebeu.</p>
          
          <label class="field" for="cancelUrl">Link de cancelamento
            <input type="url" id="cancelUrl" name="cancelUrl" required placeholder="https://...">
          </label>
          
          <div class="btn-group form-actions">
            <button class="btn btn-primary" type="button" id="loadBtn">Carregar agendamento</button>
            <a class="btn btn-outline" href="agendamento.html">Voltar ao agendamento</a>
          </div>
        </div>

        <div class="panel panel--form" id="confirmPanel" hidden>
          <span class="step">02</span>
          <h2>Confirmar cancelamento</h2>
          <p class="hint">Verifique os dados abaixo e confirme o cancelamento.</p>

          <div class="success-details" id="bookingDetails"></div>

          <div class="btn-group form-actions">
            <button class="btn btn-danger" type="button" id="confirmCancelBtn">Sim, cancelar agendamento</button>
            <button class="btn btn-outline" type="button" id="backBtn">Voltar</button>
          </div>
        </div>

        <div class="panel panel--success" id="successPanel" hidden>
          <div class="success-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>
          </div>
          <p class="eyebrow">Cancelado com sucesso</p>
          <h2>Seu agendamento foi cancelado.</h2>
          <p class="hint">O horário foi liberado para outros clientes.</p>

          <div class="btn-group form-actions">
            <a class="btn btn-primary" href="agendamento.html">Fazer novo agendamento</a>
            <a class="btn btn-outline" href="index.html">Voltar ao site</a>
          </div>
        </div>

        <div class="panel" id="errorPanel" hidden>
          <p class="eyebrow">Erro</p>
          <h2>Não foi possível cancelar.</h2>
          <p class="hint" id="errorMessage"></p>
          <div class="btn-group form-actions">
            <a class="btn btn-primary" href="agendamento.html">Tentar agendar novamente</a>
            <a class="btn btn-outline" href="index.html">Voltar ao site</a>
          </div>
        </div>
      </div>

      <footer class="booking-footer">
        <div class="container footer-inner">
          <span>Barbearia do Sheik · Unaí/MG</span>
          <nav class="footer-links" aria-label="Navegação do rodapé">
            <a href="index.html">Início</a>
            <a href="index.html#servicos">Serviços</a>
            <a href="index.html#contato">Contato</a>
          </nav>
        </div>
      </footer>
    `;const n=e.querySelector(".site-header");return n&&n.replaceWith(this.header.getElement()),e}cachePanels(){this.formPanel=this.element.querySelector("#formPanel"),this.confirmPanel=this.element.querySelector("#confirmPanel"),this.successPanel=this.element.querySelector("#successPanel"),this.errorPanel=this.element.querySelector("#errorPanel")}async init(){try{const{loadStoreConfig:n}=await m(async()=>{const{loadStoreConfig:s}=await import("./index-CQwHR4Ht.js").then(l=>l.l);return{loadStoreConfig:s}},__vite__mapDeps([0,1])),t=await n();this.store=await u(t)}catch(n){console.error("Store init error:",n)}this.bindEvents();const e=new URLSearchParams(window.location.search);if(e.has("id")&&e.has("token")){const n=window.location.href;this.element.querySelector("#cancelUrl").value=n,await this.loadBooking(n)}}bindEvents(){const e=this.element.querySelector("#loadBtn"),n=this.element.querySelector("#confirmCancelBtn"),t=this.element.querySelector("#backBtn");e?.addEventListener("click",()=>this.handleLoad()),n?.addEventListener("click",()=>this.handleConfirm()),t?.addEventListener("click",()=>this.showForm())}async handleLoad(){const e=this.element.querySelector("#cancelUrl"),n=e?.value?.trim();if(!n){e.setCustomValidity("Cole o link de cancelamento."),e.reportValidity(),e.addEventListener("input",()=>e.setCustomValidity(""),{once:!0});return}e.setCustomValidity(""),await this.loadBooking(n)}async loadBooking(e){try{const n=new URL(e),t=n.searchParams.get("id"),s=n.searchParams.get("token");if(!t||!s)throw new Error("Link de cancelamento inválido.");if(!this.store)throw new Error("Sistema indisponível. Tente novamente.");if(this.booking=await this.store.getBookingByCancelToken(s),!this.booking||this.booking.id!==t)throw new Error("Agendamento não encontrado ou link inválido.");if(this.booking.status==="cancelled")throw new Error("Este agendamento já foi cancelado.");this.showConfirm()}catch(n){this.showError(n.message)}}showConfirm(){if(!this.booking)return;const e=this.element.querySelector("#bookingDetails");e&&(e.innerHTML=`
        <div><span>Nome</span><strong>${i(this.booking.name)}</strong></div>
        <div><span>Data</span><strong>${i(p(this.booking.date))}</strong></div>
        <div><span>Horário</span><strong>${this.booking.time} – ${this.getSlotEnd(this.booking.time)}</strong></div>
        <div><span>Serviço</span><strong>${i(this.booking.service)}</strong></div>
      `),this.hideAllPanels(),this.confirmPanel.hidden=!1}showForm(){this.hideAllPanels(),this.formPanel.hidden=!1}async handleConfirm(){if(!this.booking||!this.store)return;const e=this.element.querySelector("#confirmCancelBtn"),n=e.textContent;e.disabled=!0,e.textContent="Cancelando...";try{await this.store.cancelBooking(this.booking.id,this.booking.cancelToken),this.showSuccess()}catch(t){console.error(t),this.showError("Não foi possível cancelar. Tente novamente.")}finally{e.disabled=!1,e.textContent=n}}showSuccess(){this.hideAllPanels(),this.successPanel.hidden=!1}showError(e){const n=this.element.querySelector("#errorMessage");n&&(n.textContent=e),this.hideAllPanels(),this.errorPanel.hidden=!1}hideAllPanels(){this.formPanel.hidden=!0,this.confirmPanel.hidden=!0,this.successPanel.hidden=!0,this.errorPanel.hidden=!0}getSlotEnd(e){const[n,t]=e.split(":").map(Number),s=n*60+t+40;return`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`}getElement(){return this.element}mount(e){e.appendChild(this.element)}}const r=document.getElementById("app");r&&new g().mount(r);
