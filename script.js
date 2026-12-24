/* ===== EDITE AQUI ===== */
const CONFIG={name:"Robson Rodrigo Franco do Nascimento",oab:"OAB/BA 93.505",address:"Salvador – BA",phone:"(75) 98196-3383",whatsapp:"5575981963383",email:"contato@exemplo.com.br",
social:{Instagram:"",LinkedIn:"",Facebook:""}
/* Tráfego pago: cole aqui a tag do Google Ads / Meta Pixel e use links com ?utm_source=...&utm_campaign=... */};
const AREAS=[["Direito Previdenciário","Benefícios do INSS, aposentadorias, pensões e requerimentos administrativos e judiciais."],["Direito Tributário","Orientação em questões fiscais, autuações, cobranças de tributos e execuções fiscais."],["Direito de Família","Divórcio, guarda, pensão alimentícia, união estável e partilha de bens."],["Direito Imobiliário","Compra e venda, locação, regularização e análise documental de imóveis."],["Direito Penal","Acompanhamento e defesa em inquéritos, processos e audiências na área criminal."],["Direito Trabalhista","Vínculo, verbas rescisórias e direitos na relação de trabalho."]];
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
$$("[data-t]").forEach(e=>e.textContent=CONFIG[e.dataset.t]);
$$('[data-l="tel"]').forEach(e=>{e.textContent=CONFIG.phone;e.href="tel:+"+CONFIG.whatsapp});
$$('[data-l="mail"]').forEach(e=>{e.textContent=CONFIG.email;e.href="mailto:"+CONFIG.email});
$$(".soc").forEach(s=>Object.entries(CONFIG.social).forEach(([n,u])=>{const a=document.createElement(u?"a":"span");a.textContent=n;if(u){a.href=u;a.target="_blank";a.rel="noopener"}a.style.cssText="display:inline-block;margin-right:16px;font-weight:700;font-size:17px;"+(u?"":"opacity:.45");s.appendChild(a)}));
$("#yr").textContent=new Date().getFullYear();$("#zap").href="https://wa.me/"+CONFIG.whatsapp;
let state={area:"",fase:"",urg:"",nome:"",cidade:"",resumo:""},step=0;
$("#areas").innerHTML=AREAS.map(([t,d],i)=>`<button data-area="${t}"><i>0${i+1}</i><b>${t}</b><span>${d}</span><em>→</em></button>`).join("");
$("#areas").addEventListener("click",e=>{const b=e.target.closest("[data-area]");if(b){state.area=b.dataset.area;step=1;renderQuiz();location.hash="contato"}});
const FASES=["Ainda não tenho processo","Já tenho processo em andamento","Recebi notificação ou citação","Quero apenas orientação"],URG=["Sem pressa","Nas próximas semanas","Tenho prazo ou audiência marcada"];
const chips=(l,k)=>`<div class="chips">${l.map(x=>`<button type="button" aria-pressed="${state[k]===x}" data-k="${k}" data-v="${x}">${x}</button>`).join("")}</div>`;
const msg=()=>`Olá, Dr. Robson. Meu nome é ${state.nome||"—"}${state.cidade?", de "+state.cidade:""}.\n\nÁrea do assunto: ${state.area||"não informada"}\nSituação: ${state.fase||"não informada"}\nUrgência: ${state.urg||"não informada"}\n\nResumo do caso: ${state.resumo||"—"}`;
function grab(){const a=$("#f-nome");if(a){state.nome=a.value;state.cidade=$("#f-cid").value;state.resumo=$("#f-res").value}}
const okStep=()=>step===0?!!state.area:step===1?!!state.fase&&!!state.urg:step===2?state.nome.trim().length>1&&state.resumo.trim().length>4:true;
function renderQuiz(){let b="";const T=4;
 if(step===0)b=`<h3>Qual é a área do seu assunto?</h3>${chips(AREAS.map(a=>a[0]).concat("Outro"),"area")}`;
 if(step===1)b=`<h3>Qual é a sua situação?</h3>${chips(FASES,"fase")}<h3 style="margin-top:24px">Qual a urgência?</h3>${chips(URG,"urg")}`;
 if(step===2)b=`<h3>Conte o essencial</h3><label>Seu nome<input id="f-nome" value="${state.nome}" autocomplete="name"></label><label>Cidade<input id="f-cid" value="${state.cidade}"></label><label>Resumo do caso, em poucas linhas<textarea id="f-res">${state.resumo}</textarea></label><p class="note">Não envie documentos nem dados sensíveis neste primeiro contato.</p>`;
 if(step===3)b=`<h3>Confira a mensagem</h3><textarea id="f-pre" style="min-height:220px" aria-label="Mensagem">${msg()}</textarea><p class="note">Ao enviar, o WhatsApp abre com este texto. O contato não cria relação de cliente até a contratação formal.</p>`;
 $("#quiz").innerHTML=`<div class="prog">${Array.from({length:T},(_,i)=>`<i class="${i<=step?"d":""}"></i>`).join("")}</div>${b}<div class="nav">${step?'<button class="btn ln" type="button" id="back">Voltar</button>':"<span></span>"}${step<T-1?`<button class="btn" type="button" id="next" ${okStep()?"":"disabled"}>Continuar</button>`:'<button class="btn" type="button" id="send">Enviar pelo WhatsApp</button>'}</div>`}
$("#quiz").addEventListener("click",e=>{const c=e.target.closest("[data-k]");if(c){state[c.dataset.k]=c.dataset.v;renderQuiz();return}
 if(e.target.id==="next"){grab();step++;renderQuiz()}if(e.target.id==="back"){grab();step--;renderQuiz()}
 if(e.target.id==="send")window.open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent($("#f-pre").value),"_blank","noopener")});
$("#quiz").addEventListener("input",()=>{grab();const n=$("#next");if(n&&step===2)n.disabled=!okStep()});
renderQuiz();