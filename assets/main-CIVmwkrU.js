const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-CQwHR4Ht.js","assets/index-BMMUcnq5.css"])))=>i.map(i=>d[i]);
var N=Object.defineProperty;var A=(d,e,t)=>e in d?N(d,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):d[e]=t;var r=(d,e,t)=>A(d,typeof e!="symbol"?e+"":e,t);import{H as x,S as v,B as S,T as b,i as T,M as y,e as u,s as P,w as D,a as B,v as F,b as H,d as V,_ as $,c as M,g as I,t as g,h as f,n as _,j as w,f as L,k}from"./index-CQwHR4Ht.js";class O{constructor(e){r(this,"element");this.props=e,this.element=this.render(),this.bindEvents()}render(){const{service:e,index:t}=this.props,s=String(t+1).padStart(2,"0"),a=e.category.toUpperCase(),i=document.createElement("article");return i.className="card",i.innerHTML=`
      <div class="card-photo">
        <img src="${this.getServiceImage(e.id)}" 
             alt="${e.name}" 
             loading="lazy" 
             decoding="async">
      </div>
      <span class="card-num">${s} / ${a}</span>
      <h3>${e.name}</h3>
      <p>${e.description||this.getDefaultDescription(e.category)}</p>
      <div class="card-bottom">
        <div class="price">R$ ${e.price.toLocaleString("pt-BR")}<small>Valor ilustrativo</small></div>
        <a class="arrow" href="agendamento.html?servico=${encodeURIComponent(e.name)}" aria-label="Agendar ${e.name}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14m-6-6 6 6-6 6"/>
          </svg>
        </a>
      </div>
    `,i}getServiceImage(e){const t={"corte-classico":"https://images.pexels.com/photos/7447132/pexels-photo-7447132.jpeg?auto=compress&cs=tinysrgb&w=700","degrade-premium":"https://images.pexels.com/photos/33448215/pexels-photo-33448215.jpeg?auto=compress&cs=tinysrgb&w=700","corte-barba":"https://images.pexels.com/photos/12706272/pexels-photo-12706272.jpeg?auto=compress&cs=tinysrgb&w=700","barba-esculpida":"https://images.pexels.com/photos/19287848/pexels-photo-19287848.jpeg?auto=compress&cs=tinysrgb&w=700","ritual-sheik":"https://images.pexels.com/photos/10775082/pexels-photo-10775082.jpeg?auto=compress&cs=tinysrgb&w=700"};return t[e]||t["corte-classico"]}getDefaultDescription(e){return{corte:"Linhas limpas e um acabamento atemporal.",barba:"Contorno definido com navalha e toalha quente.",combo:"O visual completo em uma única visita.",ritual:"Toalha quente, óleos premium e toque final."}[e]}bindEvents(){this.element.querySelector(".arrow")?.addEventListener("click",t=>{this.props.onBook&&(t.preventDefault(),this.props.onBook(this.props.service.id))})}getElement(){return this.element}}class W{constructor(){r(this,"element");r(this,"header");this.header=new x({currentPage:"#inicio",showBookingCTA:!0}),this.element=this.render(),this.bindEvents()}render(){const e=document.createElement("main");e.id="conteudo",e.innerHTML=`
      ${this.header.getElement().outerHTML}
      
      <section class="hero" id="inicio">
        <div class="container hero-grid">
          <div class="hero-copy">
            <p class="eyebrow">Unaí · MG — Atendimento exclusivo</p>
            <h1>Barbearia <span>do Sheik.</span></h1>
            <p>Cortes precisos, barba esculpida e um acabamento que mistura a tradição da barbearia clássica ao requinte de um ritual de luxo.</p>
            <div class="btn-group">
              <a class="btn btn-primary" href="#servicos">Explorar serviços ↓</a>
              <a class="btn btn-outline booking" href="agendamento.html">Agendar atendimento ↗</a>
            </div>
            <p class="hero-note">Cada visita é tratada como uma experiência — com tempo, cuidado e atenção a cada detalhe.</p>
          </div>
          <div class="hero-art">
            <div class="arch"><div class="arch-inner">
              <img src="https://images.pexels.com/photos/7518742/pexels-photo-7518742.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                   alt="Barbeiro aparando a barba de um cliente" 
                   fetchpriority="high" 
                   decoding="async">
            </div></div>
            <div class="seal" aria-hidden="true">Ritual <span>de luxo</span> Sheik</div>
            <p class="art-credit">Foto ilustrativa · <a href="https://www.pexels.com/photo/a-man-getting-his-hair-cut-at-a-barber-shop-7518742/" target="_blank" rel="noopener noreferrer">Pavel Danilyuk / Pexels</a></p>
          </div>
        </div>
      </section>

      <div class="strip"><div class="container">
        <span class="strip-item"><i aria-hidden="true"></i>Cortes de precisão</span>
        <span class="strip-item"><i aria-hidden="true"></i>Barba esculpida</span>
        <span class="strip-item"><i aria-hidden="true"></i>Atendimento exclusivo</span>
      </div></div>

      <section class="section services" id="servicos"><div class="container">
        <div class="section-head">
          <p class="eyebrow">O menu do sheik</p>
          <h2>Serviços em destaque</h2>
          <p class="lede">Uma seleção de cortes, barbas e rituais para diferentes estilos. Os valores abaixo são ilustrativos — confirme com a barbearia ao agendar.</p>
        </div>
        <div class="cards" id="servicesGrid"></div>
        <p class="note">Serviços e preços apresentados apenas como exemplo. Consulte a barbearia para confirmar a lista completa e os valores vigentes.</p>
      </div></section>

      <section class="section" id="sobre"><div class="container about-grid">
        <figure class="about-art arch"><div class="arch-inner">
          <img src="https://images.pexels.com/photos/7518728/pexels-photo-7518728.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Interior de uma barbearia com cadeiras e espelhos" decoding="async">
        </div></figure>
        <div class="about-copy">
          <div class="ornament" aria-hidden="true">◈</div>
          <p class="eyebrow">A experiência</p>
          <h2>Sua cadeira, seu trono.</h2>
          <p>Na Barbearia do Sheik, cada atendimento é conduzido como um ritual: ambiente reservado, produtos selecionados e atenção a cada detalhe do seu visual.</p>
          <p>A ideia é simples — unir a tradição da barbearia clássica ao requinte que inspira o tema sheik, sem abrir mão da praticidade de um bom corte.</p>
          <div class="callout">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 2.5 14 9l6.5 2-6.5 2-2 6.5-2-6.5L3.5 11 10 9Z"/><path d="M19 3v4m-2-2h4"/></svg>
            <span>Aqui, o luxo está no detalhe: do primeiro corte ao último toque de acabamento.</span>
          </div>
        </div>
      </div></section>

      <section class="section gallery" id="galeria"><div class="container">
        <div class="section-head">
          <p class="eyebrow">Inspire-se</p>
          <h2>Detalhes que fazem o estilo</h2>
          <p class="lede">Referências visuais de cortes e cuidados masculinos. As imagens são ilustrativas e não mostram o espaço da barbearia.</p>
        </div>
        <div class="gallery-grid">
          <figure class="gcard"><div class="visual"><img src="https://images.pexels.com/photos/19050581/pexels-photo-19050581.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Corte com máquina e pente em andamento" decoding="async"></div><figcaption class="caption"><h3>Corte em andamento</h3><span>Rahib Hamidov / Pexels</span></figcaption></figure>
          <figure class="gcard"><div class="visual"><img src="https://images.pexels.com/photos/7447132/pexels-photo-7447132.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Detalhe do corte em um cliente de perfil" decoding="async"></div><figcaption class="caption"><h3>Detalhe do corte</h3><span>Gustavo Fring / Pexels</span></figcaption></figure>
          <figure class="gcard"><div class="visual"><img src="https://images.pexels.com/photos/20785317/pexels-photo-20785317.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Interior de barbearia com cadeiras e espelhos" decoding="async"></div><figcaption class="caption"><h3>Ambiente de barbearia</h3><span>František Čaník / Pexels</span></figcaption></figure>
        </div>
        <p class="note">Fotos de banco usadas apenas como referência visual; não representam a Barbearia do Sheik.</p>
      </div></section>

      <section class="section" id="diferenciais"><div class="container">
        <div class="section-head">
          <p class="eyebrow">O que nos define</p>
          <h2>Por que escolher a Sheik</h2>
          <p class="lede">Três compromissos que transformam um simples corte em uma experiência de luxo.</p>
        </div>
        <div class="quotes">
          <article class="quote feature">
            <span class="feature-num">01 / PRECISÃO</span>
            <span class="feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.2 7.7 20 18M8.2 16.3 20 6"/></svg></span>
            <h3>Precisão no corte</h3>
            <p>Linhas, transições e acabamento conferidos em cada detalhe — do degradê ao último ajuste.</p>
          </article>
          <article class="quote feature">
            <span class="feature-num">02 / PRODUTOS</span>
            <span class="feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2.5 14 9l6.5 2-6.5 2-2 6.5-2-6.5L3.5 11 10 9Z"/><path d="M19 3v4m-2-2h4"/></svg></span>
            <h3>Produtos premium</h3>
            <p>Óleos, pomadas e toalha quente selecionados para cuidar do cabelo e da barba.</p>
          </article>
          <article class="quote feature">
            <span class="feature-num">03 / EXPERIÊNCIA</span>
            <span class="feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m3 7 4 4 5-7 5 7 4-4-2 11H5Z"/><path d="M5 20h14"/></svg></span>
            <h3>Atendimento reservado</h3>
            <p>Tempo, atenção e um ambiente pensado para você sair com o visual que deseja.</p>
          </article>
        </div>
      </div></section>

      <section class="section contact" id="contato"><div class="container contact-grid">
        <aside class="contact-card">
          <p class="eyebrow">Localização</p>
          <h3>Venha nos visitar</h3>
          <p>Unaí — MG. Confirme o endereço completo e o ponto de referência com a barbearia antes de publicar.</p>
          <a class="btn btn-primary booking" href="agendamento.html">Agendar horário online ↗</a>
          <a class="btn btn-outline" href="#" data-wa="Olá! Gostaria de agendar um horário na Barbearia do Sheik em Unaí.">Falar no WhatsApp ↗</a>
          <a class="btn btn-outline" href="https://www.google.com/maps/search/?api=1&query=Barbearia%20do%20Sheik%2C%20Una%C3%AD%20-%20MG" target="_blank" rel="noopener noreferrer">Abrir no mapa ↗</a>
          <p class="setup-note">Antes de publicar: informe o endereço completo e troque o WhatsApp de exemplo.</p>
        </aside>
      </div></section>

      <footer class="site-footer"><div class="container foot-top">
        <span class="foot-brand">Barbearia do Sheik</span>
        <nav class="foot-links" aria-label="Navegação do rodapé">
          <a href="#servicos">Serviços</a><a href="#sobre">Sobre</a><a href="#galeria">Galeria</a><a href="#diferenciais">Diferenciais</a><a href="agendamento.html">Agendar</a><a href="#contato">Contato</a><a href="#inicio">Voltar ao topo ↑</a>
        </nav>
      </div><div class="container foot-bottom">
        <p>Fotos, valores e dados de contato são ilustrativos.</p>
        <p>Barbearia do Sheik · <span id="year">2026</span></p>
      </div></footer>
    `;const t=e.querySelector("#servicesGrid");t&&v.forEach((i,o)=>{const n=new O({service:i,index:o});t.appendChild(n.getElement())});const s=e.querySelector("#year");s&&(s.textContent=new Date().getFullYear().toString());const a=e.querySelector(".site-header");return a&&a.replaceWith(this.header.getElement()),this.setupWhatsAppLinks(e),e}setupWhatsAppLinks(e){const t=S.whatsapp;e.querySelectorAll("[data-wa]").forEach(s=>{const a=s,i=a.dataset.wa||"";a.href=`https://wa.me/${t}?text=${encodeURIComponent(i)}`})}bindEvents(){this.element.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener("click",t=>{const s=e.getAttribute("href");if(s&&s.length>1){const a=document.querySelector(s);a&&(t.preventDefault(),a.scrollIntoView({behavior:"smooth",block:"start"}))}})})}getElement(){return this.element}mount(e){e.appendChild(this.element)}}class j{constructor(e){r(this,"element");this.props=e,this.element=this.render(),this.bindEvents()}render(){const{date:e,availability:t,selectedTime:s,isLoading:a,closed:i}=this.props,o=document.createElement("div");return o.className="panel",o.innerHTML=`
      <span class="step">02</span>
      <h2 id="timeTitle">Escolha o horário</h2>
      <div id="slots" class="slots" role="group" aria-label="Horários disponíveis">
        ${a?this.renderLoading():this.renderSlots(t,s,e,i)}
      </div>
      <p class="hint" id="slotsHint" aria-live="polite">
        ${a?"Carregando horários...":this.getHintText(t,e,i)}
      </p>
    `,o}renderLoading(){return Array.from({length:15},()=>`
      <div class="slot skeleton" aria-hidden="true">
        <div class="slot-time skeleton-text"></div>
        <div class="slot-free skeleton-text"></div>
      </div>
    `).join("")}renderSlots(e,t,s,a){return b.map(i=>{const o=e[i]||{seat1:null,seat2:null},n=+!!o.seat1+ +!!o.seat2,l=Math.max(0,y-n),c=T(s,i),m=!!a||l===0||c,h=a?"Fechado":l===0?"Lotado":c?"Horário passou":`${l} vaga${l>1?"s":""}`,p=t===i;return`
        <button 
          type="button" 
          class="slot${m?" is-disabled":""}${p?" is-selected":""}" 
          data-time="${i}" 
          ${m?"disabled":""} 
          aria-pressed="${p}"
          aria-label="${i}, ${h}${p?", selecionado":""}"
        >
          <span class="slot-time">${i}</span>
          <span class="slot-free">${h}</span>
        </button>
      `}).join("")}getHintText(e,t,s){if(s)return"Não há atendimento nesta data. Escolha de segunda a sábado.";const a=b.filter(i=>{const o=e[i]||{seat1:null,seat2:null};return+!!o.seat1+ +!!o.seat2<y&&!T(t,i)}).length;return a===0?"Todos os horários estão lotados para esta data. Tente outro dia.":`Escolha um horário. Cada sessão dura 40 minutos e há ${y} vagas por horário. ${a} horários disponíveis.`}bindEvents(){this.element.querySelectorAll("button[data-time]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.time;this.props.onSelect(t)})})}getElement(){return this.element}update(e){Object.assign(this.props,e);const t=this.render();this.element.replaceWith(t),this.element=t,this.bindEvents()}}class R{constructor(e){r(this,"element");r(this,"form",null);this.props=e,this.element=this.render(),this.bindEvents()}render(){const{services:e,selectedServiceId:t,isLoading:s,error:a}=this.props,i=document.createElement("div");return i.className="panel panel--form",i.innerHTML=`
      <span class="step">03</span>
      <h2 id="dataTitle">Seus dados</h2>
      <div class="selection-summary" id="selectionSummary"></div>

      <form id="bookingForm" novalidate>
        <div class="form-grid">
          <label class="field" for="name">Nome completo
            <input id="name" name="name" type="text" autocomplete="name" maxlength="80" required placeholder="Como podemos te chamar?">
          </label>
          <label class="field" for="phone">WhatsApp
            <input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" required placeholder="(61) 99999-9999">
          </label>
          <label class="field span-2" for="service">Serviço
            <select id="service" name="service" required>
              <option value="">Selecione o serviço</option>
              ${e.map(o=>`
                <option value="${u(o.id)}" ${o.id===t?"selected":""}>
                  ${u(o.name)} — R$ ${o.price.toLocaleString("pt-BR")}
                </option>
              `).join("")}
            </select>
          </label>
          <label class="field span-2" for="notes">Observações (opcional)
            <textarea id="notes" name="notes" maxlength="500" rows="3" placeholder="Alguma preferência ou informação importante?"></textarea>
          </label>
          <div class="honeypot" aria-hidden="true">
            <label for="website">Não preencha este campo</label>
            <input id="website" name="website" type="text" tabindex="-1" autocomplete="off">
          </div>
        </div>

        <div class="checkbox consent">
          <input type="checkbox" id="consent" name="consent" value="on" required>
          <label for="consent">Autorizo o uso do meu nome e WhatsApp apenas para organizar este agendamento.</label>
        </div>

        ${a?`<p class="form-error" id="formError" role="alert">${u(a)}</p>`:'<p class="form-error" id="formError" role="alert" hidden></p>'}

        <div class="btn-group form-actions">
          <button class="btn btn-primary" type="submit" id="submitBtn" ${s?"disabled":""}>
            ${s?'<span class="spinner" aria-hidden="true"></span> Reservando...':"Confirmar agendamento"}
          </button>
          <a class="btn btn-outline" id="waFallback" href="#" target="_blank" rel="noopener">Falar no WhatsApp</a>
        </div>
      </form>
    `,this.updateSelectionSummary(i),this.updateWhatsAppLink(i),i}updateSelectionSummary(e){const{selectedDate:t,selectedTime:s}=this.props,a=this.props.services.find(o=>o.id===this.props.selectedServiceId),i=e.querySelector("#selectionSummary");i&&(i.innerHTML=`
        <div><span>Data</span><strong>${u(this.formatDateLong(t))}</strong></div>
        <div><span>Horário</span><strong>${s} – ${P(s)}</strong></div>
        <div><span>Serviço</span><strong>${u(a?.name||"Serviço a confirmar")}</strong></div>
      `)}updateWhatsAppLink(e){const t=e.querySelector("#waFallback");t&&(t.href=D(S.whatsapp,"Olá! Gostaria de agendar um horário na Barbearia do Sheik."))}formatDateLong(e){return new Date(e+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long",year:"numeric"}).replace(/^\w/,s=>s.toUpperCase())}bindEvents(){this.form=this.element.querySelector("#bookingForm");const e=this.element.querySelector("#phone"),t=this.element.querySelector("#service");e?.addEventListener("blur",()=>{e.value&&(e.value=B(e.value))}),t?.addEventListener("change",()=>{this.props.selectedServiceId=t.value,this.updateSelectionSummary(this.element)}),this.form?.addEventListener("submit",async s=>{s.preventDefault(),await this.handleSubmit()})}async handleSubmit(){if(!this.form)return;const e=new FormData(this.form);if(e.get("website"))return;const s=e.get("name")?.trim()||"",a=e.get("phone")||"",i=e.get("service")||"",o=e.get("notes")||"",n=e.get("consent")==="on",l=F(s);if(!l.valid){this.showError(l.error);return}const c=H(a);if(!c.valid){this.showError(c.error);return}const m=V(i,"Serviço");if(!m.valid){this.showError(m.error);return}if(!n){this.showError("Marque a autorização para usar seus dados neste agendamento.");return}const h=this.element.querySelector("#submitBtn"),p=h.innerHTML;h.disabled=!0,h.innerHTML='<span class="spinner" aria-hidden="true"></span> Reservando...',this.hideError();try{await this.props.onSubmit({name:s,phone:a,serviceId:i,notes:o,consent:n})}catch(C){this.showError(C.message||"Não foi possível concluir o agendamento.")}finally{h.disabled=!1,h.innerHTML=p}}showError(e){const t=this.element.querySelector("#formError");t&&(t.textContent=e,t.hidden=!1)}hideError(){const e=this.element.querySelector("#formError");e&&(e.hidden=!0,e.textContent="")}getElement(){return this.element}update(e){Object.assign(this.props,e);const t=this.render();this.element.replaceWith(t),this.element=t,this.bindEvents()}}class U{constructor(){r(this,"element");r(this,"header");r(this,"store",null);r(this,"selectedDate","");r(this,"selectedTime","");r(this,"selectedServiceId","");r(this,"availability",{});r(this,"booking",null);r(this,"slotPicker",null);r(this,"bookingForm",null);r(this,"els",{modeNotice:null,setupNotice:null,dateInput:null,dateHint:null,slotsContainer:null,slotsHint:null,formPanel:null,successPanel:null,successDetails:null,cancelUrl:null,copyCancel:null,copyFeedback:null,newBooking:null,successWa:null});this.header=new x({currentPage:"agendamento",showBookingCTA:!1}),this.element=this.render(),this.bindEvents(),this.init()}render(){const e=document.createElement("main");e.id="conteudo",e.className="container booking-main",e.innerHTML=`
      ${this.header.getElement().outerHTML}

      <section class="booking-hero">
        <p class="eyebrow">Agenda online</p>
        <h1>Reserve seu <span>horário.</span></h1>
        <p>Escolha o dia, o horário e o serviço. Atendemos de segunda a sábado, das 08h às 18h, com sessões de 40 minutos.</p>
      </section>

      <div id="modeNotice" class="notice notice-info" role="status" hidden></div>
      <div id="setupNotice" class="notice notice-warn" role="alert" hidden></div>

      <div id="bookingArea">
        <div class="booking-grid">
          <section class="panel" aria-labelledby="dateTitle">
            <span class="step">01</span>
            <h2 id="dateTitle">Escolha o dia</h2>
            <label class="field" for="date">Data
              <input type="date" id="date" name="date" required>
            </label>
            <p class="hint" id="dateHint">Segunda a sábado, das 08h às 18h.</p>
          </section>

          <section aria-labelledby="timeTitle" id="timePanel">
            <!-- SlotPicker will be mounted here -->
          </section>
        </div>

        <section class="panel panel--form" id="formPanel" aria-labelledby="dataTitle" hidden>
          <!-- BookingForm will be mounted here -->
        </section>

        <section class="panel panel--success" id="successPanel" aria-labelledby="successTitle" hidden>
          <div class="success-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>
          </div>
          <p class="eyebrow">Agendamento confirmado</p>
          <h2 id="successTitle">Seu horário está reservado.</h2>
          <p class="hint">Guarde o link de cancelamento abaixo. Se precisar desmarcar, use ele para liberar o horário.</p>

          <div class="success-details" id="successDetails"></div>

          <div class="cancel-box">
            <label for="cancelUrl">Link de cancelamento</label>
            <div class="cancel-row">
              <input id="cancelUrl" type="text" readonly>
              <button class="btn btn-outline" type="button" id="copyCancel">Copiar</button>
            </div>
            <p class="copy-feedback" id="copyFeedback" aria-live="polite"></p>
          </div>

          <div class="btn-group form-actions">
            <a class="btn btn-primary" id="successWa" href="#" target="_blank" rel="noopener">Confirmar no WhatsApp</a>
            <button class="btn btn-outline" type="button" id="newBooking">Fazer outro agendamento</button>
          </div>
        </section>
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
    `;const t=e.querySelector(".site-header");return t&&t.replaceWith(this.header.getElement()),this.cacheElements(e),e}cacheElements(e){this.els.modeNotice=e.querySelector("#modeNotice"),this.els.setupNotice=e.querySelector("#setupNotice"),this.els.dateInput=e.querySelector("#date"),this.els.dateHint=e.querySelector("#dateHint"),this.els.slotsContainer=e.querySelector("#timePanel"),this.els.slotsHint=e.querySelector("#slotsHint"),this.els.formPanel=e.querySelector("#formPanel"),this.els.successPanel=e.querySelector("#successPanel"),this.els.successDetails=e.querySelector("#successDetails"),this.els.cancelUrl=e.querySelector("#cancelUrl"),this.els.copyCancel=e.querySelector("#copyCancel"),this.els.copyFeedback=e.querySelector("#copyFeedback"),this.els.newBooking=e.querySelector("#newBooking"),this.els.successWa=e.querySelector("#successWa")}async init(){try{const{loadStoreConfig:i}=await $(async()=>{const{loadStoreConfig:n}=await import("./index-CQwHR4Ht.js").then(l=>l.l);return{loadStoreConfig:n}},__vite__mapDeps([0,1])),o=await i();this.store=await M(o),this.store.getMode()==="demo"&&this.showDemoNotice()}catch(i){console.error("Store init error:",i),this.showSetupNotice();return}this.setupDateLimits();const e=I("servico"),t=v.find(i=>i.name===e);t&&(this.selectedServiceId=t.id);const s=g(),a=b[b.length-1];this.selectedDate=f(s)&&!this.isPastSlot(s,a)?s:_(w(s,1)),this.els.dateInput&&(this.els.dateInput.value=this.selectedDate),await this.loadAvailability(),this.mountSlotPicker()}setupDateLimits(){const e=g();this.els.dateInput&&(this.els.dateInput.min=e,this.els.dateInput.max=w(e,60))}async loadAvailability(){if(!this.store)return;if(!this.selectedDate){this.setDateHint("Selecione uma data no calendário."),this.renderEmptySlots("Escolha uma data para ver os horários disponíveis.");return}const e=g();if(this.selectedDate<e){this.setDateHint("Escolha uma data a partir de hoje."),this.renderEmptySlots("Não é possível agendar em uma data passada.");return}if(this.selectedDate>w(e,60)){this.setDateHint("Escolha uma data dentro dos próximos 60 dias."),this.renderEmptySlots("Data fora do período de agendamento.");return}if(!f(this.selectedDate)){this.setDateHint("Domingos fechados. Escolha de segunda a sábado."),this.renderEmptySlots("Não há atendimento neste dia.");return}this.setDateHint("Segunda a sábado, das 08h às 18h."),this.setSlotsHint("Carregando horários..."),this.renderLoadingSlots();try{this.availability=await this.store.getSlotAvailability(this.selectedDate),this.slotPicker?.update({availability:this.availability,date:this.selectedDate,selectedTime:this.selectedTime,isLoading:!1,closed:!1}),this.setSlotsHint(this.getSlotsHintText())}catch(t){console.error(t),this.slotPicker?.update({isLoading:!1}),this.setSlotsHint("Não foi possível carregar os horários. Tente novamente.")}}mountSlotPicker(){this.els.slotsContainer&&(this.slotPicker=new j({date:this.selectedDate,availability:this.availability,selectedTime:this.selectedTime,onSelect:e=>this.selectTime(e),closed:!f(this.selectedDate)}),this.els.slotsContainer.appendChild(this.slotPicker.getElement()))}selectTime(e){f(this.selectedDate)&&(this.isPastSlot(this.selectedDate,e)||(this.selectedTime=e,this.showForm()))}showForm(){!this.els.formPanel||!this.store||(this.els.formPanel.innerHTML="",this.bookingForm=new R({services:[...v],selectedServiceId:this.selectedServiceId,selectedDate:this.selectedDate,selectedTime:this.selectedTime,onSubmit:e=>this.handleSubmit(e),onCancel:()=>this.resetBooking()}),this.els.formPanel.appendChild(this.bookingForm.getElement()),this.els.formPanel.hidden=!1,this.els.formPanel.scrollIntoView({behavior:"smooth",block:"start"}))}async handleSubmit(e){if(!this.store||!this.selectedTime)return;const t=v.find(s=>s.id===e.serviceId);if(!t)throw new Error("Serviço inválido");try{this.booking=await this.store.createBooking({date:this.selectedDate,time:this.selectedTime,name:e.name,phone:e.phone,service:t.name,serviceId:t.id,notes:e.notes}),this.showSuccess(),await this.loadAvailability()}catch(s){throw s.code==="SLOT_FULL"?new Error("Esse horário acabou de ser preenchido. Escolha outro horário."):s}}showSuccess(){if(!this.booking||!this.els.successPanel||!this.els.successDetails||!this.els.cancelUrl)return;const e=new URLSearchParams({id:this.booking.id,token:this.booking.cancelToken,seat:String(this.booking.seat),date:this.booking.date,time:this.booking.time,service:this.booking.service}),t=new URL("cancelar.html",window.location.href);t.search=e.toString(),this.els.successDetails.innerHTML=`
      <div><span>Nome</span><strong>${u(this.booking.name)}</strong></div>
      <div><span>Data</span><strong>${u(L(this.booking.date))}</strong></div>
      <div><span>Horário</span><strong>${this.booking.time} – ${P(this.booking.time)}</strong></div>
      <div><span>Serviço</span><strong>${u(this.booking.service)}</strong></div>
      <div><span>WhatsApp</span><strong>${u(B(this.booking.phone))}</strong></div>
    `,this.els.cancelUrl.value=t.href,this.els.successWa&&(this.els.successWa.href=D(S.whatsapp,`Olá! Acabei de agendar ${this.booking.service} para ${L(this.booking.date)} às ${this.booking.time}. Meu nome é ${this.booking.name}.`)),this.els.formPanel&&(this.els.formPanel.hidden=!0),this.els.successPanel.hidden=!1,this.els.copyFeedback.textContent="",this.els.successPanel.scrollIntoView({behavior:"smooth",block:"start"})}resetBooking(){this.selectedTime="",this.booking=null,this.els.successPanel&&(this.els.successPanel.hidden=!0),this.els.formPanel&&(this.els.formPanel.hidden=!0,this.els.formPanel.innerHTML=""),this.bookingForm&&(this.bookingForm=null),this.els.slotsContainer?.scrollIntoView({behavior:"smooth",block:"start"}),this.loadAvailability()}async copyCancelLink(){if(!(!this.els.cancelUrl||!this.els.copyFeedback))try{await navigator.clipboard.writeText(this.els.cancelUrl.value),this.els.copyFeedback.textContent="Link copiado."}catch{this.els.cancelUrl.select(),document.execCommand("copy"),this.els.copyFeedback.textContent="Link copiado."}}bindEvents(){this.els.dateInput?.addEventListener("change",async()=>{this.selectedDate=this.els.dateInput.value,this.selectedTime="",this.els.formPanel&&(this.els.formPanel.hidden=!0,this.els.formPanel.innerHTML=""),this.els.successPanel.hidden=!0,this.bookingForm&&(this.bookingForm=null),await this.loadAvailability()}),this.els.copyCancel?.addEventListener("click",()=>this.copyCancelLink()),this.els.newBooking?.addEventListener("click",()=>this.resetBooking())}setDateHint(e){this.els.dateHint&&(this.els.dateHint.textContent=e)}setSlotsHint(e){this.els.slotsHint=this.element.querySelector("#slotsHint"),this.els.slotsHint&&(this.els.slotsHint.textContent=e)}renderLoadingSlots(){this.slotPicker&&this.slotPicker.update({isLoading:!0})}renderEmptySlots(e){this.slotPicker&&this.slotPicker.update({availability:{},isLoading:!1,closed:!0}),this.setSlotsHint(e)}getSlotsHintText(){const e=b.filter(t=>{const s=this.availability[t]||{seat1:null,seat2:null};return+!!s.seat1+ +!!s.seat2<y&&!this.isPastSlot(this.selectedDate,t)}).length;return e===0?"Todos os horários estão lotados para esta data. Tente outro dia.":`Escolha um horário. Cada sessão dura 40 minutos e há ${y} vagas por horário. ${e} horários disponíveis.`}isPastSlot(e,t){const s=g();if(e!==s)return!1;const[a,i]=t.split(":").map(Number),o=new Date;return o.setHours(a,i,0,0),o.getTime()<=Date.now()}showDemoNotice(){this.els.modeNotice&&(this.els.modeNotice.hidden=!1,this.els.modeNotice.textContent="Modo demonstração local: os agendamentos ficam somente neste navegador. Configure o Firebase para valer no site publicado.")}showSetupNotice(){this.els.setupNotice&&(this.els.setupNotice.hidden=!1,this.els.setupNotice.innerHTML=`O agendamento online ainda está em configuração. Fale com a barbearia pelo <a href="${D(S.whatsapp,"Olá! Gostaria de agendar um horário na Barbearia do Sheik.")}" target="_blank" rel="noopener">WhatsApp</a> para reservar.`),this.els.dateInput&&(this.els.dateInput.disabled=!0)}getElement(){return this.element}mount(e){e.appendChild(this.element)}}const G="sheik2026";class z{constructor(){r(this,"element");r(this,"header");r(this,"store",null);r(this,"bookings",[]);r(this,"availability",{});r(this,"currentDate",g());r(this,"currentStatus","all");r(this,"currentView","grid");r(this,"editingBooking",null);r(this,"els",{loginView:null,dashboardView:null,loginForm:null,loginError:null,adminDate:null,statusFilter:null,viewTabs:null,bookingsList:null,gridContainer:null,summary:null,listMessage:null,modal:null,modalTitle:null,adminBookingForm:null,modalError:null,setupNotice:null,demoNotice:null,demoClear:null,dateLabel:null});this.header=new x({currentPage:"admin",showBookingCTA:!1}),this.element=this.render(),this.bindEvents(),this.checkAuth()}render(){const e=document.createElement("main");e.id="conteudo",e.className="container admin-main",e.innerHTML=`
      ${this.header.getElement().outerHTML}

      <div id="setupNotice" class="notice notice-warn" role="alert" hidden></div>

      <div id="demoNotice" class="notice notice-info demo-bar" role="status" hidden>
        <span>Modo demonstração local. Os dados ficam somente neste navegador.</span>
        <button type="button" class="btn btn-sm btn-danger" id="demoClear" hidden>Limpar dados</button>
      </div>

      <section id="loginView">
        <div class="login-wrap">
          <div class="login-card">
            <p class="eyebrow">Acesso restrito</p>
            <h1>Painel da equipe</h1>
            <p>Entre com a senha compartilhada para ver, editar e cancelar os agendamentos.</p>
            <form id="loginForm" novalidate>
              <label class="field" for="staffPassword">Senha da equipe
                <input id="staffPassword" type="password" autocomplete="current-password" required placeholder="Digite a senha">
              </label>
              <p class="form-error" id="loginError" role="alert" hidden></p>
              <button class="btn btn-primary" type="submit" id="loginBtn">Entrar</button>
            </form>
            <div class="btn-group" style="margin-top: 12px; justify-content: center;">
              <button type="button" class="btn btn-outline" id="clearSessionBtn">Limpar sessão salva</button>
            </div>
            <p class="login-note">Se você não é funcionário, volte ao site. Este painel não aparece na navegação pública.</p>
          </div>
        </div>
      </section>

      <section id="dashboardView" hidden>
        <div class="admin-top">
          <div>
            <p class="eyebrow">Agenda</p>
            <h1>Painel da equipe</h1>
            <p>Visualize, edite e gerencie todos os agendamentos.</p>
          </div>
          <div class="admin-actions">
            <button class="btn btn-primary" type="button" id="newBookingBtn">Novo agendamento</button>
            <button class="btn btn-outline" type="button" id="logoutBtn">Sair</button>
          </div>
        </div>

        <div class="admin-toolbar">
          <div class="toolbar-group">
            <label class="field" for="adminDate">Dia
              <input id="adminDate" type="date">
            </label>
            <button class="btn btn-sm btn-outline" type="button" id="todayBtn">Hoje</button>
            <button class="btn btn-sm btn-outline" type="button" id="tomorrowBtn">Amanhã</button>
          </div>
          <div class="toolbar-group">
            <label class="field" for="statusFilter">Status
              <select id="statusFilter">
                <option value="all">Todos</option>
                <option value="confirmed">Confirmados</option>
                <option value="cancelled">Cancelados</option>
                <option value="completed">Concluídos</option>
                <option value="no_show">Não compareceram</option>
              </select>
            </label>
            <button class="btn btn-sm btn-outline" type="button" id="refreshBtn">Atualizar</button>
          </div>
        </div>

        <div class="day-head">
          <h2 id="dateLabel">Agenda do dia</h2>
          <span>Horários de 40 min · até 2 atendimentos por horário</span>
        </div>

        <div class="summary" id="summary" aria-live="polite"></div>

        <div class="view-tabs" id="viewTabs" role="tablist" aria-label="Visualização">
          <button class="tab-btn active" role="tab" data-view="grid" aria-selected="true">Grade de Horários</button>
          <button class="tab-btn" role="tab" data-view="list" aria-selected="false">Lista Detalhada</button>
        </div>

        <p class="notice" id="listMessage" hidden></p>

        <div id="gridView" role="tabpanel" aria-labelledby="grid-tab">
          <div class="grid-container" id="gridContainer"></div>
        </div>

        <div id="listView" role="tabpanel" aria-labelledby="list-tab" hidden>
          <div class="bookings-list" id="bookingsList"></div>
        </div>

        <footer class="admin-footer">
          <span>Barbearia do Sheik · Painel interno</span>
          <span>Os dados são visíveis apenas para a equipe autenticada.</span>
        </footer>
      </section>

      <div class="modal-overlay" id="bookingModal" hidden>
        <div class="modal-backdrop" data-close></div>
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
          <button class="modal-close" type="button" data-close aria-label="Fechar">×</button>
          <h2 id="modalTitle">Novo agendamento</h2>
          <form id="adminBookingForm" novalidate>
            <input type="hidden" id="editId" name="editId">
            <div class="form-grid">
              <label class="field" for="fName">Nome do cliente
                <input id="fName" name="fName" type="text" maxlength="80" required autocomplete="off">
              </label>
              <label class="field" for="fPhone">WhatsApp
                <input id="fPhone" name="fPhone" type="tel" inputmode="tel" maxlength="16" required autocomplete="off" placeholder="(61) 99999-9999">
              </label>
              <label class="field" for="fService">Serviço
                <select id="fService" name="fService" required>
                  ${v.map(s=>`<option value="${s.id}">${s.name} — R$ ${s.price}</option>`).join("")}
                </select>
              </label>
              <label class="field" for="fStatus">Status
                <select id="fStatus" name="fStatus">
                  ${Object.entries(k).map(([s,a])=>`<option value="${s}">${a}</option>`).join("")}
                </select>
              </label>
              <label class="field" for="fDate">Data
                <input id="fDate" name="fDate" type="date" required>
              </label>
              <label class="field" for="fTime">Horário
                <select id="fTime" name="fTime" required>
                  ${b.map(s=>`<option value="${s}">${s} – ${this.getSlotEnd(s)}</option>`).join("")}
                </select>
              </label>
              <label class="field span-2" for="fNotes">Observações
                <textarea id="fNotes" name="fNotes" rows="2" maxlength="500" placeholder="Preferências, encaixe, observações..."></textarea>
              </label>
            </div>
            <p class="modal-seat-note">A cadeira é escolhida automaticamente entre as duas vagas do horário.</p>
            <p class="form-error" id="modalError" role="alert" hidden></p>
            <div class="btn-group form-actions">
              <button class="btn btn-primary" type="submit" id="modalSubmit">Salvar</button>
              <button class="btn btn-outline" type="button" data-close>Cancelar</button>
            </div>
          </form>
        </div>
      </div>
    `;const t=e.querySelector(".site-header");return t&&t.replaceWith(this.header.getElement()),this.cacheElements(e),e}cacheElements(e){this.els.loginView=e.querySelector("#loginView"),this.els.dashboardView=e.querySelector("#dashboardView"),this.els.loginForm=e.querySelector("#loginForm"),this.els.loginError=e.querySelector("#loginError"),this.els.adminDate=e.querySelector("#adminDate"),this.els.statusFilter=e.querySelector("#statusFilter"),this.els.viewTabs=e.querySelector("#viewTabs"),this.els.bookingsList=e.querySelector("#bookingsList"),this.els.gridContainer=e.querySelector("#gridContainer"),this.els.summary=e.querySelector("#summary"),this.els.listMessage=e.querySelector("#listMessage"),this.els.modal=e.querySelector("#bookingModal"),this.els.modalTitle=e.querySelector("#modalTitle"),this.els.adminBookingForm=e.querySelector("#adminBookingForm"),this.els.modalError=e.querySelector("#modalError"),this.els.setupNotice=e.querySelector("#setupNotice"),this.els.demoNotice=e.querySelector("#demoNotice"),this.els.demoClear=e.querySelector("#demoClear"),this.els.dateLabel=e.querySelector("#dateLabel")}async checkAuth(){sessionStorage.getItem("sheik_admin_auth")==="true"?(await this.initStore(),this.showDashboard()):this.showLogin()}async initStore(){try{const{loadStoreConfig:e}=await $(async()=>{const{loadStoreConfig:s}=await import("./index-CQwHR4Ht.js").then(a=>a.l);return{loadStoreConfig:s}},__vite__mapDeps([0,1])),t=await e();this.store=await M(t),this.store.getMode()==="demo"&&(this.els.demoNotice.hidden=!1,this.els.demoClear.hidden=!1)}catch(e){console.error("Store init error:",e),this.els.setupNotice.hidden=!1,this.els.setupNotice.textContent="Erro ao conectar com o armazenamento. Verifique a configuração."}this.els.adminDate&&(this.els.adminDate.value=this.currentDate,this.els.adminDate.max=w(g(),60)),await this.loadDayData()}bindEvents(){this.els.loginForm?.addEventListener("submit",e=>{e.preventDefault(),this.handleLogin()}),this.els.dashboardView?.querySelector("#logoutBtn")?.addEventListener("click",()=>this.logout()),this.els.adminDate?.addEventListener("change",()=>{this.currentDate=this.els.adminDate.value||g(),this.els.adminDate.value=this.currentDate,this.loadDayData()}),this.els.statusFilter?.addEventListener("change",()=>{this.currentStatus=this.els.statusFilter.value,this.renderCurrentView()}),this.els.dashboardView?.querySelector("#todayBtn")?.addEventListener("click",()=>{this.currentDate=g(),this.els.adminDate&&(this.els.adminDate.value=this.currentDate),this.loadDayData()}),this.els.dashboardView?.querySelector("#tomorrowBtn")?.addEventListener("click",()=>{this.currentDate=w(g(),1),this.els.adminDate&&(this.els.adminDate.value=this.currentDate),this.loadDayData()}),this.els.dashboardView?.querySelector("#refreshBtn")?.addEventListener("click",()=>this.loadDayData()),this.els.dashboardView?.querySelector("#newBookingBtn")?.addEventListener("click",()=>this.openModal()),this.els.viewTabs?.querySelectorAll(".tab-btn").forEach(e=>{e.addEventListener("click",()=>this.switchView(e.dataset.view))}),this.els.modal?.addEventListener("click",e=>{const t=e.target;(t.matches("[data-close]")||t.closest("[data-close]"))&&this.closeModal()}),this.els.modal?.querySelectorAll("[data-close]").forEach(e=>{e.addEventListener("click",()=>this.closeModal())}),this.els.adminBookingForm?.addEventListener("submit",e=>{e.preventDefault(),this.handleModalSubmit()}),this.els.demoClear?.addEventListener("click",()=>this.clearDemoData()),window.addEventListener("storage",e=>{e.key==="barbearia-sheik-bookings"&&this.els.dashboardView&&!this.els.dashboardView.hidden&&this.loadDayData()}),this.els.loginView?.querySelector("#clearSessionBtn")?.addEventListener("click",()=>{sessionStorage.removeItem("sheik_admin_auth"),this.showLogin()}),document.addEventListener("keydown",e=>{e.key==="Escape"&&!this.els.modal?.hidden&&this.closeModal()})}handleLogin(){this.els.loginForm?.querySelector("#staffPassword")?.value===G?(sessionStorage.setItem("sheik_admin_auth","true"),this.els.loginError.hidden=!0,this.initStore().then(()=>this.showDashboard())):(this.els.loginError.textContent="Senha incorreta.",this.els.loginError.hidden=!1)}logout(){sessionStorage.removeItem("sheik_admin_auth"),this.showLogin()}showLogin(){this.els.loginView.hidden=!1,this.els.dashboardView.hidden=!0}showDashboard(){this.els.loginView.hidden=!0,this.els.dashboardView.hidden=!1}async loadDayData(){if(this.store){this.els.listMessage.hidden=!0,this.els.bookingsList.innerHTML='<div class="loading">Carregando...</div>',this.els.gridContainer.innerHTML='<div class="loading">Carregando...</div>';try{const[e,t]=await Promise.all([this.store.getBookings(this.currentDate,this.currentDate),this.store.getSlotAvailability(this.currentDate)]);this.bookings=e,this.availability=t,this.updateDateLabel(),this.renderCurrentView(),this.renderSummary()}catch(e){console.error(e),this.els.listMessage.textContent="Erro ao carregar agendamentos.",this.els.listMessage.hidden=!1}}}updateDateLabel(){this.els.dateLabel&&(this.els.dateLabel.textContent=`Agenda de ${L(this.currentDate)}`)}switchView(e){this.currentView=e;const t=document.getElementById("gridView"),s=document.getElementById("listView"),a=this.els.viewTabs?.querySelectorAll(".tab-btn");e==="grid"?(t.hidden=!1,s.hidden=!0,a?.forEach(i=>{const o=i;o.classList.toggle("active",o.dataset.view==="grid"),o.setAttribute("aria-selected",o.dataset.view==="grid"?"true":"false")})):(t.hidden=!0,s.hidden=!1,a?.forEach(i=>{const o=i;o.classList.toggle("active",o.dataset.view==="list"),o.setAttribute("aria-selected",o.dataset.view==="list"?"true":"false")})),this.renderCurrentView()}renderCurrentView(){this.currentView==="grid"?this.renderGridView():this.renderListView()}renderGridView(){if(!this.els.gridContainer)return;const e=this.getFilteredBookings(),t=new Map;for(const a of e)t.has(a.time)||t.set(a.time,[]),t.get(a.time).push(a);const s=b.map(a=>{const i=this.availability[a]||{seat1:null,seat2:null},o=t.get(a)||[],n=+!!i.seat1+ +!!i.seat2,l=2-n,c=this.isPastSlot(this.currentDate,a);let m="slot-free",h=`${l} vaga${l>1?"s":""} livre${l>1?"s":""}`;n===2?(m="slot-full",h="Lotado"):c&&n===0?(m="slot-past",h="Passado"):c&&(m="slot-past",h=`${l} vaga${l>1?"s":""} (passado)`);const p=o.map(C=>this.renderMiniBookingCard(C)).join("");return`
        <div class="admin-time-slot ${m}" data-time="${a}">
          <div class="slot-header">
            <span class="slot-time-label">${a} – ${this.getSlotEnd(a)}</span>
            <span class="slot-status">${h}</span>
          </div>
          <div class="slot-bookings">
            ${p||'<span class="slot-empty">Nenhum agendamento</span>'}
          </div>
          ${n<2&&!c?`
            <button class="btn btn-sm btn-primary slot-add" data-time="${a}" data-action="add">
              + Adicionar
            </button>
          `:""}
        </div>
      `}).join("");this.els.gridContainer.innerHTML=s,this.els.gridContainer.querySelectorAll("[data-action]").forEach(a=>{a.addEventListener("click",i=>{const o=i.currentTarget,n=o.dataset.action,l=o.dataset.time,c=o.dataset.id;n==="edit"?this.openModal(c):n==="delete"?this.deleteBooking(c):n==="cancel"?this.cancelBooking(c):n==="complete"?this.completeBooking(c):n==="noshow"?this.noshowBooking(c):n==="reconfirm"?this.reconfirmBooking(c):n==="add"&&this.openModalForTime(l)})})}renderMiniBookingCard(e){const t={confirmed:"badge-gold",cancelled:"badge-danger",completed:"badge-success",no_show:"badge-danger"};return`
      <div class="mini-booking-card status-${e.status}" data-id="${e.id}">
        <div class="mini-booking-main">
          <strong>${u(e.name)}</strong>
          <span class="mini-booking-meta">${u(e.service)} · Cadeira ${e.seat}</span>
        </div>
        <div class="mini-booking-actions">
          <span class="badge ${t[e.status]}">${k[e.status]}</span>
          <button class="btn-icon btn-sm" data-action="edit" data-id="${e.id}" aria-label="Editar" title="Editar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          ${e.status==="confirmed"?`
            <button class="btn-icon btn-sm btn-danger" data-action="cancel" data-id="${e.id}" aria-label="Cancelar" title="Cancelar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M15 9 9 15M9 9 15 15"/></svg>
            </button>
            <button class="btn-icon btn-sm" data-action="complete" data-id="${e.id}" aria-label="Concluir" title="Marcar como concluído">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>
            </button>
            <button class="btn-icon btn-sm" data-action="noshow" data-id="${e.id}" aria-label="Não compareceu" title="Não compareceu">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </button>
          `:e.status==="cancelled"||e.status==="no_show"?`
            <button class="btn-icon btn-sm btn-primary" data-action="reconfirm" data-id="${e.id}" aria-label="Reconfirmar" title="Reconfirmar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>
            </button>
          `:""}
          <button class="btn-icon btn-sm btn-danger" data-action="delete" data-id="${e.id}" aria-label="Excluir" title="Excluir permanentemente">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          </button>
        </div>
      </div>
    `}renderListView(){const e=this.getFilteredBookings();if(e.length===0){this.els.bookingsList.innerHTML=`
        <p class="empty">Nenhum agendamento encontrado para ${this.currentStatus==="all"?"este dia":`status "${k[this.currentStatus]}"`}.</p>
      `;return}const t=new Map;for(const a of e)t.has(a.time)||t.set(a.time,[]),t.get(a.time).push(a);const s=Array.from(t.keys()).sort();this.els.bookingsList.innerHTML=s.map(a=>{const i=t.get(a);return`
        <div class="booking-time-group">
          <div class="booking-time-label">${a} – ${this.getSlotEnd(a)}</div>
          ${i.map(o=>this.renderBookingCard(o)).join("")}
        </div>
      `}).join(""),this.els.bookingsList.querySelectorAll("[data-action]").forEach(a=>{a.addEventListener("click",i=>{const o=i.currentTarget,n=o.dataset.action,l=o.dataset.id;n==="edit"?this.openModal(l):n==="delete"?this.deleteBooking(l):n==="cancel"?this.cancelBooking(l):n==="complete"?this.completeBooking(l):n==="noshow"?this.noshowBooking(l):n==="reconfirm"&&this.reconfirmBooking(l)})})}getFilteredBookings(){let e=this.bookings;return this.currentStatus!=="all"&&(e=e.filter(t=>t.status===this.currentStatus)),e}renderBookingCard(e){const t=`status-${e.status}`,s=k[e.status]||e.status;return`
      <article class="booking-card ${t}" data-id="${e.id}">
        <div class="booking-header-row">
          <div class="booking-main-info">
            <strong>${u(e.name)}</strong>
            <span class="booking-meta">${u(e.service)} · Cadeira ${e.seat}</span>
            <span class="booking-phone">${u(B(e.phone))}</span>
          </div>
          <span class="badge ${this.getStatusBadgeClass(e.status)}">${s}</span>
        </div>
        ${e.notes?`<p class="booking-notes">${u(e.notes)}</p>`:""}
        <div class="booking-actions">
          <button class="btn btn-sm btn-outline" data-action="edit" data-id="${e.id}">Editar</button>
          ${e.status==="confirmed"?`
            <button class="btn btn-sm btn-danger" data-action="cancel" data-id="${e.id}">Cancelar</button>
            <button class="btn btn-sm btn-outline" data-action="complete" data-id="${e.id}">Concluir</button>
            <button class="btn btn-sm btn-outline" data-action="noshow" data-id="${e.id}">Não compareceu</button>
          `:e.status==="cancelled"||e.status==="no_show"?`
            <button class="btn btn-sm btn-primary" data-action="reconfirm" data-id="${e.id}">Reconfirmar</button>
          `:""}
          <button class="btn btn-sm btn-danger" data-action="delete" data-id="${e.id}">Excluir</button>
          <a class="btn btn-sm btn-outline" href="${D(S.whatsapp,`Olá ${e.name}, tudo bem? Confirma seu agendamento de ${e.service} para ${L(e.date)} às ${e.time}?`)}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </article>
    `}getStatusBadgeClass(e){switch(e){case"confirmed":return"badge-gold";case"cancelled":return"badge-danger";case"completed":return"badge-success";case"no_show":return"badge-danger";default:return""}}renderSummary(){const e=this.bookings.filter(i=>i.status==="confirmed").length,t=this.bookings.filter(i=>i.status==="cancelled").length,s=this.bookings.filter(i=>i.status==="completed").length,a=this.bookings.filter(i=>i.status==="no_show").length;this.els.summary.innerHTML=`
      <span class="summary-item"><strong>${e}</strong> Confirmados</span>
      <span class="summary-item"><strong>${s}</strong> Concluídos</span>
      <span class="summary-item"><strong>${t}</strong> Cancelados</span>
      <span class="summary-item"><strong>${a}</strong> Não compareceram</span>
      <span class="summary-item"><strong>${this.bookings.length}</strong> Total</span>
    `}openModal(e){this.editingBooking=e&&this.bookings.find(t=>t.id===e)||null,this.els.modalTitle&&(this.els.modalTitle.textContent=this.editingBooking?"Editar agendamento":"Novo agendamento"),this.els.adminBookingForm&&(this.els.adminBookingForm.reset(),this.els.adminBookingForm.querySelector("#editId").value=this.editingBooking?.id||"",this.editingBooking?(this.els.adminBookingForm.querySelector("#fName").value=this.editingBooking.name,this.els.adminBookingForm.querySelector("#fPhone").value=B(this.editingBooking.phone),this.els.adminBookingForm.querySelector("#fService").value=this.editingBooking.serviceId,this.els.adminBookingForm.querySelector("#fStatus").value=this.editingBooking.status,this.els.adminBookingForm.querySelector("#fDate").value=this.editingBooking.date,this.els.adminBookingForm.querySelector("#fTime").value=this.editingBooking.time,this.els.adminBookingForm.querySelector("#fNotes").value=this.editingBooking.notes||""):(this.els.adminBookingForm.querySelector("#fDate").value=this.currentDate,this.els.adminBookingForm.querySelector("#fStatus").value="confirmed")),this.els.modalError.hidden=!0,this.els.modal.hidden=!1,document.body.classList.add("modal-open")}openModalForTime(e){this.openModal(),this.els.adminBookingForm&&(this.els.adminBookingForm.querySelector("#fDate").value=this.currentDate,this.els.adminBookingForm.querySelector("#fTime").value=e,this.els.adminBookingForm.querySelector("#fStatus").value="confirmed")}closeModal(){this.els.modal.hidden=!0,this.editingBooking=null,document.body.classList.remove("modal-open")}async handleModalSubmit(){if(!this.store||!this.els.adminBookingForm)return;const e=new FormData(this.els.adminBookingForm),t=e.get("fName")?.trim(),s=e.get("fPhone")?.trim(),a=e.get("fService"),i=e.get("fStatus"),o=e.get("fDate"),n=e.get("fTime"),l=e.get("fNotes")?.trim();if(!t||!s||!a||!o||!n){this.els.modalError.textContent="Preencha todos os campos obrigatórios.",this.els.modalError.hidden=!1;return}const c=g();if(o<c){this.els.modalError.textContent="Não é possível agendar em uma data passada.",this.els.modalError.hidden=!1;return}if(!f(o)){this.els.modalError.textContent="Domingos fechados. Escolha de segunda a sábado.",this.els.modalError.hidden=!1;return}if(!b.includes(n)){this.els.modalError.textContent="Horário inválido.",this.els.modalError.hidden=!1;return}const m=v.find(p=>p.id===a);if(!m){this.els.modalError.textContent="Serviço inválido.",this.els.modalError.hidden=!1;return}const h=this.els.adminBookingForm.querySelector("#modalSubmit");h.disabled=!0,h.textContent="Salvando...";try{this.editingBooking?await this.store.updateBooking(this.editingBooking.id,{name:t,phone:s,serviceId:a,status:i,date:o,time:n,notes:l,service:m.name}):await this.store.createBooking({date:o,time:n,name:t,phone:s,service:m.name,serviceId:a,notes:l}),this.closeModal(),await this.loadDayData()}catch(p){console.error(p),p.code==="SLOT_FULL"?this.els.modalError.textContent="Esse horário já está lotado.":this.els.modalError.textContent="Erro ao salvar. Tente novamente.",this.els.modalError.hidden=!1}finally{h.disabled=!1,h.textContent="Salvar"}}async cancelBooking(e){if(!this.store)return;const t=this.bookings.find(s=>s.id===e);if(!(!t||!confirm(`Cancelar agendamento de ${t.name}?`)))try{const s=await this.store.cancelBooking(e,t.cancelToken);await this.loadDayData(),s||this.showActionError("Não foi possível cancelar: agendamento não encontrado.")}catch(s){console.error(s),this.showActionError("Não foi possível cancelar o agendamento. Tente novamente.")}}async completeBooking(e){if(this.store)try{const t=await this.store.updateBookingStatus(e,"completed");await this.loadDayData(),t||this.showActionError("Não foi possível concluir: agendamento não encontrado.")}catch(t){console.error(t),this.showActionError("Não foi possível concluir o agendamento. Tente novamente.")}}async noshowBooking(e){if(this.store)try{const t=await this.store.updateBookingStatus(e,"no_show");await this.loadDayData(),t||this.showActionError("Não foi possível atualizar: agendamento não encontrado.")}catch(t){console.error(t),this.showActionError("Não foi possível atualizar o agendamento. Tente novamente.")}}async reconfirmBooking(e){if(this.store)try{const t=await this.store.updateBookingStatus(e,"confirmed");await this.loadDayData(),t||this.showActionError("Não foi possível reconfirmar: agendamento não encontrado.")}catch(t){console.error(t),this.showActionError(t?.code==="SLOT_FULL"?"Esse horário já está lotado. Edite o agendamento para outro horário.":"Não foi possível reconfirmar o agendamento. Tente novamente.")}}async deleteBooking(e){if(this.store&&confirm("Excluir permanentemente este agendamento?"))try{const t=await this.store.deleteBooking(e);await this.loadDayData(),t||this.showActionError("Não foi possível excluir: agendamento não encontrado.")}catch(t){console.error(t),this.showActionError("Não foi possível excluir o agendamento. Tente novamente.")}}showActionError(e){this.els.listMessage&&(this.els.listMessage.textContent=e,this.els.listMessage.hidden=!1)}async clearDemoData(){if(confirm("Limpar TODOS os agendamentos de demonstração?")){if(this.store.getMode()==="demo"){const{demoStore:e}=await $(async()=>{const{demoStore:t}=await import("./index-CQwHR4Ht.js").then(s=>s.l);return{demoStore:t}},__vite__mapDeps([0,1]));await e.clearAll()}await this.loadDayData()}}getSlotEnd(e){const[t,s]=e.split(":").map(Number),a=t*60+s+40;return`${String(Math.floor(a/60)).padStart(2,"0")}:${String(a%60).padStart(2,"0")}`}isPastSlot(e,t){const s=g();if(e!==s)return!1;const[a,i]=t.split(":").map(Number),o=new Date;return o.setHours(a,i,0,0),o.getTime()<=Date.now()}getElement(){return this.element}mount(e){e.appendChild(this.element)}}(function(){const e="barbeariadosheik",t=window.location.search;if(t.startsWith("?/")){const s="/"+e+"/"+t.slice(2);window.history.replaceState(null,"",s)}})();const E=window.location.pathname;async function q(){const d=document.getElementById("app");if(d){d.innerHTML='<div class="loading-screen" aria-hidden="true"><div class="spinner"></div></div>';try{E.endsWith("agendamento.html")||E.endsWith("/agendamento")?new U().mount(d):E.endsWith("admin/")||E.endsWith("admin/index.html")?new z().mount(d):new W().mount(d)}catch(e){console.error("Failed to bootstrap app:",e),d.innerHTML=`
      <div class="error-screen">
        <h1>Erro ao carregar</h1>
        <p>Não foi possível inicializar a aplicação. Tente recarregar a página.</p>
        <button class="btn btn-primary" onclick="window.location.reload()">Recarregar</button>
      </div>
    `}}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",q):q();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/barbeariadosheik/sw.js").catch(()=>{})});
