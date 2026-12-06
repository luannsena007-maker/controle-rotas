{
const Q=[
 {t:'Quantos dias por semana você roda?',o:['1 a 2 dias','3 a 4 dias','5 dias ou mais']},
 {t:'Você anota o que ganha?',o:['Não anoto','Só de cabeça','Caderno ou planilha','Uso um app'],dk:[0,1]},
 {t:'Quanto você recebeu na última semana?',num:true,help:'Pode ser um valor aproximado. Se preferir, pule.'},
 {t:'Você sabe quanto gastou de combustível nessa semana?',o:['Sei certinho','Mais ou menos','Não faço ideia'],dk:[1,2]},
 {t:'Quanto sobra por hora, contando de sair de casa até voltar?',o:['Sei','Tenho um chute','Nunca pensei nisso'],dk:[1,2]},
 {t:'Qual empresa ou rota te dá mais lucro de verdade?',o:['Sei com certeza','Acho que sei','Não sei'],dk:[1,2]},
 {t:'Já recebeu pagamento errado ou faltando?',o:['Sim','Não','Não tenho como conferir'],dk:[2]},
 {t:'Agora a conta da sua última rota',calc:true,help:'Só 2 números e 2 toques. Pode ser aproximado.'}
];
const A={};let i=-1;
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const rnd=(n,ab)=>{const a=new Uint32Array(n);crypto.getRandomValues(a);return [...a].map(x=>ab[x%ab.length]).join('')};
const DEV=LS.get('quizDev')||(()=>{const d=rnd(12,'abcdefghijklmnopqrstuvwxyz0123456789');LS.set('quizDev',d);return d})();
let db=null;try{if(window.firebase&&window.FIREBASE_CONFIG){firebase.initializeApp(FIREBASE_CONFIG);db=firebase.firestore()}}catch(e){db=null}
const VEI={carro:11,moto:35};const C={gan:'180',km:'120',kml:'11',pre:'6,55',h:'8',vei:'carro'};let mexeu=false;
const $=id=>document.getElementById(id);
const num=x=>{let s=String(x||'').trim().replace(/[R$\s]/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');const v=parseFloat(s);return isFinite(v)?v:NaN};
const brl=v=>isFinite(v)?v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):'–';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function road(){const n=Q.length,r=$('road');const p=Math.max(0,Math.min(i,n))/n*100;
 r.innerHTML='<div class="ln"></div><div class="fill" style="width:'+p+'%"></div>'+Q.map((_,k)=>'<div class="st'+(k<i?' ok':'')+'" style="left:'+((k+1)/n*100)+'%"></div>').join('')+
 '<div class="car" style="left:'+Math.max(2,p)+'%"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M3 15l2-6h11l3 4h2v2" fill="none" stroke="#0b4f3d" stroke-width="2.2" stroke-linejoin="round"/><circle cx="7.5" cy="16.5" r="2" fill="#0b4f3d"/><circle cx="17" cy="16.5" r="2" fill="#0b4f3d"/></svg></div>'}
function conta(){const g=num(C.gan),km=num(C.km),kml=num(C.kml),pr=num(C.pre),h=num(C.h);
 const comb=km>0&&kml>0&&pr>0?km/kml*pr:NaN;const luc=g-comb;return{g,comb,luc,hora:h>0?luc/h:NaN,km,kml,pr}}
function recibo(){const c=conta();$('rcT').textContent=mexeu?'Comprovante da sua rota':'Comprovante da rota · exemplo';
 $('rGan').textContent=brl(c.g);$('rCombL').textContent='Combustível'+(isFinite(c.km)&&isFinite(c.kml)?' ('+c.km.toLocaleString('pt-BR')+' km ÷ '+c.kml.toLocaleString('pt-BR')+' km/l)':'');
 $('rComb').textContent=isFinite(c.comb)?'− '+brl(c.comb):'–';$('rLuc').textContent=brl(c.luc);$('rHora').textContent=brl(c.hora);
 const pc=c.g>0&&isFinite(c.comb)?Math.max(0,Math.min(100,c.luc/c.g*100)):0;$('rBar').style.width=pc+'%';
 $('rPct1').textContent=c.g>0?'sobra '+Math.round(pc)+'%':'';$('rPct2').textContent=c.g>0?'gasolina '+Math.round(100-pc)+'%':''}
function tela(){road();const el=$('q');
 if(i<0){el.innerHTML='<h2>Antes de começar</h2><div class="intro"><dl>'+
  '<div><dt>Suas respostas ficam no seu celular</dt><dd>No final, se você quiser, pode enviá-las de forma anônima para ajudar a melhorar o app. Não pedimos nome, telefone nem e-mail.</dd></div>'+
  '<div><dt>O que vai, se você autorizar</dt><dd>As 7 respostas, a conta da rota e um código aleatório do aparelho, para evitar respostas repetidas.</dd></div>'+
  '<div><dt>Onde fica e quem vê</dt><dd>Google Firebase, servidor em São Paulo. Só o responsável pelo app (Luann) vê.</dd></div>'+
  '<div><dt>Por quanto tempo</dt><dd>Até 6 meses. Depois é apagado.</dd></div>'+
  '<div><dt>Quer apagar o que enviou?</dt><dd>Depois do envio aparece um código. Mande esse código para quem te passou o link que a resposta é apagada.</dd></div>'+
  '</dl></div><div class="nav"><button class="btn" data-nav="1">Começar</button></div>';$('end').hidden=true;return}
 const q=Q[i];
 if(!q){el.innerHTML='';fim();return}
 let h='<div class="n">Pergunta '+(i+1)+' de '+Q.length+'</div><h2>'+q.t+'</h2>'+(q.help?'<p class="help">'+q.help+'</p>':'');
 if(q.o)h+='<div class="opts">'+q.o.map((t,k)=>'<button class="opt'+(A[i]===k?' on':'')+'" data-k="'+k+'"><b>'+'abcd'[k]+'</b><span>'+t+'</span></button>').join('')+'</div>';
 if(q.num)h+='<div class="grid2" style="grid-template-columns:minmax(0,1fr)"><label class="f">Valor em reais<input id="v3" inputmode="decimal" placeholder="Ex.: 900" value="'+esc(A[i]||'')+'"></label></div>';
 if(q.calc)h+='<div class="grid2">'+[['gan','Quanto recebeu (R$)'],['km','Km rodados']].map(([k,l])=>'<label class="f">'+l+'<input id="c_'+k+'" data-c="'+k+'" inputmode="decimal" value="'+esc(C[k])+'"></label>').join('')+'</div>'+
  '<div class="f" style="margin-top:16px">Quantas horas, de sair até voltar?</div><div class="chips">'+['4','6','8','10','12'].map(v=>'<button class="chip'+(C.h===v?' on':'')+'" data-ch="h" data-v="'+v+'">'+v+' h</button>').join('')+'</div>'+
  '<div class="f" style="margin-top:14px">Seu veículo</div><div class="chips">'+[['carro','Carro'],['moto','Moto']].map(([v,l])=>'<button class="chip'+(C.vei===v?' on':'')+'" data-ch="vei" data-v="'+v+'">'+l+'</button>').join('')+'</div>'+
  '<details class="aj"><summary>Ajustar consumo e preço do litro</summary><div class="grid2">'+[['kml','Km por litro'],['pre','Preço do litro (R$)']].map(([k,l])=>'<label class="f">'+l+'<input id="c_'+k+'" data-c="'+k+'" inputmode="decimal" value="'+esc(C[k])+'"></label>').join('')+'</div><p class="ex">Já vem com a média de um carro popular (11 km/l) ou moto (35 km/l) e o preço médio da gasolina no DF em novembro de 2026 (R$ 6,55, ANP).</p></details>';
 h+='<div class="nav">'+(i>0?'<button class="btn sec" data-nav="-1">Voltar</button>':'')+(q.num?'<button class="btn sec" data-nav="skip">Pular</button>':'')+(q.o?'':'<button class="btn" data-nav="1">'+(q.calc?'Ver meu resultado':'Continuar')+'</button>')+'</div>';
 el.innerHTML=h;$('end').hidden=true}
function envioHtml(){const ja=LS.get('quizEnviado');
 if(ja)return '<div class="col2"><h3>Respostas já enviadas ✓</h3><p class="st">Obrigado! Seu código é <span class="cod">'+esc(ja)+'</span><br>Para apagar, mande esse código para quem te passou o link.</p></div>';
 if(!db)return '';
 return '<div class="col2" id="env"><h3>Ajude a melhorar o app</h3><label><input type="checkbox" id="ok"><span>Autorizo enviar minhas respostas, sem nome e sem telefone, para a pesquisa sobre o app.</span></label><button class="btn" id="envB" style="background:#f2b64e;color:#1d1a10">Enviar respostas</button><p class="st" id="envS">Vai: as 7 respostas, a conta da rota e um código aleatório do aparelho. Nada que identifique você.</p></div>'}
const lim=(v,a,b)=>isFinite(v)&&v>=a&&v<=b?Math.round(v*100)/100:-1;
async function enviar(){const s=$('envS'),b=$('envB');s.className='st';
 if(!$('ok').checked){s.className='st er';s.textContent='Marque a caixa acima para enviar.';return}
 b.disabled=true;b.textContent='Enviando…';const c=conta();const code=rnd(8,'ABCDEFGHJKLMNPQRSTUVWXYZ23456789');
 const r=[0,1,2,3,4,5,6].map(k=>k===2?-1:(Number.isInteger(A[k])?A[k]:-1));
 const m=mexeu;// sem mexer na conta, os números são só o exemplo: não envia
 const doc={c:code,d:DEV,r,sem:lim(num(A[2]),0,50000),gan:m?lim(c.g,0,10000):-1,km:m?lim(c.km,0,3000):-1,h:[4,6,8,10,12].includes(+C.h)?+C.h:8,vei:C.vei==='moto'?'moto':'carro',
  kml:m?lim(c.kml,0,100):-1,pre:m?lim(c.pr,0,20):-1,luc:m&&isFinite(c.luc)&&Math.abs(c.luc)<=100000?Math.round(c.luc*100)/100:-100000,hora:m&&isFinite(c.hora)&&Math.abs(c.hora)<=10000?Math.round(c.hora*100)/100:-10000,v:1,t:firebase.firestore.FieldValue.serverTimestamp()};
 try{await db.collection('quiz').doc(code).set(doc);LS.set('quizEnviado',code);$('env').outerHTML=envioHtml()}
 catch(e){b.disabled=false;b.textContent='Tentar de novo';s.className='st er';s.textContent='Não consegui enviar agora. Confira a internet e tente de novo.'}}
function fim(){const dk=Q.reduce((s,q,k)=>s+(q.dk&&q.dk.includes(A[k])?1:0),0);const c=conta();const e=$('end');
 const tit=dk>=2?'Muita coisa ainda está no chute':dk===1?'Você já controla bastante coisa':'Você é dos organizados';
 const txt=dk>=2?'Em '+dk+' perguntas você respondeu que não sabe, chuta ou não tem como conferir. Eu também era assim. É justamente isso que o app responde sozinho: quanto sobra de verdade, por hora e por empresa, e o que falta receber.':
  dk===1?'Só em uma pergunta ficou no chute. O app pode tirar essa dúvida e ainda guardar tudo pra você, sem caderno.':'Mesmo assim, o app faz as contas por você: lucro por hora, por empresa e o que falta receber, sem caderno nem planilha.';
 const resumo=['Fiz o quiz do app de rotas:',...Q.slice(0,7).map((q,k)=>'• '+q.t+' '+(q.o?(q.o[A[k]]||'–'):(A[k]?'R$ '+A[k]:'prefiro não dizer'))),'Minha última rota: sobrou '+brl(c.luc)+(isFinite(c.hora)?' ('+brl(c.hora)+' por hora)':''),'Quero testar o app!'].join('\n');
 e.innerHTML='<div class="msg"><h2>'+tit+'</h2><p>'+txt+'</p><p>Na sua última rota sobraram <b>'+esc(brl(c.luc))+'</b>'+(isFinite(c.hora)?', ou <b>'+esc(brl(c.hora))+' por hora</b>':'')+'.</p>'+
 '<a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="https://wa.me/?text='+encodeURIComponent(resumo)+'" target="_blank" rel="noopener">Quero testar: mandar pelo WhatsApp</a> '+
 '<button class="btn sec" id="cp">Copiar respostas</button> <button class="btn sec" id="re">Refazer</button>'+
 envioHtml()+'<div class="share">Se o WhatsApp não abrir, copie e mande pra quem te passou este link:<pre id="rs">'+esc(resumo)+'</pre></div></div>';
 e.hidden=false;e.scrollIntoView({behavior:'smooth',block:'start'});
 $('cp').onclick=()=>{navigator.clipboard?.writeText(resumo).then(()=>{$('cp').textContent='Copiado ✓'},()=>{$('cp').textContent='Selecione o texto abaixo'})};
 const eb=$('envB');if(eb)eb.onclick=enviar;
 $('re').onclick=()=>{for(const k in A)delete A[k];i=0;tela();window.scrollTo(0,0)}}
document.addEventListener('click',ev=>{const ch=ev.target.closest('[data-ch]');if(ch){C[ch.dataset.ch]=ch.dataset.v;if(ch.dataset.ch==='vei')C.kml=String(VEI[ch.dataset.v]);mexeu=true;tela();recibo();return}
 const o=ev.target.closest('.opt');if(o){A[i]=+o.dataset.k;tela();setTimeout(()=>{i++;tela()},220);return}
 const n=ev.target.closest('[data-nav]');if(!n)return;const v=n.dataset.nav;
 if(v==='-1'){i=Math.max(0,i-1)}else{if(Q[i]&&Q[i].num){A[i]=v==='skip'?'':($('v3').value||'').trim()}i++}tela()});
document.addEventListener('input',ev=>{const k=ev.target.dataset.c;if(k){C[k]=ev.target.value;mexeu=true;recibo()}});
tela();recibo();
}
