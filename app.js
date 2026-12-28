{
const $=s=>document.querySelector(s);
const num0=v=>{const n=Math.floor(+v);return isFinite(n)&&n>=0?n:0};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=n=>(isFinite(n)?n:0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const num=v=>{if(v===''||v==null)return NaN;return parseFloat(String(v).replace(/\./g,'').replace(',','.'))};
const numKm=v=>{if(v===''||v==null)return NaN;return parseFloat(String(v).replace(/\./g,'').replace(',','.'))};
const dec=v=>{if(v===''||v==null)return NaN;const s=String(v).trim();return parseFloat(s.includes(',')?s.replace(/\./g,'').replace(',','.'):s)};
const fmt2=n=>isFinite(n)?n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}):'—';
const hoje=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const agora=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const mins=t=>{if(!t||!/^\d{1,2}:\d{2}$/.test(t))return NaN;const[h,m]=t.split(':').map(Number);return h*60+m};
const durMin=(a,b)=>{let x=mins(a),y=mins(b);if(!isFinite(x)||!isFinite(y))return NaN;if(y<x)y+=1440;return y-x};
const durTxt=m=>isFinite(m)?(Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'')):'—';
const dataBR=d=>d?d.split('-').reverse().join('/'):'';
const uidGen=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const DEF_CFG={consumo:'10,4',preco:'5,97'};
const ETAPA_PCT=['pacotes','Pacotes'];
const ETAPAS=[['casa','Saí de casa'],['base','Cheguei na base'],['carregado','Saí carregado'],['ultima','Última entrega'],['retorno','Cheguei em casa']];
const ET=r=>r&&r.modo==='simples'?[ETAPAS[0],ETAPA_PCT,ETAPAS[4]]:ETAPAS;
const INFO={
pctc:'Pct. carreg. = pacotes carregados na saída da base.',
pctd:'Pct. dev. = pacotes devolvidos: os que voltaram sem entregar.',
colar:'Opcional. O Claude lê a mensagem que a transportadora mandou e preenche só o que encontrar; o que não estiver na mensagem fica em branco para você completar. Confira antes de salvar.',
aux:'Ajuda de combustível que a empresa paga além do valor da rota. Se for por km: ao marcar o pagamento como Pago, digite o valor que caiu. O app aprende quanto a empresa paga por km rodado e ajusta as próximas estimativas.',
fer:'Marque os feriados que esta empresa paga com valor diferente, para o cálculo sair certo.',
forma:'Como a empresa paga você: por pacote entregue, por hora trabalhada ou por bloco com valor fechado.',
lucro:'Lucro = ganho + auxílio − combustível do dia inteiro (casa até casa).',
margem:'Margem = quanto do ganho sobra depois do combustível.',
km:'Quilometragem total que o veículo já rodou: o número do ODO no painel, sem vírgula. Não use o TRIP, que é o parcial e pode ser zerado.',
pag:'Escolha de quanto em quanto tempo esta empresa paga e o dia em que o dinheiro cai. O app monta sozinho o período de cada pagamento e mostra um exemplo logo abaixo. Se a data cair no sábado ou domingo, passa para a segunda.',
nfi:'Se a empresa só paga depois que você envia a nota fiscal (NFS-e), marque Sim: o app avisa quando o período fechar para você não esquecer.',
dias:'Conte os dias entre o último dia trabalhado do ciclo e o dia em que o dinheiro cai na conta. Ex.: ciclo de 1 a 15 e pagamento no dia 30 = 15 dias. Ciclo diário, trabalhou hoje e recebe amanhã = 1 dia.',
cons:'Usado para calcular o combustível só enquanto não houver abastecimentos registrados na aba Combustível.',
parcial:'Abastece um valor ou alguns litros por dia? Marque “Parcial” e informe o km do painel: o app estima o consumo pela média dos abastecimentos.',
recInfo:'Toque num pagamento para ver os valores de cada dia. Datas que caem no sábado ou domingo passam para a segunda.',
liquido:'Bruto = o que caiu na conta (ou o valor calculado, se você não informou). Líquido = bruto menos o combustível das rotas desses pagamentos. Conta pela data em que o dinheiro caiu.',
depois:'Esqueceu de registrar algum momento? Toque em “Preencher depois” na etapa e complete quando puder.',
juntar:'Os pacotes e os devolvidos das duas partes são somados, então o total entregue não muda ao juntar. A segunda rota é apagada depois de juntar.',
empSalva:'O que você digita nas rotas (estação, horário de bloco, região nova, valor) é salvo no cadastro da empresa.',
blocosH:'Na rota você escolhe o bloco e o app calcula: horas × valor da hora. Sem bloco, conta as horas trabalhadas.',
regTipo:'Fixa: já vem preenchida no “Saí carregado”. Aleatória: você digita na rota e as novas ficam salvas aqui.',
meta:'Lucro é o que sobra depois do combustível. A meta do mês aparece no cartão grande da tela inicial e a da semana no cartão menor. A semana vai de segunda a domingo.',
backup:'Um arquivo com tudo: empresas, rotas, combustível e pagamentos. Use “Restaurar” para trazer seus dados para outro aparelho. “Enviar backup”: mande para o seu e-mail e guarde o arquivo .txt do jeito que chegou, sem abrir nem converter.',
tentativa:'Se a empresa permite nova tentativa de entrega em outro dia, não conte esses pacotes como devolvidos nem nos carregados deste dia: corrija o “Pct. carreg.” e registre uma nova rota no dia seguinte.',
fonte:'',
admVagas:'Quem cria uma conta nova entra como “Aguardando aprovação” e não vê nada até você tocar em “Aprovar”. “Bloquear” tira o acesso na hora e guarda os dados da pessoa. “Liberar vaga” tira a pessoa e deixa a vaga livre para outra conta.',
admCat:'Empresas entram no catálogo depois da primeira rota concluída (e, se exigem nota, com o CNPJ confirmado na Receita). Ganham “verificada” depois do primeiro pagamento recebido. “Remover” tira a empresa da lista para todos e impede que ela volte; “Restaurar” desfaz.',
catalogo:'O app não tem vínculo com as empresas. Estes dados foram cadastrados por entregadores que usam o app; confira antes de usar. Ao usar, o app preenche forma de pagamento, ciclo e nota fiscal. Os valores que você recebe e as suas regiões você preenche, porque mudam de pessoa para pessoa.',
pausa:'Use quando parar no meio da rota para algo pessoal (almoço, resolver algo em casa). Toque em Pausar com o km do painel e em Retomar quando voltar. O tempo parado não conta no tempo da rota. O km entre pausar e retomar fica como pessoal: se pausar ainda na rota, a ida até em casa não entra no combustível; se pausar já em casa, entra. Retome no mesmo tipo de lugar onde pausou.',
hbloco:'Informe a quantidade de horas que será paga, conforme a escala disponibilizada. Sem bloco escolhido, o app paga pelas horas trabalhadas.',
trip:'Opcional. É o hodômetro parcial (trip) que você zera a cada abastecimento: quantos km o carro rodou com o tanque anterior. Com ele, um único tanque cheio já mostra o consumo.'};
let db=null,uid=null,base=null,sample=null;
let authView=false,authModo='entrar',authMsg='',authBusy=false,userEmail='',lockView=false,bioOk=false,dbErr='',authReady=false,libView='';
let pags={},nfOpen=false,abExp=false,menuOpen=false,swap=false,cardOff=0,abast=[],A=null,empresas=[],rotas=[],cfg={...DEF_CFG},loaded={e:false,r:false},offline=false;
let catalogo=[],catSemeado=false;
const normNome=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const ODO_SVG='<svg viewBox="0 0 240 92" width="100%" style="display:block;margin-bottom:6px" role="img" aria-label="Painel do carro com o odômetro total (ODO) e o parcial (TRIP)"><rect x="2" y="2" width="236" height="88" rx="14" fill="#1B1F1E" stroke="#3A4C42"/><path d="M28 62 A42 42 0 0 1 112 62" fill="none" stroke="#3A4C42" stroke-width="4" stroke-linecap="round"/><line x1="70" y1="62" x2="88" y2="32" stroke="#E8EFEA" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="62" r="4" fill="#E8EFEA"/><text x="70" y="80" text-anchor="middle" font-size="9" fill="#9FB0A7">km/h</text><path d="M150 54 A22 22 0 0 1 194 54" fill="none" stroke="#3A4C42" stroke-width="3"/><text x="148" y="66" font-size="8" fill="#9FB0A7">E</text><text x="192" y="66" font-size="8" fill="#9FB0A7">F</text><line x1="172" y1="54" x2="182" y2="40" stroke="#E8EFEA" stroke-width="2"/><rect x="132" y="10" width="96" height="16" rx="3" fill="#0B2A20" stroke="#3DBB90" stroke-width="1.5"/><text x="137" y="22" font-size="9" fill="#3DBB90" font-weight="bold">ODO</text><text x="224" y="22" text-anchor="end" font-size="10" fill="#9BE0C6" font-family="monospace">123456 km</text><rect x="132" y="70" width="96" height="14" rx="3" fill="#1B1F1E" stroke="#3A4C42"/><text x="137" y="80" font-size="8" fill="#9FB0A7">TRIP A</text><text x="224" y="80" text-anchor="end" font-size="9" fill="#9FB0A7" font-family="monospace">345,6</text></svg>';
const CAT_FORA=['id','estacoes','horarios','valorSemana','valorDomingo','auxValor','auxAprendido','feriados','feriadosAtivo','regioes','regiaoFixa','_novo','_colar','_cat','criadoPor','atualizado'];
const soDig=t=>String(t||'').replace(/\D/g,'');
function cnpjOk(t){const c=soDig(t);if(c.length!==14||/^(\d)\1+$/.test(c))return false;const dv=n=>{let s=0,p=n-7;for(let i=0;i<n;i++){s+=+c[i]*p--;if(p<2)p=9}const r=s%11;return r<2?0:11-r};return dv(12)===+c[12]&&dv(13)===+c[13]}
const cnpjMask=t=>{const c=soDig(t).slice(0,14);let o=c.slice(0,2);if(c.length>2)o+='.'+c.slice(2,5);if(c.length>5)o+='.'+c.slice(5,8);if(c.length>8)o+='/'+c.slice(8,12);if(c.length>12)o+='-'+c.slice(12);return o};
const cnpjFmt=t=>{const c=soDig(t);return c.length===14?c.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,'$1.$2.$3/$4-$5'):t};
let catTodos=[];
let USO={telas:{},acoes:{},catUsados:{}},usoT=null,excluindo=false,privMostrado=false;
function uso(g,k){if(!k)return;USO[g][k]=(USO[g][k]||0)+1;clearTimeout(usoT);usoT=setTimeout(usoFlush,20000)}
let usoUlt=0;
function usoFlush(){if(excluindo||!db||!uid||window._vagaStatus!=='ativo')return;const falta=16000-(Date.now()-usoUlt);if(falta>0){clearTimeout(usoT);usoT=setTimeout(usoFlush,falta+200);return}usoUlt=Date.now();const inc=firebase.firestore.FieldValue&&firebase.firestore.FieldValue.increment;const d={ultimoAcesso:Date.now(),email:(firebase.auth().currentUser||{}).email||'',t:firebase.firestore.FieldValue.serverTimestamp()};let n=0;
 ['telas','acoes'].forEach(g=>{const o={};Object.keys(USO[g]).forEach(k=>{o[k]=inc?inc(USO[g][k]):USO[g][k];n++});if(Object.keys(o).length)d[g]=o});
 if(Object.keys(USO.catUsados).length){d.catUsados={};Object.keys(USO.catUsados).forEach(k=>d.catUsados[k]=true)}if(USO.abertura){d.aberturas=inc?inc(1):1;delete USO.abertura}
 USO={telas:{},acoes:{},catUsados:{}};db.collection('stats').doc(uid).set(d,{merge:true}).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')usoFlush()});
function loadCatalogo(){if(!db)return;db.collection('catalogo').get().then(s=>{window._catOk=true;catTodos=s.docs.map(d=>({...d.data(),_id:d.id})).filter(x=>x&&typeof x.nome==='string'&&x.nome.trim());catalogo=catTodos.filter(x=>!x.removido);if(!catSemeado&&loaded.e&&loaded.r){catSemeado=true;catSync()}if(view==='empresa'||view==='admin')render()}).catch(()=>{})}
function catMotivo(e){if(!rotas.some(r=>r.empresaId===e.id&&r.status==='fechada'))return'entra depois da primeira rota concluída';if(e.nf&&!cnpjOk(e.cnpj))return'falta o CNPJ';if(e.nf&&!e.razaoSocial)return'falta confirmar o CNPJ na Receita (abra e salve a empresa com internet)';return''}
function catStatusHtml(e){if(!e||e._novo)return'';const c=catTodos.find(x=>x._id===normNome(e.nome));let t,cls='a';if(c&&c.removido)t='Removida do catálogo pelo administrador.';else if(c){t='Está no catálogo de empresas'+(c.verificada?' · ✓ verificada':'')+'.';cls='g'}else{const m=catMotivo(e);t=m?'Fora do catálogo: '+m+'.':'Vai entrar no catálogo na próxima abertura do app.'}return`<div class="banner ${cls}" style="margin-top:12px;font-size:13px">${esc(t)}</div>`}
function catElegivel(e){if(!e||!e.nome)return false;if(!rotas.some(r=>r.empresaId===e.id&&r.status==='fechada'))return false;if(e.nf&&!(cnpjOk(e.cnpj)&&e.razaoSocial))return false;return true}
function catVerif(e){try{return ciclosPag().some(g=>g.empId===e.id&&g.pago)}catch(x){return false}}
const catConfPend=new Set();
async function catConfirmaCnpj(e){if(catConfPend.has(e.id))return;catConfPend.add(e.id);const res=await receitaGet(soDig(e.cnpj));if(res.st!=='ok')return;const e2={...e,razaoSocial:res.razao,situacao:res.sit};const i=empresas.findIndex(x=>x.id===e.id);if(i>=0)empresas[i]=e2;await saveEmp(e2);catPublicar(e2);if(view==='empresas'||view==='admin')render()}
function catSync(){if(excluindo||!db||!uid||!window._catOk)return;empresas.forEach(e=>{if(e.nf&&cnpjOk(e.cnpj)&&!e.razaoSocial&&rotas.some(r=>r.empresaId===e.id&&r.status==='fechada'))catConfirmaCnpj(e);else if(catElegivel(e))catPublicar(e)});
 catTodos.filter(c=>c.criadoPor===uid&&!c.removido).forEach(c=>{const e=empresas.find(x=>x.id===c.origem)||empresas.find(x=>normNome(x.nome)===c._id);if(!e||!catElegivel(e)||normNome(e.nome)!==c._id){db.collection('catalogo').doc(c._id).delete().then(()=>{catTodos=catTodos.filter(x=>x._id!==c._id);catalogo=catalogo.filter(x=>x._id!==c._id)}).catch(()=>{})}})}
function catMatches(q){const n=normNome(q);return catalogo.filter(c=>(!n||normNome(c.nome).startsWith(n)||(n.length>=3&&n.startsWith(normNome(c.nome))))).sort((a,b)=>(b.verificada?1:0)-(a.verificada?1:0)||a.nome.localeCompare(b.nome))}
function catPublicar(e){if(!db||!uid||!e||!e.nome||!catElegivel(e))return;const id=normNome(e.nome);if(!id)return;if(catTodos.some(c=>c._id===id&&c.removido))return;if(soDig(e.cnpj).length===14&&catalogo.some(c=>soDig(c.cnpj)===soDig(e.cnpj)&&c.criadoPor!==uid))return;const ex=catalogo.find(c=>normNome(c.nome)===id);if(ex&&ex.criadoPor!==uid)return;
 const c={};Object.keys(e).forEach(k=>{if(!CAT_FORA.includes(k)&&e[k]!==undefined&&e[k]!=='')c[k]=e[k]});c.criadoPor=uid;c.origem=e.id;c.verificada=catVerif(e);c.atualizado=Date.now();
 const prev=catTodos.find(x=>x._id===id);if(prev&&prev.verificada===c.verificada&&JSON.stringify(Object.keys(c).filter(k=>k!=='atualizado').map(k=>[k,c[k]]))===JSON.stringify(Object.keys(c).filter(k=>k!=='atualizado').map(k=>[k,prev[k]])))return;
 db.collection('catalogo').doc(id).set(JSON.parse(JSON.stringify(c))).then(()=>{c._id=id;const i=catTodos.findIndex(x=>x._id===id);if(i>=0)catTodos[i]=c;else catTodos.push(c);catalogo=catTodos.filter(x=>!x.removido)}).catch(()=>{})}
let cnpjInfo={d:'',st:''};
async function receitaGet(d){const tm=ms=>new Promise((_,r)=>setTimeout(()=>r(new Error('t')),ms));
 try{const r=await Promise.race([fetch('https://brasilapi.com.br/api/cnpj/v1/'+d),tm(8000)]);if(r.status===404||r.status===400)return{st:'nf'};if(r.ok){const j=await r.json();return{st:'ok',razao:j.razao_social||'',fant:j.nome_fantasia||'',sit:j.descricao_situacao_cadastral||'',cid:j.municipio||'',uf:j.uf||''}}}catch(e){}
 try{const r=await Promise.race([fetch('https://open.cnpja.com/office/'+d),tm(8000)]);if(r.status===404||r.status===400)return{st:'nf'};if(r.ok){const j=await r.json();return{st:'ok',razao:j.company?.name||'',fant:j.alias||'',sit:j.status?.text||'',cid:j.address?.city||'',uf:j.address?.state||''}}}catch(e){}
 return{st:'err'}}
async function cnpjBuscar(d){cnpjInfo={d,st:'load'};cnpjBoxUp();const res=await receitaGet(d);if(cnpjInfo.d!==d)return;
 if(res.st==='ok'){const{st,...info}=res;cnpjInfo={d,st:'ok',...info};if(E&&soDig(E.cnpj)===d){E.razaoSocial=info.razao;E.situacao=info.sit;if(!(E.nome||'').trim()&&E._passo!=='cnpj'){E.nome=tCase(info.fant||info.razao);const x=document.querySelector('[data-xf=nome]');if(x)x.value=E.nome}}}else cnpjInfo={d,st:res.st};cnpjBoxUp()}
function cnpjBoxUp(){const x=document.getElementById('cnpjBox');if(x)x.innerHTML=cnpjBoxHtml()}
const tCase=t=>String(t||'').toLowerCase().replace(/(^|[\s/&(-])([a-zà-ú])/g,(m,a,b)=>a+b.toUpperCase()).replace(/\b(Ltda|Me|Eireli|S\/a|Sa|Epp)\b/gi,m=>m.toUpperCase()).replace(/ (E|De|Da|Do|Das|Dos) /g,m=>m.toLowerCase());
function cnpjBoxHtml(){if(!E)return'';if(E._passo==='cnpj')return guiaCnpjHtml();const d=soDig(E.cnpj);if(d.length<14)return'';if(!cnpjOk(d))return`<div class="small" style="color:var(--r)">CNPJ inválido: confira os números.</div>`;
 const cat=E._novo&&!E._cat?catalogo.find(c=>soDig(c.cnpj)===d):null;const catH=cat?`<div class="banner g row" style="margin:0;gap:8px"><span style="flex:1">${esc(cat.nome)} já está no app.</span><button class="link" data-act="catUsar" data-v="${esc(normNome(cat.nome))}">Usar dados</button></div>`:'';
 const i=cnpjInfo;if(i.d!==d)return catH;
 if(i.st==='load')return catH+`<div class="small">Consultando na Receita…</div>`;
 if(i.st==='nf')return catH+`<div class="banner r" style="margin:0">CNPJ não encontrado na Receita. Confira os números.</div>`;
 if(i.st==='err')return catH+`<div class="small">Não consegui consultar a Receita agora (sem internet?). Você pode salvar mesmo assim.</div>`;
 if(i.st!=='ok')return catH;const ativa=/ativa/i.test(i.sit)&&!/inativa/i.test(i.sit);const nm=n=>tCase(n);
 return catH+`<div style="background:var(--soft);border-radius:10px;padding:10px" class="col"><div class="row" style="gap:6px"><b style="font-size:14px;flex:1">${esc(nm(i.razao))}</b><span class="tag ${ativa?'g':'a'}">${esc(tCase(i.sit)||'—')}</span></div>
 ${i.fant?`<div class="small">Nome fantasia: <b style="color:var(--ink)">${esc(nm(i.fant))}</b></div>`:''}${i.cid?`<div class="small">${esc(tCase(i.cid))}${i.uf?' / '+esc(i.uf):''}</div>`:''}
 ${ativa?'':`<div class="small" style="color:#633806">Atenção: a empresa não está ativa na Receita.</div>`}
 </div>`}
const CICLO_TXT={diario:'todo dia',semanal:'toda semana',quinzenal:'a cada 15 dias',mensal:'todo mês'};
const nomeBate=(nome,i)=>{const a=normNome(nome),r=normNome(i.razao),f=normNome(i.fant);return a.length>=2&&(r.startsWith(a)||(f&&(f.startsWith(a)||a.startsWith(f))))};
function guiaCat(d){const c=catalogo.find(x=>soDig(x.cnpj)===d);if(c)return c;const i=cnpjInfo.d===d&&cnpjInfo.st==='ok'?cnpjInfo:null;return i?catalogo.find(x=>nomeBate(x.nome,i))||null:null}
function guiaMeu(d){const i=cnpjInfo.d===d&&cnpjInfo.st==='ok'?cnpjInfo:null;return empresas.find(e=>soDig(e.cnpj)===d)||(i?empresas.find(e=>nomeBate(e.nome,i)):null)||null}
function guiaSugHtml(ms,vazio){const cab=`<div class="row small" style="gap:4px;margin-bottom:-2px">Informado por outros entregadores ${info('catalogo','empresas informadas')}</div>${tip('catalogo')}`;if(!ms.length)return vazio?`<div class="small">${vazio}</div>`:'';
 return cab+`<div style="border:1px solid var(--line2);border-radius:10px;overflow:hidden">${ms.slice(0,6).map((c,ix)=>{const meu=empresas.find(e=>normNome(e.nome)===normNome(c.nome)||(soDig(c.cnpj).length===14&&soDig(e.cnpj)===soDig(c.cnpj)));const st=`display:flex;width:100%;box-sizing:border-box;align-items:center;gap:8px;padding:10px 12px;min-height:48px;background:var(--card,#fff);border:0;${ix?'border-top:1px solid var(--line);':''}font:inherit;color:var(--ink);text-align:left;text-decoration:none;cursor:pointer`;
  const sub=meu?'Você já tem esta empresa · toque para abrir':[{pacote:'Por pacote',hora:'Por hora',bloco:'Por bloco'}[c.forma]||'',c.ciclo?(CICLO_TXT[c.ciclo]||c.ciclo):'',c.nf?'com nota':''].filter(Boolean).map(esc).join(' · ')+(soDig(c.cnpj).length===14?'<br>'+esc(cnpjMask(c.cnpj)):'');
  const inner=`<span style="flex:1"><b style="font-size:14px">${esc(c.nome)}</b>${c.verificada?' <span class="tag g">✓ verificada</span>':''}<span class="small" style="display:block">${sub}</span></span><span style="color:var(--mute)">›</span>`;return meu?`<a href="#empresa-${esc(meu.id)}" style="${st}">${inner}</a>`:`<button data-act="catSug" data-v="${esc(normNome(c.nome))}" style="${st}">${inner}</button>`}).join('')}</div>`}
function guiaCnpjHtml(){if(E._q){const q=E._q.trim();if(q.length<2)return'';return guiaSugHtml(catMatches(q),'Nenhuma empresa com esse nome informada por outros entregadores. Digite o CNPJ para consultar na Receita.')}
 const d=soDig(E.cnpj);if(d.length>=6&&d.length<14)return guiaSugHtml(catalogo.filter(c=>soDig(c.cnpj).startsWith(d)).sort((a,b)=>(b.verificada?1:0)-(a.verificada?1:0)||a.nome.localeCompare(b.nome)),'');if(d.length<14)return'';if(!cnpjOk(d))return`<div class="small" style="color:var(--r)">CNPJ inválido: confira os números.</div>`;
 const cat=guiaCat(d);const meu=guiaMeu(d);const i=cnpjInfo.d===d?cnpjInfo:{st:''};let h='';
 if(meu)h+=`<div class="banner a row" style="margin:0;gap:8px"><span style="flex:1">Você já tem <b>${esc(meu.nome)}</b> cadastrada.</span><a href="#empresa-${esc(meu.id)}" class="link">Abrir</a></div>`;
 if(cat)h+=`<div class="banner g" style="margin:0;display:block"><b>${esc(cat.nome)}</b> · informado por outros entregadores<br><span style="font-size:12px">${esc({pacote:'Pacote',hora:'Por hora',bloco:'Bloco'}[cat.forma]||'')}${cat.ciclo?' · '+esc(CICLO_TXT[cat.ciclo]||cat.ciclo):''}${cat.nf?' · com nota fiscal':''}</span></div>`;
 if(i.st==='load')h+=`<div class="small">Consultando no app e na Receita…</div>`;
 else if(i.st==='nf')h+=`<div class="banner r" style="margin:0">CNPJ não encontrado na Receita. Confira os números.</div>`;
 else if(i.st==='err')h+=`<div class="small">Não consegui consultar a Receita agora. Você pode continuar mesmo assim.</div>`;
 else if(i.st==='ok'){const ativa=/ativa/i.test(i.sit)&&!/inativa/i.test(i.sit);const a=normNome(cat?.nome),r=normNome(i.razao),f=normNome(i.fant);const conf=cat&&a&&(r.includes(a)||(f&&(f.includes(a)||a.includes(f))));
  h+=`<div style="background:var(--soft);border-radius:10px;padding:10px" class="col"><b style="font-size:14px">${esc(tCase(i.razao))}</b>${i.fant?`<div class="small">Nome fantasia: ${esc(tCase(i.fant))}</div>`:''}<div class="small">${esc(tCase(i.sit)||'—')}${i.cid?' · '+esc(tCase(i.cid))+(i.uf?' / '+esc(i.uf):''):''}</div>${ativa?'':`<div class="small" style="color:#633806">Atenção: a empresa não está ativa na Receita.</div>`}${cat?(conf?`<div style="color:var(--g2);font-size:13px;font-weight:600">✓ Nome confere</div>`:`<div class="small" style="color:#633806">O nome no app (${esc(cat.nome)}) é diferente do da Receita. Confira no próximo passo.</div>`):''}</div>`}
 if(i.st&&i.st!=='load')h+=`<button class="btn" data-act="guiaCont">${cat?'Continuar com esses dados':'Continuar'}</button>`;
 return h}
const CAT_NAO_COPIAR=['origem','verificada','removido','removidoEm','situacao','razaoSocial'];
function catLimpo(v,d){if(typeof v==='string')return v.slice(0,200);if(typeof v==='number')return isFinite(v)?v:undefined;if(typeof v==='boolean')return v;if(d>=2||v===null||typeof v!=='object')return undefined;
 if(Array.isArray(v))return v.slice(0,60).map(x=>catLimpo(x,d+1)).filter(x=>x!==undefined);const o={};Object.keys(v).slice(0,30).forEach(k=>{if(/^[a-zA-Z][a-zA-Z0-9]{0,30}$/.test(k)){const x=catLimpo(v[k],d+1);if(x!==undefined)o[k]=x}});return o}
function catCarregar(c){Object.keys(c).forEach(k=>{if(CAT_FORA.includes(k)||CAT_NAO_COPIAR.includes(k)||!/^[a-zA-Z][a-zA-Z0-9]{0,30}$/.test(k))return;const x=catLimpo(c[k],0);if(x!==undefined)E[k]=x});E._cat=c.nome}
function cnpjAuto(){if(E&&E.nf&&cnpjOk(E.cnpj)&&cnpjInfo.d!==soDig(E.cnpj))setTimeout(()=>{if(E&&cnpjInfo.d!==soDig(E.cnpj))cnpjBuscar(soDig(E.cnpj))},50)}
function guiaHtml(){const P=E._passo;
 if(P==='nf')return`<div class="card col"><div class="small">Passo 1 de 2</div><b style="font-size:17px">A empresa exige nota fiscal para pagar?</b><div class="grid2"><button class="btn2" data-act="guiaNf" data-v="1" style="min-height:48px">Sim</button><button class="btn2" data-act="guiaNf" data-v="0" style="min-height:48px">Não</button></div><div class="small">Ex.: algumas transportadoras exigem nota, outras não.</div></div>`;
 if(P==='cnpj')return`<div class="card col"><div class="small">Passo 2 de 2</div><b style="font-size:17px">CNPJ ou nome da empresa</b><input maxlength="80" value="${esc(E._q||cnpjMask(E.cnpj||''))}" placeholder="00.000.000/0000-00 ou nome" data-xf="cnpj" data-live="cnpjq" autocomplete="off" autofocus><div id="cnpjBox" class="col" style="gap:8px">${cnpjBoxHtml()}</div><button class="link" data-act="guiaSemCnpj" style="align-self:flex-start;padding:0">Não tenho o CNPJ agora</button><button class="link" data-act="guiaVolta" style="align-self:flex-start;padding:0;color:var(--mute)">‹ Voltar</button></div>`;
 return`<div class="card col"><div class="small">Passo 2 de 2</div><b style="font-size:17px">Qual empresa?</b><input value="${esc(E.nome||'')}" placeholder="Comece a digitar o nome" data-xf="nome" data-live="cat" autocomplete="off" autofocus><div id="catBox">${catBoxHtml()}</div><button class="btn2" data-act="guiaZero">+ Cadastrar do zero</button><button class="link" data-act="guiaVolta" style="align-self:flex-start;padding:0;color:var(--mute)">‹ Voltar</button></div>`}
function catBoxHtml(){if(!E||!E._novo)return'';if(E._passo==='form'&&!E._cat)return E._semCnpj?`<div class="banner a" style="margin-top:12px">Sem CNPJ por enquanto. Você pode completar depois em Empresas.</div>`:'';if(E._cat)return`<div class="banner g row" style="margin-top:12px;gap:8px"><span style="flex:1">Dados de <b>${esc(E._cat)}</b> carregados. Confira e preencha os valores que você recebe.</span></div>`;
 if(E._passo==='lista'){const q=(E.nome||'').trim();if(!q)return'';const ms=catMatches(q);if(!ms.length)return`<div class="small" style="padding:6px 2px">Nenhuma empresa com esse nome informada por outros entregadores. Toque em “Cadastrar do zero”.</div>`;
  return`<div style="border:1px solid var(--line2);border-radius:10px;overflow:hidden;margin-top:-4px">${ms.slice(0,6).map((c,ix)=>{const meu=empresas.find(e=>normNome(e.nome)===normNome(c.nome)||(soDig(c.cnpj).length===14&&soDig(e.cnpj)===soDig(c.cnpj)));const st=`display:flex;width:100%;box-sizing:border-box;align-items:center;gap:8px;padding:10px 12px;min-height:48px;background:var(--card,#fff);border:0;${ix?'border-top:1px solid var(--line);':''}font:inherit;color:var(--ink);text-align:left;text-decoration:none;cursor:pointer`;const sub=meu?'Você já tem esta empresa · toque para abrir':`${esc({pacote:'Por pacote',hora:'Por hora',bloco:'Por bloco'}[c.forma]||'')}${c.ciclo?' · '+esc(CICLO_TXT[c.ciclo]||c.ciclo):''}`;
   const inner=`<span style="flex:1"><b style="font-size:14px">${esc(c.nome)}</b>${c.verificada?' <span class="tag g">✓ verificada</span>':''}<span class="small" style="display:block">${sub}</span></span><span style="color:var(--mute)">›</span>`;return meu?`<a href="#empresa-${esc(meu.id)}" style="${st}">${inner}</a>`:`<button data-act="catUsar" data-v="${esc(normNome(c.nome))}" style="${st}">${inner}</button>`}).join('')}</div>`}
 const ms=catMatches(E.nome);if(!catalogo.length||!ms.length)return'';
 return`<div class="card col" style="gap:6px"><div class="row" style="gap:6px"><b style="font-size:14px;flex:1">${(E.nome||'').trim()?'Informado por outros entregadores':'Informadas por outros entregadores'}</b>${info('catalogo','empresas cadastradas')}</div>
 ${ms.slice(0,8).map(c=>{const meu=empresas.find(e=>normNome(e.nome)===normNome(c.nome)||(soDig(c.cnpj).length===14&&soDig(e.cnpj)===soDig(c.cnpj)));return meu?`<a href="#empresa-${esc(meu.id)}" class="row" style="width:100%;box-sizing:border-box;border:1px dashed var(--line2);border-radius:10px;padding:8px 10px;color:var(--ink);text-decoration:none;gap:8px;min-height:48px"><span style="flex:1"><b style="font-size:14px">${esc(c.nome)}</b><span class="small" style="display:block">Você já tem esta empresa cadastrada</span></span><span style="color:var(--g2);font-weight:600;font-size:13px">Abrir</span></a>`:`<button class="row" data-act="catUsar" data-v="${esc(normNome(c.nome))}" style="width:100%;border:1px solid var(--line2);background:none;border-radius:10px;padding:8px 10px;font:inherit;color:var(--ink);text-align:left;gap:8px;min-height:48px;cursor:pointer"><span style="flex:1"><b style="font-size:14px">${esc(c.nome)}</b><span class="small" style="display:block">${esc({pacote:'Por pacote',hora:'Por hora',bloco:'Por bloco'}[c.forma]||'')}${c.ciclo?' · '+esc(CICLO_TXT[c.ciclo]||c.ciclo):''}${c.nf?' · com nota fiscal':''}</span></span><span style="color:var(--g2);font-weight:600;font-size:13px">Usar dados</span></button>`}).join('')}</div>`}
let pzForm=null,jnSel='',jnOpen=false;
let view='inicio',edit=null,cur=null,openInfo=new Set(),savedAt='',saveErr='',startForm=null,empMsg='';
const chain={};
const write=(ref,data)=>{const k=ref.path;chain[k]=(chain[k]||Promise.resolve()).then(()=>ref.set(JSON.parse(JSON.stringify(data)))).then(()=>{saveErr='';return true}).catch(e=>{saveErr=e&&e.code==='quota_exceeded'?'Espaço do banco cheio.':'Não salvou no servidor; ficou guardado neste aparelho.';paintSave();return false});return chain[k]};
const del=ref=>{chain[ref.path]=(chain[ref.path]||Promise.resolve()).then(()=>ref.delete()).catch(()=>{});return chain[ref.path]};
const ls={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},rm:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const empRef=id=>base.collection('empresas').doc(id);
const rotaRef=id=>base.collection('rotas').doc(id);
const info=(k,label)=>`<button type="button" class="i" data-info="${k}" aria-label="O que é ${esc(label)}?">i</button>`;
const tip=k=>'';
const getEmp=id=>empresas.find(e=>e.id===id);
const isDomingo=d=>new Date(d+'T12:00:00').getDay()===0;
function valorDia(emp,d){if(!emp)return NaN;if(emp.feriadosAtivo){const f=(emp.feriados||[]).find(x=>x.data===d);if(f&&isFinite(dec(f.valor)))return dec(f.valor)}
 if(isDomingo(d)&&isFinite(dec(emp.valorDomingo)))return dec(emp.valorDomingo);return dec(emp.valorSemana)}
function calc(r){const e=r.etapas||{};const k=x=>numKm(e[x]?.km);const simp=r.modo==='simples';
 const pz=pausaTot(r);let kmRota=simp?NaN:k('ultima')-k('base');let kmDia=k('retorno')-k('casa');
 let tRota=simp?durMin(e.casa?.hora,e.retorno?.hora):durMin(e.base?.hora,e.ultima?.hora);kmRota-=pz.km;kmDia-=pz.km;tRota-=pz.min;
 const sp=simp&&isFinite(num(e.pacotes?.carregados));let entregues=NaN;if(sp){const dv=num(e.pacotes.devolvidos);entregues=num(e.pacotes.carregados)-(isFinite(dv)?dv:0)}else if(simp||r.modoPacotes==='entregues')entregues=num(r.entregues);else{const c=num(e.carregado?.pacotes),dv=num(e.ultima?.devolvidos);if(isFinite(c))entregues=c-(isFinite(dv)?dv:0)}
 const carreg=sp?num(e.pacotes.carregados):(simp||r.modoPacotes==='entregues')?NaN:num(e.carregado?.pacotes);
 let ganho=NaN;if(r.forma==='bloco')ganho=dec(r.bloco?.valor);else if(r.forma==='pacote')ganho=entregues*dec(r.valorUnit);else if(r.forma==='hora')ganho=(dec(r.horasBloco)>0?dec(r.horasBloco):tRota/60)*dec(r.valorUnit);
 if(r.ganhoFixo!=null&&r.ganhoFixo!=='')ganho=dec(r.ganhoFixo);
 let aux=0;if(r.auxFixo!=null&&r.auxFixo!==''){aux=dec(r.auxFixo)||0}else if(r.auxilio?.ativo){aux=r.auxilio.tipo==='km'?((simp?kmDia:kmRota)>0?(simp?kmDia:kmRota):0)*dec(r.auxilio.valor):dec(r.auxilio.valor);if(!isFinite(aux))aux=0}
 const fu=fuelAt(r.data);const custoKm=fu.preco/fu.consumo;
 const kmComb=isFinite(kmDia)&&kmDia>0?kmDia:(isFinite(kmRota)?kmRota:NaN);
 const comb=kmComb*custoKm;const receita=(isFinite(ganho)?ganho:0)+aux;const lucro=receita-(isFinite(comb)?comb:0);
 return{pzMin:pz.min,pzKm:pz.km,pzN:pz.n,kmRota,kmDia,tRota,entregues,carreg,ganho,aux,comb,custoKm,receita,lucro,margem:receita>0?lucro/receita:NaN,pctEnt:carreg>0?entregues/carreg:NaN}}
function pausaTot(r){let min=0,km=0,n=0;(r.pausas||[]).forEach(p=>{if(!p.horaVolta)return;n++;const d=durMin(p.hora,p.horaVolta);if(isFinite(d)&&d>0)min+=d;const k=numKm(p.kmVolta)-numKm(p.km);if(isFinite(k)&&k>0)km+=k});return{min,km,n}}
const pausaAberta=r=>(r.pausas||[]).find(p=>!p.horaVolta);
const fmt1=n=>isFinite(n)?n.toLocaleString('pt-BR',{maximumFractionDigits:1}):'—';
const TIPOS=[['gasolina','Gasolina'],['etanol','Etanol'],['diesel','Diesel'],['gnv','GNV']];
const ordAb=l=>[...l].sort((a,b)=>(a.data+String(numKm(a.odo)||0).padStart(9,'0')).localeCompare(b.data+String(numKm(b.odo)||0).padStart(9,'0')));
function somaTrips(ds,ant){let km=0,nz=false,p=ant;for(const y of ds){const t=dec(y.trip);if(!isFinite(t))return{km:NaN,nz:false};const d=p?numKm(y.odo)-numKm(p.odo):NaN;
  if(km>0&&d>=0&&t>d+5&&Math.abs(t-(km+d))<=Math.max(5,km*.01)){km=t;nz=true}else km+=t;p=y}return{km,nz}}
function ciclos(lista){const f=ordAb(lista);const out=[];let prev=-1;
 f.forEach((x,i)=>{if(!x.cheio)return;const desde=f.slice(prev+1,i+1);const lit=desde.reduce((s,y)=>s+(dec(y.litros)||0),0);const ant=prev>=0?f[prev]:null;let{km,nz}=somaTrips(desde,ant);
  if(!(km>0)&&ant&&isFinite(numKm(x.odo))&&isFinite(numKm(ant.odo)))km=numKm(x.odo)-numKm(ant.odo);
  if(km>0&&lit>0){const odoFim=numKm(x.odo),odoIni=odoFim-km;const pulou=ant&&odoIni-numKm(ant.odo)>20;const a=pulou?null:ant;
   out.push({data:x.data,tipo:x.tipo||'gasolina',km,litros:lit,kml:km/lit,id:x.id,nz,ini:a?a.data:'',odoIni,odoFim,litCheio:dec(x.litros)||0,precoIni:a&&dec(a.preco)>0?dec(a.preco):dec(x.preco),parc:desde.slice(0,-1)})}prev=i});return out}
const kml1=n=>n.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
const custoTanque=c=>c.litCheio*c.precoIni+c.parc.reduce((s,y)=>s+(dec(y.litros)||0)*(dec(y.preco)||0),0);
// Quanto do tanque foi rodado em rotas: 'sim' (metade ou mais), 'poucas' ou 'nenhuma'. Sem dados para saber, conta como 'sim'.
let usoMemo=null;
function usoTanque(c){if(!loaded.r||!rotas.some(r=>r.status==='fechada'&&r.data&&r.data<=(c.ini||c.data)))return'sim';
 if(!usoMemo){usoMemo=new Map();setTimeout(()=>{usoMemo=null})}const ch=[c.id,c.odoIni,c.odoFim,c.ini,c.data].join('|');if(usoMemo.has(ch))return usoMemo.get(ch);
 let km=0,semKm=false;for(const r of rotas){if((r.status!=='fechada'&&r.status!=='aberta')||!r.data)continue;const ks=Object.values(r.etapas||{}).map(e=>e?numKm(e.km):NaN).filter(k=>k>0);const ab=r.status==='aberta';
  if(ks.length>(ab?0:1)&&isFinite(c.odoIni)){const q=Math.min(ab?Infinity:Math.max(...ks),c.odoFim)-Math.max(Math.min(...ks),c.odoIni);if(q>0)km+=q}
  else if(c.ini?r.data>=c.ini&&r.data<=c.data:r.data<=c.data&&(new Date(c.data)-new Date(r.data))/864e5<=30)semKm=true}
 const u=semKm||km>=c.km*.5?'sim':km>5?'poucas':'nenhuma';usoMemo.set(ch,u);return u}
const USO_TXT={poucas:'Poucas rotas',nenhuma:'Sem rotas'};
function tanqueCard(c,M,U){if(!c)return'';const ut=usoTanque(c);const custo=custoTanque(c);const ln=(a,b,f)=>`<div class="row small" style="justify-content:space-between;gap:12px;padding:3px 0${f?';font-weight:600;color:var(--ink)':''}"><span>${a}</span><span class="num" style="color:var(--ink)">${b}</span></div>`;
 return`<div class="card" id="tanque" style="margin-top:12px"><div class="row" style="justify-content:space-between;gap:8px"><b>${M.ele?'Última carga completa':'Último tanque'} · ${esc(dataBR(c.data).slice(0,5))}</b>${USO_TXT[ut]?`<span class="tag" style="background:var(--soft);color:var(--mute)">${USO_TXT[ut]}</span>`:''}</div>
 <div class="num big" style="margin-top:6px">${kml1(c.kml)} ${U.cons}</div><div class="small">${fmt1(c.km)} km ÷ ${fmt2(c.litros)} ${M.ele?'kWh':'litros'}</div>
 <div style="border-top:1px solid var(--line);margin-top:10px;padding-top:6px">${c.parc.length?ln(c.parc.length>1?'Parciais ('+c.parc.length+')':'Parcial de '+esc(dataBR(c.parc[0].data).slice(0,5)),fmt2(c.litros-c.litCheio)+' '+U.u)+ln(M.ele?'Carga completa':'Tanque cheio',fmt2(c.litCheio)+' '+U.u):''}${custo>0?ln('Preço médio (estimado)',brl(custo/c.litros)+'/'+U.u)+ln('Custo por km',brl(custo/c.km))+ln(M.ele?'Custo da carga':'Custo do tanque',brl(custo),1):''}</div>
 ${ut!=='sim'?'<div class="small" style="margin-top:6px">Fica como gasto e não entra na média usada nas rotas.</div>':''}</div>`}
function estimativa(lista){const f=lista.filter(x=>isFinite(numKm(x.odo))&&dec(x.litros)>0).sort((a,b)=>numKm(a.odo)-numKm(b.odo)).slice(-10);if(f.length<3)return null;
 const km=numKm(f[f.length-1].odo)-numKm(f[0].odo);const lit=f.slice(0,-1).reduce((s,x)=>s+dec(x.litros),0);return km>0&&lit>0?{kml:km/lit,km,litros:lit,n:f.length}:null}
const FUEL_VELHO=30;
const VEIC_TXT={carro:'Carro',moto:'Moto',van:'Van / Caminhão',bike:'Bicicleta'};const VEIC_EX={carro:['10','6'],moto:['35','20'],van:['9','4'],bike:['','40']};
function modoV(d){const t=cfg.veiculo||'carro',e=cfg.energia==='eletrico';if(d&&cfg.veicEm&&d<cfg.veicEm)return{t:'carro',ele:false,bike:false,zero:false};return{t,ele:e,bike:t==='bike',zero:t==='bike'&&!e}}
function UN(m){m=m||modoV();return m.ele?{aba:'Recarga',cons:'km/kWh',preco:'Preço do kWh',reg:'recarga',regs:'recargas',card:'Energia',qtd:'kWh',u:'kWh'}:{aba:'Combustível',cons:'km/l',preco:'Preço do litro',reg:'abastecimento',regs:'abastecimentos',card:'Combustível',qtd:'Litros',u:'L'}}
const cfgC=m=>m.ele?dec(cfg.consumoE):dec(cfg.consumo),cfgP=m=>m.ele?dec(cfg.precoE):dec(cfg.preco);
const abDoModo=m=>abast.filter(x=>m.ele?x.tipo==='eletrico':x.tipo!=='eletrico');
function fuelAt(d){const M=modoV(d);if(M.zero)return{consumo:1,preco:0,fonte:'zero',dias:0,last:null};if(M.bike)return{consumo:cfgC(M),preco:cfgP(M),fonte:'cfg',dias:0,last:null};
 const AB=abDoModo(M);const ate=AB.filter(x=>!d||x.data<=d);const base2=ate.length?ate:AB;
 const todos=ciclos(base2),trab=todos.filter(c=>usoTanque(c)==='sim');const cs=(trab.length?trab:todos).slice(-3);const last=[...base2].sort((a,b)=>a.data<b.data?-1:1).pop();
 const ref=d||hoje();const dias=last?Math.round((new Date(ref+'T12:00:00')-new Date(last.data+'T12:00:00'))/864e5):0;
 const manual=last&&dias>FUEL_VELHO&&cfg.combEm&&cfg.combEm>last.data&&cfg.combEm<=ref&&cfgC(M)>0&&cfgP(M)>0;
 if(manual)return{consumo:cfgC(M),preco:cfgP(M),fonte:'cfg',velho:true,dias,last};
 if(cs.length&&last&&isFinite(dec(last.preco))){const km=cs.reduce((s,c)=>s+c.km,0),l=cs.reduce((s,c)=>s+c.litros,0);return{consumo:km/l,preco:dec(last.preco),fonte:'abast',dias,last}}
 const est=estimativa(base2);const pr=last&&isFinite(dec(last.preco))?dec(last.preco):cfgP(M);
 if(est)return{consumo:est.kml,preco:pr,fonte:'est',dias,last};return{consumo:cfgC(M),preco:pr,fonte:'cfg',dias,last}}
const TAB_FUEL='<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3M7 7h5v4H7z"/>',TAB_PLUG='<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>';
function tabsUp(){const a=document.querySelector('#tabs a[data-t="abastecimento"]');const nav=document.getElementById('tabs');if(!a||!nav)return;const M=modoV();const k=M.bike?'bike':M.ele?'ele':'comb';if(a.dataset.k===k)return;a.dataset.k=k;a.style.display=M.bike?'none':'';nav.style.gridTemplateColumns=M.bike?'repeat(2,minmax(0,1fr))':'';a.innerHTML=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${M.ele?TAB_PLUG:TAB_FUEL}</svg>${M.ele?'Recarga':'Combustível'}`}
function vAbast(){const M=modoV(),U=UN(M);const AB=abDoModo(M);const a=A||(A={id:'',data:hoje(),odo:'',tipo:M.ele?'eletrico':((AB[0]&&AB[0].tipo)||'gasolina'),valor:'',preco:'',litros:'',cheio:true,trip:'',local:''});
 const cs=ciclos(AB);const fu=fuelAt('');INFO.fonte=fu.fonte==='abast'?'As rotas usam a média dos últimos 3 tanques cheios usados em rotas e o preço do último abastecimento. Tanque sem rotas, ou com menos da metade do km em rotas, fica só como gasto.':fu.fonte==='est'?'Sem tanques cheios, o consumo é estimado pela média: km rodados entre o primeiro e o último abastecimento ÷ litros colocados. Fica mais preciso a cada abastecimento.':'Para o app calcular o seu consumo: encha o tanque e anote o km rodados, ou, se você abastece um pouco por dia, marque “Parcial” e informe sempre o km do painel. Com 3 abastecimentos já sai uma estimativa. Até lá vale o valor de Ajustes.';const m=hoje().slice(0,7);const gastoMes=AB.filter(x=>x.data.slice(0,7)===m).reduce((s,x)=>s+(dec(x.valor)||0),0);const parcMap=new Map();cs.forEach(c=>c.parc.forEach(y=>parcMap.set(y.id,c)));
 const porTipo=TIPOS.map(([t,l])=>{const c=cs.filter(x=>x.tipo===t&&usoTanque(x)==='sim').slice(-3);if(!c.length)return'';const km=c.reduce((s,x)=>s+x.km,0),lt=c.reduce((s,x)=>s+x.litros,0);return`<div class="card" style="margin:0;padding:10px"><div class="small">${l}</div><div class="num" style="font-size:18px">${fmt1(km/lt)} km/l</div></div>`}).filter(Boolean).join('');
 const lit=calcLitros(a);const lista=[...AB].sort((x,y)=>(y.data+(numKm(y.odo)||0)).localeCompare(x.data+(numKm(x.odo)||0)));const cmap=new Map(cs.map(c=>[c.id,c]));
 return header(U.aba)+notice()+`<div class="card col"><b>${M.ele?(a.id?'Editar recarga':'Nova recarga'):(a.id?'Editar abastecimento':'Novo abastecimento')}</b>
 <div class="grid2"><label class="f">Data<input type="date" value="${esc(a.data)}" data-af="data"></label><label class="f"><span class="row" style="gap:6px">Km no painel ${info('km','km')}</span><input inputmode="numeric" value="${esc(a.odo)}" placeholder="87.579" data-af="odo"></label></div>${tip('km')}
 ${M.ele?`<div class="col" style="gap:6px"><div class="small">Onde carregou</div><div class="seg"><button class="chip ${a.local==='casa'?'on':''}" data-act="aLocal" data-v="casa">Casa</button><button class="chip ${a.local==='posto'?'on':''}" data-act="aLocal" data-v="posto">Eletroposto</button></div>${a.local==='casa'&&a._tarifa?'<div class="small" style="color:var(--g2)">Preço do kWh preenchido com a tarifa de casa salva em Ajustes.</div>':''}</div>`:`<div class="col" style="gap:6px"><div class="small">Tipo de combustível</div><div class="seg">${TIPOS.map(([t,l])=>`<button class="chip ${a.tipo===t?'on':''}" data-act="aTipo" data-v="${t}" style="padding:0 4px;font-size:13px">${l}</button>`).join('')}</div></div>`}
 <div class="grid2"><label class="f">Valor total (R$)<input inputmode="decimal" value="${esc(a.valor)}" placeholder="303,79" data-af="valor"></label><label class="f">${U.preco} (R$)<input inputmode="decimal" value="${esc(a.preco)}" placeholder="${M.ele?'0,90':'6,07'}" data-af="preco"></label></div>
 <div class="grid2"><label class="f">${M.ele?'kWh carregados':'Litros'}<input inputmode="decimal" value="${esc(a.litros)}" placeholder="${isFinite(lit)?fmt2(lit)+' (calculado)':(M.ele?'32,5':'50,80')}" data-af="litros"></label><label class="f"><span class="row" style="gap:6px">${M.ele?'Km rodados com a carga':'Km rodados com o tanque'} ${info('trip','km rodados')}</span><input inputmode="decimal" value="${esc(a.trip)}" placeholder="opcional" data-af="trip" id="aTrip" style="${a._tripAuto?'border-color:var(--g);background:var(--gbg)':''}"></label></div>${tip('trip')}<div class="small" id="aTripInfo" style="color:var(--g2)">${a._tripAuto?esc(a._tripTxt||''):''}</div>
 <div class="small" id="aLit">${litTxt(a)}</div>
 <div class="col" style="gap:6px"><div class="row small" style="gap:6px">${M.ele?'Carregou até 100%?':'Encheu o tanque?'} ${info('parcial','abastecimento parcial')}</div><div class="seg"><button class="chip ${a.cheio?'on':''}" data-act="aCheio" data-v="1">${M.ele?'Sim, carga completa':'Sim, tanque cheio'}</button><button class="chip ${!a.cheio?'on':''}" data-act="aCheio" data-v="0">Não, parcial</button></div></div>
 <div id="aErr" class="err"></div><button class="btn" data-act="aSalvar">${a.id?'Salvar alteração':(M.ele?'Salvar recarga':'Salvar abastecimento')}</button>${a.id?`<div class="row" style="justify-content:center;gap:16px"><button class="link" data-act="aNovo">Cancelar edição</button><button class="link" style="color:var(--r)" data-act="aDel">Excluir</button></div>`:''}</div>
 ${tanqueCard(cs[cs.length-1],M,U)}
 <div class="grid3" style="margin-top:12px"><div class="card" style="margin:0;padding:10px"><div class="row small" style="gap:4px">Consumo nas rotas${fu.fonte==='est'?' (estimado)':''} ${info('fonte','consumo médio')}</div><div class="num" style="font-size:18px">${fu.fonte!=='cfg'?fmt1(fu.consumo)+' '+U.cons:'—'}</div></div><div class="card" style="margin:0;padding:10px"><div class="small">Custo por km</div><div class="num" style="font-size:18px">${brl(fu.preco/fu.consumo)}</div></div><div class="card" style="margin:0;padding:10px"><div class="small">Gasto no mês</div><div class="num" style="font-size:18px">${brl(gastoMes)}</div></div></div>
 ${!M.ele&&porTipo&&cs.some(c=>c.tipo!=='gasolina')?`<div class="grid2" style="margin-top:8px">${porTipo}</div>`:''}
 
 <h2>Histórico</h2><div class="card list" style="padding:2px 14px">${lista.length?lista.slice(0,abExp?lista.length:3).map(x=>{const c=cmap.get(x.id);const tl=M.ele?(x.local==='casa'?'Casa':x.local==='posto'?'Eletroposto':'Recarga'):(TIPOS.find(t=>t[0]===x.tipo)||[0,'Gasolina'])[1];
  return`<div class="it"><div style="flex:1"><div style="font-weight:600;font-size:14px">${esc(dataBR(x.data))} · ${esc(tl)} · ${brl(dec(x.valor))}</div><div class="small">${fmt2(dec(x.litros))} ${U.u} · ${brl(dec(x.preco))}/${U.u}${x.trip?' · '+esc(x.trip)+' km rodados':''}${x.cheio?'':' · parcial'}${x.odo?' · painel '+esc(x.odo):''}</div></div>
  <div style="text-align:right;font-size:13px;font-weight:600;color:var(--g2)">${c?kml1(c.kml)+' '+U.cons+(USO_TXT[usoTanque(c)]?`<div class="small" style="font-weight:400">${USO_TXT[usoTanque(c)].toLowerCase()}</div>`:''):parcMap.has(x.id)?`<span class="small" style="font-weight:400">somado em ${esc(dataBR(parcMap.get(x.id).data).slice(0,5))}</span>`:'—'}</div><button class="link" data-act="aEdit" data-id="${esc(x.id)}">Editar</button></div>`}).join(''):'<p class="mute">Nenhum'+(M.ele?'a recarga registrada.':' abastecimento registrado.')+'</p>'}${lista.length>3?`<button class="btn2" data-act="abExp" style="width:100%;margin:10px 0">${abExp?'Mostrar menos':'Ver todos ('+lista.length+')'}</button>`:''}</div>`}
function tripInfo(){const ti=$('#aTripInfo');if(!A||!ti||A._tripAuto)return;ti.textContent='';if(!(dec(A.trip)>0)||!A.odo||!A.data)return;const x={...A,id:A.id||'_novo'};const f=ordAb([...abDoModo(modoV()).filter(y=>y.id!==A.id),x]);const i=f.indexOf(x);let p=i-1;while(p>=0&&!f[p].cheio)p--;
 const s=somaTrips(f.slice(p+1,i+1),p>=0?f[p]:null);if(s.nz)ti.textContent='O trip não foi zerado no parcial. O app conta '+fmt1(s.km)+' km no total, sem somar o parcial de novo.'}
function tripAuto(){if(!A)return;if(A.trip&&!A._tripAuto)return;const o=numKm(A.odo);const el=$('#aTrip'),ti=$('#aTripInfo');
 const limpa=()=>{if(A._tripAuto){A.trip='';A._tripAuto=false;if(el){el.value='';el.style.borderColor='';el.style.background=''}if(ti)ti.textContent=''}};
 if(!(o>0)||!A.data){limpa();return}
 const ant=abast.filter(x=>x.id!==A.id&&x.data&&x.data<=A.data&&numKm(x.odo)>0&&numKm(x.odo)<o).sort((x,y)=>(y.data+String(numKm(y.odo)).padStart(9,'0')).localeCompare(x.data+String(numKm(x.odo)).padStart(9,'0')))[0];
 if(!ant){limpa();return}const d=o-numKm(ant.odo);if(!(d>0&&d<=1500)){limpa();return}
 A.trip=String(Math.round(d));A._tripAuto=true;A._tripTxt='Km rodados calculado: '+o.toLocaleString('pt-BR')+' − '+numKm(ant.odo).toLocaleString('pt-BR')+' (abastecimento de '+dataBR(ant.data).slice(0,5)+'). Se o trip do carro mostrar outro número, é só trocar.';
 if(el){el.value=A.trip;el.style.borderColor='var(--g)';el.style.background='var(--gbg)'}if(ti)ti.textContent=A._tripTxt;const x=$('#aLit');if(x)x.textContent=litTxt(A)}
function calcLitros(a){const l=dec(a.litros);if(isFinite(l))return l;const v=dec(a.valor),p=dec(a.preco);return v>0&&p>0?v/p:NaN}
function litTxt(a){const l=dec(a.litros),v=dec(a.valor),p=dec(a.preco);if(isFinite(l)&&p>0&&!isFinite(v))return'Valor total calculado: '+brl(l*p);if(!isFinite(l)&&v>0&&p>0)return(modoV().ele?'kWh calculados: ':'Litros calculados: ')+fmt2(v/p)+' '+UN().u;return''}
function incompleto(e){const f=[];if(e.forma!=='bloco'&&!isFinite(dec(e.valorSemana)))f.push('valor de seg a sáb');if(!e.ciclo)f.push('ciclo de pagamento');if(e.nf==null)f.push('nota fiscal');if(e.regiaoTipo==='fixa'&&!e.regiaoFixa)f.push('região fixa');if(e.nf&&!cnpjOk(e.cnpj))f.push('CNPJ');return f}
let rendUlt='';
function render(){{const p=document.getElementById('infoPop');if(p)p.remove()}{const k=view+'|'+location.hash;document.body.classList.toggle('fixo',k===rendUlt);rendUlt=k}setTimeout(capiBtn,0);setTimeout(()=>{if(typeof hdScroll==='function')hdScroll()},0);
 tabsUp();document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===(['rota','abastecimento'].includes(view)?view:'inicio')));
 const v=!authReady?vSplash:libView?vAguarda:lockView?vLock:authView?vLogin:{analises:vAnal,pagamentos:vPag,abastecimento:vAbast,inicio:vInicio,rota:vRota,rotas:vRotas,lixeira:vLix,empresas:vEmpresas,empresa:vEmpresa,ajustes:vAjustes,conta:vConta,privacidade:vPriv,admin:vAdmin}[view]||vInicio;
 {const t=document.getElementById('tabs');if(t)t.style.display=(!authReady||authView||lockView||libView)?'none':''}
 $('#app').innerHTML=v();}
function paintSave(){const el=$('#savestate');if(el)el.innerHTML=saveErr?`<span class="err">${esc(saveErr)}</span>`:(savedAt?`<span class="saved">✓ Salvo automaticamente às ${esc(savedAt)}</span>`:'')}
function header(t,back,res){const r=`<div class="row">${back?`<a href="#${back}" class="btn2" aria-label="Voltar" style="width:44px;display:flex;align-items:center;justify-content:center;text-decoration:none;color:var(--ink)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></a>`:''}<h1 style="flex:1">${t}</h1></div>`;return back?`<div class="hdfix">${r}${res?`<button type="button" class="fres" data-act="fresTop" hidden><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16l-6 8v5l-4 2v-7z"/></svg><span style="flex:1;text-align:left">${esc(res)}</span><b>Trocar</b></button>`:''}</div>`:`<div class="row" style="margin-bottom:4px">${r.slice(17)}`}
function notice(){if(offline&&dbErr==='permission-denied')return`<div class="banner a" style="margin-top:10px">Sua conta ainda não tem acesso aos dados. Toque em ☰ → Conta → Sair da conta e entre de novo. Se continuar, confirme o e-mail pelo link enviado.</div>`;if(offline)return`<div class="banner a" style="margin-top:10px">Sem conexão com o banco de dados. O que você digitar fica guardado neste aparelho.</div>`;return''}
// ---------- INÍCIO
function agendHtml(aberta){const ag=rotas.filter(r=>r.status==='agendada').sort((a,b)=>(a.data+(a.bloco?.inicio||'')).localeCompare(b.data+(b.bloco?.inicio||'')));if(!ag.length)return'';const h=hoje();
 return`<h2>Agendados</h2><div class="card list" style="padding:2px 14px">${ag.map(r=>{const d=durMin(r.bloco?.inicio,r.bloco?.fim);const vh=dec(r.bloco?.valor)/(d/60);
 return`<div class="it"><button data-act="agStart" data-id="${esc(r.id)}" ${aberta?'disabled':''} style="flex:1;text-align:left;border:0;background:none;padding:0;font:inherit;color:var(--ink);min-height:44px"><div style="font-weight:600;font-size:14px">${r.data===h?'Hoje':esc(dataBR(r.data).slice(0,5))}${r.bloco?' · '+esc(r.bloco.inicio+'–'+r.bloco.fim):''} · ${esc(r.empresaNome)}</div><div class="small">${r.bloco?esc(r.bloco.estacao)+' · '+brl(dec(r.bloco.valor))+(isFinite(vh)&&vh>0?' · '+brl(vh)+'/h':''):horasDe(r)>0?'bloco '+fmt1(horasDe(r))+'h · '+brl(horasDe(r)*dec(r.valorUnit)):''}</div><div class="small" style="color:var(--g)">${aberta?'Termine a rota em andamento antes':'Toque para começar a registrar'}</div></button>
 <button class="link" style="color:var(--mute)" data-act="agDel" data-id="${esc(r.id)}" aria-label="Excluir agendamento">Excluir</button></div>`}).join('')}</div>`}
function periodo(p,d0){const d=d0||hoje();if(p==='dia')return[d,d];if(p==='semana'){const x=new Date(d+'T12:00:00');const dw=(x.getDay()+6)%7;const ini=new Date(x);ini.setDate(x.getDate()-dw);const fim=new Date(ini);fim.setDate(ini.getDate()+6);return[iso(ini),iso(fim)]}
 if(p==='3m'||p==='6m'){const x=new Date(d+'T12:00:00');x.setMonth(x.getMonth()-(p==='3m'?2:5),1);return[iso(x),d]}
 if(p==='quinzena'){const ym=d.slice(0,7);const x=new Date(d+'T12:00:00');const last=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();return x.getDate()<=15?[ym+'-01',ym+'-15']:[ym+'-16',ym+'-'+last]}{const x=new Date(d+'T12:00:00');const last=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();return[d.slice(0,7)+'-01',d.slice(0,7)+'-'+String(last).padStart(2,'0')]}}
let maisOpen='';
function maisHtml(key,mais,sel,act,kAttr){const cur0=mais.find(m=>m[0]===sel);const op=maisOpen===key;
 return`<span style="position:relative;display:inline-block"><button class="chip ${cur0?'on':'add'}" data-act="maisTog" data-v="${key}" aria-expanded="${op}">${cur0?esc(cur0[1]):'Mais'} ▾</button>${op?`<div data-act="maisTog" data-v="" aria-hidden="true" style="position:fixed;inset:0;z-index:14;background:rgba(0,0,0,.25)"></div><div class="card list" style="padding:2px 14px;position:absolute;right:0;top:40px;width:200px;z-index:15;margin:0;box-shadow:0 8px 24px rgba(0,0,0,.25);animation:none">${mais.map(([v,l])=>`<button class="it" data-act="${act}" ${kAttr} data-v="${v}" style="width:100%;border:0;border-bottom:1px solid var(--line);background:none;font:inherit;font-weight:600;font-size:15px;color:var(--ink);min-height:44px;text-align:left;cursor:pointer">${esc(l)}<span style="flex:1"></span><span style="color:${sel===v?'var(--g)':'var(--mute)'}">${sel===v?'✓':'›'}</span></button>`).join('')}</div>`:''}</span>`}
const PS={an:{p:'mes',n:0,ini:'',fim:'',mais:false},pg:{p:'mes',n:0,ini:'',fim:'',mais:false}};
function refDate(p,n){if(!n)return hoje();if(p==='semana')return addDias(hoje(),7*n);
 if(p==='quinzena'){let d=hoje();for(let i=0;i<Math.abs(n);i++){const[a,b]=periodo('quinzena',d);d=n<0?addDias(a,-1):addDias(b,1)}return d}
 if(p==='mes'){const x=new Date(hoje()+'T12:00:00');x.setDate(1);x.setMonth(x.getMonth()+n);return iso(x)}return hoje()}
function perRange(k){const o=PS[k];if(o.p==='tudo')return['0000-00-00','9999-12-31'];if(o.p==='custom')return[o.ini||'0000-00-00',o.fim||'9999-12-31'];return periodo(o.p,refDate(o.p,o.n))}
function perLabel(k){const o=PS[k];const[a,b]=perRange(k);if(o.p==='tudo')return'Todas as datas';const h=hoje();
 if(o.p==='custom')return(o.ini?dataBR(o.ini):'início')+' a '+(o.fim?dataBR(o.fim):'hoje');if(o.p==='mes'){const t=new Date(a+'T12:00:00').toLocaleDateString('pt-BR',{month:'long',year:'numeric'});return t.charAt(0).toUpperCase()+t.slice(1)}return dataBR(a)+' a '+dataBR(b>h?h:b)}
const PER_NOME={semana:'Semana',quinzena:'Quinzena',mes:'Mês','3m':'3 meses','6m':'6 meses',tudo:'Tudo',custom:'Datas'};
function perRes(k){const o=PS[k];return(PER_NOME[o.p]||'')+(['semana','quinzena','mes','custom'].includes(o.p)?' · '+perLabel(k):'')}
function perHtml(k){const o=PS[k];const pers=[['semana','Semana'],['quinzena','Quinzena'],['mes','Mês']],mais=[['3m','3 meses'],['6m','6 meses'],['tudo','Tudo'],['custom','Escolher datas']];const nav=['semana','quinzena','mes'].includes(o.p);
 return`<div class="filt"><div class="chips sm" style="margin-top:8px">${pers.map(([v,l])=>`<button class="chip ${o.p===v?'on':''}" data-act="perSet" data-k="${k}" data-v="${v}">${l}</button>`).join('')}${maisHtml(k,mais,o.p,'perSet','data-k="'+k+'"')}</div>
 ${o.p==='custom'?`<div class="grid2" style="margin-top:8px"><label class="f">De<input type="date" value="${esc(o.ini)}" data-pf="${k}.ini"></label><label class="f">Até<input type="date" value="${esc(o.fim)}" data-pf="${k}.fim"></label></div>`:''}
 ${nav?`<div class="row" style="margin-top:6px;gap:6px"><button class="btn2" data-act="perNav" data-k="${k}" data-v="-1" aria-label="Período anterior" style="width:44px">‹</button><b style="flex:1;text-align:center;font-size:14px">${esc(perLabel(k))}</b><button class="btn2" data-act="perNav" data-k="${k}" data-v="1" aria-label="Próximo período" style="width:44px" ${o.n>=0?'disabled':''}>›</button></div>`:''}</div>`}
const iso=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
const PER={dia:['dia','do dia'],semana:['semana','da semana'],mes:['mês','do mês']};
function refOff(p,off){if(!off)return hoje();if(p==='dia')return addDias(hoje(),-off);return refDate(p,-off)}
function maxOff(p){const fe=rotas.filter(r=>r.status==='fechada'&&r.data);if(!fe.length)return 0;const d0=fe.reduce((m,r)=>r.data<m?r.data:m,'9999');const lim=p==='semana'?4:1;let k=0;while(k<lim&&periodo(p,refOff(p,k))[0]>d0)k++;return k}
function totais(p,off){const[a,b]=periodo(p,refOff(p,off||0));const cs=rotas.filter(r=>r.status==='fechada'&&r.data>=a&&r.data<=b).map(calc);const sum=k=>cs.reduce((s,c)=>s+(isFinite(c[k])?c[k]:0),0);const rec=sum('receita'),luc=sum('lucro');return{n:cs.length,rec,luc,comb:sum('comb'),mg:rec>0?luc/rec:NaN}}
function metaVals(){let M=dec(cfg.metaMes),S=dec(cfg.metaSem);if(cfg.metaMes===undefined&&cfg.metaSem===undefined){const m=dec(cfg.meta),pp=cfg.metaPer||'mes';if(m>0){if(pp==='mes')M=m;else if(pp==='semana')S=m;else S=m*7}}return{M:M>0?M:NaN,S:S>0?S:NaN}}
function metaPara(p){const{M,S}=metaVals();const sem=S>0?S:(M>0?M*7/30:NaN);if(p==='semana')return sem;if(p==='mes')return M>0?M:(S>0?S*30/7:NaN);return sem/7}
const perTxt=(p,d)=>{const[a,b]=periodo(p,d);return a.slice(8,10)+'/'+a.slice(5,7)+' a '+b.slice(8,10)+'/'+b.slice(5,7)};
function loadingHtml(){return(!loaded.e||!loaded.r)&&!offline?`<p class="mute" style="margin-top:12px">Carregando seus dados…</p>`:''}
function vInicio(){
 const aberta=rotas.find(r=>r.status==='aberta');const prox=aberta?ET(aberta).find(([k])=>!aberta.etapas?.[k]?.ok):null;
 const p0='mes';const pMain=swap?(p0==='semana'?'mes':'semana'):p0;const pSmall=pMain==='semana'?'mes':'semana';
 const mOff=maxOff(pMain);if(cardOff>mOff)cardOff=mOff;const T=totais(pMain,cardOff),t2=totais(pSmall);
 const refC=refOff(pMain,cardOff),xC=new Date(refC+'T12:00:00');const lbl=!cardOff?'Lucro '+PER[pMain][1]:pMain==='mes'?'Lucro de '+xC.toLocaleDateString('pt-BR',{month:'long'})+(refC.slice(0,4)!==hoje().slice(0,4)?' de '+refC.slice(0,4):''):pMain==='semana'?'Lucro da semana de '+periodo('semana',refC)[0].slice(8,10)+'/'+periodo('semana',refC)[0].slice(5,7):'Lucro de '+refC.slice(8,10)+'/'+refC.slice(5,7);
 const nDots=Math.min(6,mOff+1),dPos=Math.min(cardOff,nDots-1);const nomeP={mes:['meses','este mês'],semana:['semanas','esta semana'],dia:['dias','hoje']}[pMain];const meta=metaPara(pMain),meta2=metaPara(pSmall);
 const pg=pagResumo();const fe=rotas.filter(r=>r.status==='fechada');const ult=fe.slice(0,5);
 const dia=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 const pct=meta>0?Math.max(0,Math.min(1,T.luc/meta)):0;
 return`<div style="position:relative"><div class="row"><div style="flex:1"><div class="mute" style="text-transform:capitalize">${esc(dia)}</div><h1>Controle de rotas</h1></div>
 ${(admPendLoad(),'')}<button class="btn2" data-act="menu" aria-label="Abrir menu${admPend()?', '+admPend()+' pendências no modo administrador':''}" aria-expanded="${menuOpen}" style="width:44px;display:flex;align-items:center;justify-content:center;position:relative"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>${admPend()?`<span aria-hidden="true" style="position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;background:#E24B4A;color:#fff;font:600 12px/16px system-ui;text-align:center;border:2px solid var(--bg)">${admPend()>9?'9+':admPend()}</span>`:''}</button></div>
 ${menuOpen?`<div data-act="menu" aria-hidden="true" style="position:fixed;inset:0;z-index:14;background:rgba(0,0,0,.25)"></div><div class="card list" style="padding:2px 14px;position:absolute;right:0;top:48px;width:min(260px,100%);z-index:15;margin:0;box-shadow:0 8px 24px rgba(0,0,0,.25);animation:none">${[['empresas','Empresas'],['analises','Análises'],['pagamentos','Pagamentos'],['ajustes','Ajustes'],['conta','Conta'],...(window._admin?[['admin','Modo administrador']]:[])].map(([h,l])=>`<a href="#${h}" class="it" style="text-decoration:none;color:var(--ink);font-weight:600;min-height:44px">${l}<span style="flex:1"></span>${h==='admin'&&admPend()?`<span style="min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:#E24B4A;color:#fff;font:600 12px/20px system-ui;text-align:center;margin-right:6px">${admPend()}</span>`:''}<span style="color:var(--mute)">›</span></a>`).join('')}</div>`:''}</div>
 ${notice()}${loadingHtml()}
 ${aberta?`<a href="#rota" class="banner g" style="margin-top:12px"><span style="width:8px;height:8px;border-radius:4px;background:var(--g)"></span><span style="flex:1">Rota ${esc(aberta.empresaNome)} em andamento${prox?' · próxima: '+esc(prox[1]):''}</span><b>Continuar</b></a>`:''}
 <div class="card" id="lucCard" style="touch-action:pan-y;user-select:none;-webkit-user-select:none"><div class="row"><span class="mute">${esc(lbl)}</span>${info('lucro','lucro')}<span style="flex:1"></span>${meta>0?`<span class="small">meta ${brl(meta)}</span>`:''}</div><div class="small" style="color:var(--g2)">${perTxt(pMain,refC)}</div>${tip('lucro')}
 <div class="row" style="align-items:baseline;gap:10px;margin-top:6px;flex-wrap:wrap"><span class="num big" style="color:var(--g2)">${brl(T.luc)}</span>${isFinite(T.mg)?`<span class="tag g" style="font-size:13px">${Math.round(T.mg*100)}% de margem</span>`:''}</div>
 <div class="row mute" style="flex-wrap:wrap;gap:4px 16px;margin-top:2px"><span>Ganho total <b style="color:var(--ink)">${brl(T.rec)}</b></span><span>Combustível <b style="color:var(--ink)">${brl(T.comb)}</b></span><span>${T.n} rota${T.n===1?'':'s'}</span></div>
 ${meta>0?`<div class="bar" style="height:14px;border-radius:7px;margin-top:12px"><div style="width:${(pct*100).toFixed(1)}%;background:var(--g)"></div></div><div class="small" style="margin-top:6px">${cardOff?(T.luc>=meta?'Meta batida':'Ficou faltando '+brl(meta-T.luc)):(T.luc>=meta?'Meta batida!':'Faltam '+brl(meta-T.luc)+' para a meta '+(pMain==='mes'?'do mês':'da semana'))}</div>${!cardOff&&pMain==='mes'&&T.luc<meta?(()=>{const fim=periodo('mes')[1];const dias=Math.round((new Date(fim+'T12:00:00')-new Date(hoje()+'T12:00:00'))/864e5)+1;const sem=Math.max(1,dias/7);return`<div class="small" style="margin-top:2px;color:var(--g2)">≈ ${brl((meta-T.luc)/sem)} por semana até ${esc(dataBR(fim).slice(0,5))}</div>`})():''}`:`<div class="small" style="margin-top:8px"><a href="#ajustes" style="color:var(--g)">Defina sua meta de lucro</a> para acompanhar aqui.</div>`}${mOff>0&&cardOff<mOff?`<div class="row" style="margin-top:10px;gap:8px"><span class="small" style="flex:1">‹ arraste para ver ${({mes:'o mês anterior',semana:'semanas anteriores',dia:'o dia anterior'})[pMain]}</span><span class="row" aria-hidden="true" style="gap:4px">${Array.from({length:nDots},(_,k)=>nDots-1-k).map(k=>`<span style="height:6px;border-radius:3px;width:${k===dPos?14:6}px;background:${k===dPos?'var(--g)':'var(--line2)'}"></span>`).join('')}</span></div>`:''}${cardOff?`<div style="text-align:center;margin-top:8px"><button class="link" data-act="cardHoje">Voltar para ${nomeP[1]}</button></div>`:''}</div>
 <div class="grid2" style="margin-top:10px;align-items:stretch"><button class="card" data-act="swap" style="margin:0;text-align:left;font:inherit;color:var(--ink)"><div class="small">Lucro ${PER[pSmall][1]}</div><div class="small" style="color:var(--g2)">${perTxt(pSmall)}</div><div class="num" style="font-size:20px">${brl(t2.luc)}</div>${meta2>0?`<div class="bar" style="height:6px;margin-top:8px"><div style="width:${(Math.max(0,Math.min(1,t2.luc/meta2))*100).toFixed(1)}%;background:var(--g)"></div></div><div class="small" style="margin-top:6px">${t2.luc>=meta2?'Meta batida!':'Faltam '+brl(meta2-t2.luc)}</div>`:''}<div class="small" style="margin-top:4px">Toque para destacar</div></button>
 <a href="#pagamentos" class="card" style="margin:0;text-decoration:none;color:var(--ink)"><div class="small">A receber</div><div class="num" style="font-size:20px">${brl(pg.aReceber)}</div><div class="small" style="margin-top:6px">${pg.prox?'Próximo: '+esc(pg.prox):'Ver pagamentos'}</div></a></div>${(()=>{if(cardOff)return'';const dom=isDomingo(hoje())&&rotas.some(r=>r.status==='fechada'&&r.data===hoje());const px=dom&&dicaSem!=='esta';
 const G=metaGuia(null,px?addDias(hoje(),1):null);if(!G||(G.batida&&!dom))return'';
 const t=px?(G.batida?'Próxima semana: meta já coberta':'Próxima semana: ≈ '+G.rest+' rota'+(G.rest>1?'s':'')+' de '+brl(G.lr)+' de lucro'):G.batida?'Meta da semana batida':G.muito?'Semana: falta muito. Para a próxima, ≈ '+brl(G.proxRota)+' por rota':'Semana: ≈ '+G.rest+' rota'+(G.rest>1?'s':'')+' de '+brl(G.lr)+' de lucro';
 return`<button class="card row" data-act="ofAbrir" data-v="${px?'prox':''}" style="width:100%;font:inherit;margin-top:10px;padding:10px 14px;background:var(--gbg);color:var(--g2);border-color:transparent;gap:8px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg><span style="flex:1;text-align:left;font-size:14px">${t}</span><span aria-hidden="true">›</span></button>${dom?`<div style="text-align:right"><button class="link small" data-act="dicaSem" style="min-height:32px">${px?'ver esta semana':'ver próxima semana'}</button></div>`:''}`})()}
 ${pg.nfVal>0?`<div class="banner a" style="margin-top:10px"><span style="flex:1">Notas a enviar: ${pg.nfN} · <b>${brl(pg.nfVal)}</b></span></div>`:''}
 <button class="card row" data-act="histTog" aria-expanded="${histOpen}" style="width:100%;font:inherit;color:var(--ink);margin-top:14px"><b style="flex:1;text-align:left;font-family:'Space Grotesk',sans-serif">Histórico de rotas</b><span class="small">${fe.length} rota${fe.length===1?'':'s'}</span><span style="color:var(--mute)">${histOpen?'▴':'▾'}</span></button>
 ${histOpen?`<div class="card list" style="padding:2px 14px;margin-top:6px">${ult.length?ult.map(itemRota).join(''):`<p class="mute">${(!loaded.r&&!offline)?'Carregando…':'Nenhuma rota concluída ainda.'}</p>`}${fe.length>5?`<a href="#rotas" class="btn2" style="display:flex;align-items:center;justify-content:center;text-decoration:none;color:var(--ink);margin:10px 0">Ver mais (${fe.length-5})</a>`:''}</div>`:''}`}
// ---------- PAGAMENTOS
function cicloDe(emp,d){const c=emp?.ciclo||'semanal';const x=new Date(d+'T12:00:00');
 if(c==='diario')return{key:d,ini:d,fim:d,label:dataBR(d)};
 if(c==='semanal'){const fd=fechaDe(emp);const y=new Date(x);while(y.getDay()!==fd)y.setDate(y.getDate()+1);const fim=iso(y);const z=new Date(y);z.setDate(y.getDate()-6);const ini=iso(z);return{key:ini,ini,fim,label:dataBR(ini).slice(0,5)+' a '+dataBR(fim).slice(0,5)}}
 if(c==='quinzenal'){const ym=d.slice(0,7);const last=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();if(x.getDate()<=15)return{key:ym+'-a',ini:ym+'-01',fim:ym+'-15',label:'1ª quinzena (1 a 15/'+ym.slice(5)+')'};return{key:ym+'-b',ini:ym+'-16',fim:ym+'-'+last,label:'2ª quinzena (16 a '+last+'/'+ym.slice(5)+')'}}
 const ym=d.slice(0,7);const last=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();return{key:ym,ini:ym+'-01',fim:ym+'-'+last,label:'mês '+ym.slice(5)+'/'+ym.slice(0,4)}}
const addDias=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+(n||0));return iso(x)};
const DIAS=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];const DIASL=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
function fechaDe(emp){return emp&&emp.diaSemana?(+emp.diaSemana+6)%7:0}
const util=d=>{const x=new Date(d+'T12:00:00');while(x.getDay()===0||x.getDay()===6)x.setDate(x.getDate()+1);return iso(x)};
const diaMes=(y,m,dd)=>{const last=new Date(y,m+1,0).getDate();return iso(new Date(y,m,Math.min(Math.max(1,dd),last)))};
function pagtoDe(emp,c){const ci=emp?.ciclo;const f=new Date(c.fim+'T12:00:00');let d;const n=parseInt(emp?.diasPagar,10);
 if(ci==='diario')d=addDias(c.fim,1);
 else if(ci==='semanal'&&emp?.diaSemana)d=addDias(c.fim,1);
 else if(ci==='quinzenal'&&(emp?.q1Dia||emp?.q2Dia)){const first=f.getDate()<=15;const dd=parseInt(first?emp.q1Dia:emp.q2Dia,10);if(isFinite(dd)){const y=f.getFullYear(),m=f.getMonth();d=first?(dd>15?diaMes(y,m,dd):diaMes(y,m+1,dd)):diaMes(y,m+1,dd)}else d=addDias(c.fim,isFinite(n)?n:0)}
 else if(ci==='mensal'&&emp?.mesDia){const dd=parseInt(emp.mesDia,10);d=isFinite(dd)?diaMes(f.getFullYear(),f.getMonth()+1,dd):addDias(c.fim,isFinite(n)?n:0)}
 else d=addDias(c.fim,isFinite(n)?n:0);
 return util(d)}
function exPag(){const fake={...E};const ci=E.ciclo;const fmt=(d)=>DIASL[new Date(d+'T12:00:00').getDay()]+' '+dataBR(d).slice(0,5);const h=hoje();
 const ex=(d)=>{const c=cicloDe(fake,d);return'rota de '+fmt(d)+' → recebe '+fmt(pagtoDe(fake,c))};
 if(ci==='diario'){const x=new Date();while(x.getDay()!==5)x.setDate(x.getDate()+1);const sx=iso(x);x.setDate(x.getDate()+1);return'Recebe no dia útil seguinte. Exemplo: '+ex(sx)+'; '+ex(iso(x))+'.'}
 if(ci==='semanal'){if(!E.diaSemana)return'Escolha o dia em que o dinheiro cai.';const ds=+E.diaSemana;const x=new Date();while(x.getDay()!==ds)x.setDate(x.getDate()+1);const a=iso(x);x.setDate(x.getDate()-1);const b=iso(x);return'A semana vai de '+DIASL[ds]+' a '+DIASL[(ds+6)%7]+'. Exemplo: '+ex(b)+'; '+ex(a)+'.'}
 if(ci==='quinzenal'){const ym=h.slice(0,7);return'Exemplo: '+ex(ym+'-10')+'; '+ex(ym+'-20')+'.'}
 if(ci==='mensal'){return'Exemplo: '+ex(h.slice(0,7)+'-10')+'.'}return''}
function qtd(r){const c=calc(r);if(r.forma==='pacote')return{p:isFinite(c.entregues)?c.entregues:0,h:0,b:0};if(r.forma==='bloco'){const m=durMin(r.bloco?.inicio,r.bloco?.fim);return{p:0,h:isFinite(m)?m/60:(r.bloco?.durMin||0)/60,b:1}}
 {const hb=horasDe(r);if(hb>0)return{p:0,h:hb,b:1}}let h=NaN;if(!isFinite(h))h=c.tRota/60;return{p:0,h:isFinite(h)?h:0,b:0}}
function qtdTxt(q){const hs=x=>{const m=Math.round(x*60);return Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'')};const t=[];if(q.p)t.push(q.p+' pacote'+(q.p>1?'s':''));if(q.b)t.push(q.b+' bloco'+(q.b>1?'s':'')+(q.h?' ('+hs(q.h)+')':''));else if(q.h)t.push(hs(q.h));return t.join(' · ')}
function pgAbrir(id){const c=ciclosPag().find(x=>x.id===id);if(!c)return;const h=hoje(),prev=c.pagto<=h?c.pagto:h;const chip=(lb,d)=>`<button class="chip" data-act="pgDiaSet" data-v="${d}">${lb}</button>`;
 $('#modal').innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="Quando o dinheiro caiu?"><div class="sheet col"><b style="font:600 18px 'Space Grotesk',sans-serif">Quando o dinheiro caiu?</b><div class="small">${esc(c.empresaNome||'')} · ${esc(c.label||'')} · ${brl(c.valor)}</div>
 <input type="date" id="pgDia" value="${prev}" max="${h}" aria-label="Dia em que o dinheiro caiu">
 <div class="chips sm">${c.pagto<=h?chip('Previsto '+dataBR(c.pagto).slice(0,5),c.pagto):''}${chip('Hoje',h)}${chip('Ontem',addDias(h,-1))}</div>
 ${c.auxKm?`<label class="f">Valor que caiu (R$)<input id="pgVal" inputmode="decimal" placeholder="${esc(brl(c.valor))}"></label>`:''}
 <div class="small" id="pgErr" style="color:var(--r)"></div>
 <button class="btn" data-act="pgOk" data-id="${esc(c.id)}">Confirmar pagamento</button><button class="link" data-act="pgFechar" style="align-self:center">Cancelar</button></div></div>`}
function ciclosPag(){const m=new Map();const h=hoje();rotas.filter(r=>r.status==='fechada').forEach(r=>{const emp=getEmp(r.empresaId);const c=cicloDe(emp,r.data);const pg=pagtoDe(emp,c);const id=(r.empresaId||'x')+'_'+pg;
 if(!m.has(id))m.set(id,{id,emp,empId:r.empresaId,empresaNome:emp?emp.nome:r.empresaNome,pagto:pg,ciclos:new Map(),fim:'',valor:0,comb:0,n:0,auxKm:false,dias:[]});const g=m.get(id);const k=calc(r);const v=isFinite(k.receita)?k.receita:0;
 g.valor+=v;g.comb+=isFinite(k.comb)?k.comb:0;g.n++;if(!r.pago)g.algumAberto=true;g.ciclos.set(c.key,c);if(c.fim>g.fim)g.fim=c.fim;const q=qtd(r);g.q=g.q||{p:0,h:0,b:0};g.q.p+=q.p;g.q.h+=q.h;g.q.b+=q.b;g.dias.push({data:r.data,v,regiao:r.etapas?.carregado?.regiao||'',id:r.id,q});if(r.auxilio?.ativo&&r.auxilio.tipo==='km')g.auxKm=true});
 return[...m.values()].map(g=>{const st=pags[g.id]||{};const cs=[...g.ciclos.values()];g.label=g.emp?.ciclo==='diario'?'dias '+[...new Set(g.dias.map(x=>x.data))].sort().map(x=>dataBR(x).slice(0,5)).join(', '):cs.map(c=>c.label).join(' + ');
  g.fechado=g.fim<h;g.nf=!!g.emp?.nf;g.nfDia=addDias(g.fim,parseInt(g.emp?.nfDias,10)||1);g.pago=!!st.pago||(!g.algumAberto&&st.pago!==false);if(g.pago&&/^\d{4}-\d\d-\d\d$/.test(st.pagoDia||''))g.pagto=st.pagoDia;g.nfEnviada=!!st.nfEnviada;g.recebido=st.recebido;g.status=g.pago?'pago':(g.nf&&!g.nfEnviada&&g.fechado)?'nf':'receber';g.nfBreve=g.nf&&!g.nfEnviada&&!g.pago&&!g.fechado;g.dias.sort((a,b)=>a.data<b.data?-1:1);return g}).sort((a,b)=>a.pagto<b.pagto?-1:1)}
function nfPend(cs){const h=hoje();return cs.filter(c=>c.nf&&!c.nfEnviada&&!c.pago&&(c.fechado||c.fim<=addDias(h,5)))}
function pagResumo(){const cs=ciclosPag();const h0=hoje();const breve=cs.filter(c=>c.nfBreve&&c.fim<=addDias(h0,3));const nf=cs.filter(c=>c.status==='nf');const ar=cs.filter(c=>c.status!=='pago');const prox=ar.filter(c=>c.status==='receber')[0];
 const np=nfPend(cs);return{breve,nfVal:np.reduce((s,c)=>s+c.valor,0),nfN:np.length,nfTxt:'',aReceber:ar.reduce((s,c)=>s+c.valor,0),prox:prox?dataBR(prox.pagto).slice(0,5)+' · '+prox.empresaNome:''}}
let pgOpen=new Set(),pgEmp='',pgRecExp=false,anOpen=new Set();
function vPag(){const all=ciclosPag();const cs=pgEmp?all.filter(c=>c.empId===pgEmp):all;const sum=f=>cs.filter(f).reduce((s,c)=>s+c.valor,0);const nf=cs.filter(c=>c.status==='nf'),ar=cs.filter(c=>c.status==='receber'||c.status==='nf');const[pa,pb]=perRange('pg');const pgAll=cs.filter(c=>c.status==='pago'&&c.pagto>=pa&&c.pagto<=pb).reverse();const pg=pgRecExp?pgAll:pgAll.slice(0,7);const h=hoje();
 const bruto=pgAll.reduce((s,c)=>{const r=dec(c.recebido);return s+(c.recebido!==''&&c.recebido!=null&&isFinite(r)?r:c.valor)},0),combP=pgAll.reduce((s,c)=>s+(c.comb||0),0),liq=bruto-combP;
 const emps=[...new Map(all.map(c=>[c.empId,c.empresaNome])).entries()];
 const dias=c=>pgOpen.has(c.id)?`<div style="width:100%;background:var(--soft);border-radius:10px;padding:6px 10px;margin-top:4px">${c.dias.map(x=>`<div class="row small" style="padding:4px 0"><span style="flex:1;color:var(--ink)">${esc(dataBR(x.data).slice(0,5))} · ${esc(new Date(x.data+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'short'}))}${x.q&&qtdTxt(x.q)?' · '+esc(qtdTxt(x.q)):''}${x.regiao?' · '+esc(x.regiao):''}</span><b style="color:var(--ink)">${brl(x.v)}</b></div>`).join('')}</div>`:'';
 const item=c=>`<div class="it" style="flex-wrap:wrap"><button data-act="pgOpen" data-id="${esc(c.id)}" aria-expanded="${pgOpen.has(c.id)}" style="flex:1;min-width:160px;text-align:left;border:0;background:none;padding:0;font:inherit;color:var(--ink)"><div style="font-weight:600;font-size:14px">${esc(c.empresaNome)} · ${c.pago?'recebido':'recebe'} ${esc(dataBR(c.pagto).slice(0,5))} <span style="color:var(--mute)">${pgOpen.has(c.id)?'▴':'▾'}</span></div><div class="small">${esc(c.label)} · ${c.n} rota${c.n>1?'s':''}${c.q&&qtdTxt(c.q)?' · <b style="color:var(--ink)">'+esc(qtdTxt(c.q))+'</b>':''}${!c.pago&&!c.fechado?' · ciclo em andamento':''}${c.pago&&c.recebido&&isFinite(dec(c.recebido))?' · caiu '+brl(dec(c.recebido))+(Math.abs(dec(c.recebido)-c.valor)>=0.01?' (diferença '+brl(dec(c.recebido)-c.valor)+')':''):''}</div></button>
 ${(()=>{const podePagar=c.fim<=addDias(hoje(),1);const tag=c.status==='nf'?`<span class="tag a">Falta nota</span>`:c.nfBreve?`<span class="tag" style="background:var(--abg);color:var(--a)">Nota após ${esc(dataBR(c.fim).slice(0,5))}</span>`:'';
 const btn=c.pago?(c.pagto.slice(0,7)===hoje().slice(0,7)?`<button class="link" data-act="pgDesfaz" data-id="${esc(c.id)}">Desfazer</button>`:''):!podePagar?'':`<button class="btn2" data-act="pgAbrir" data-id="${esc(c.id)}" style="min-height:34px;font-size:13px">${c.auxKm?'Conferir':'Pago'}</button>`;
 return`<div class="col" style="gap:4px;align-items:flex-end;text-align:right;min-width:96px;margin-left:auto"><div style="font-weight:600;font-size:14px;white-space:nowrap">${brl(c.valor)}</div>${tag}${btn}</div>`})()}
 ${pgConf===c.id?`<div class="row" style="width:100%"><input id="pgVal" inputmode="decimal" placeholder="Valor que caiu (R$)"><button class="btn2" data-act="pgPago" data-id="${esc(c.id)}">Salvar</button></div>`:''}${dias(c)}</div>`;
 return header('Pagamentos','inicio',(pgEmp?(emps.find(x=>x[0]===pgEmp)||['',''])[1]:'Todas')+' · Recebidos: '+perRes('pg'))+notice()+loadingHtml()+`${emps.length>1?`<div class="chips sm filt" style="margin-top:10px"><button class="chip ${!pgEmp?'on':''}" data-act="pgEmp" data-v="">Todas</button>${emps.map(([id,n])=>`<button class="chip ${pgEmp===id?'on':''}" data-act="pgEmp" data-v="${esc(id)}">${esc(n)}</button>`).join('')}</div>`:''}
 <div class="grid2" style="margin-top:12px"><div class="card" style="margin:0;padding:10px;border:0;background:var(--soft)"><div class="small">A receber</div><div class="num">${brl(sum(c=>c.status==='receber'))}</div></div><div class="card" style="margin:0;padding:10px;background:var(--abg);border:0"><div class="small" style="color:var(--a)">Falta nota</div><div class="num" style="color:var(--a)">${brl(sum(c=>c.status==='nf'))}</div></div></div>
 ${(()=>{const np=nfPend(cs);if(!np.length)return'';const tot=np.reduce((x,c)=>x+c.valor,0);
 return`<button class="banner a" data-act="nfTog" aria-expanded="${nfOpen}" style="width:100%;border:0;margin-top:12px;font:inherit;text-align:left"><span style="flex:1">Notas a enviar: ${np.length} · <b>${brl(tot)}</b></span><b>${nfOpen?'▴':'▾'}</b></button>${nfOpen?`<div class="card list" style="padding:2px 14px;margin-top:6px">${np.map(c=>{const dd=Math.round((new Date(c.fim+'T12:00:00')-new Date(h+'T12:00:00'))/864e5);return`<div class="it" style="flex-wrap:wrap"><div style="flex:1;min-width:150px"><div style="font-weight:600;font-size:14px">${esc(c.empresaNome)} · ${esc(c.label)}</div><div class="small">${c.fechado?'Período fechado · enviar já':(dd<=0?'Fecha hoje':'Fecha em '+dd+' dia'+(dd>1?'s':''))+' · prepare a nota'}${c.q&&qtdTxt(c.q)?' · <b style="color:var(--ink)">'+esc(qtdTxt(c.q))+'</b>':''} · recebe ${esc(dataBR(c.pagto).slice(0,5))}</div></div><b style="font-size:14px">${brl(c.valor)}</b></div>`}).join('')}</div>`:''}`})()}
 <h2 class="row" style="gap:6px">A receber ${info('recInfo','a receber')}</h2><div class="card list" style="padding:2px 14px">${ar.length?ar.map(item).join(''):'<p class="mute">Nada a receber.</p>'}</div>
 <h2>Recebidos</h2>${perHtml('pg')}
 <div class="card col" style="gap:8px"><div class="row" style="align-items:baseline"><span class="mute row" style="flex:1;gap:6px">Líquido recebido ${info('liquido','bruto e líquido')}</span><span class="num" style="font-size:24px;color:var(--g2)">${brl(liq)}</span></div>
 <div class="row small" style="gap:4px 16px;flex-wrap:wrap"><span>Bruto <b style="color:var(--ink)">${brl(bruto)}</b></span><span>Combustível <b style="color:var(--ink)">− ${brl(combP)}</b></span><span>${pgAll.length} pagamento${pgAll.length===1?'':'s'}</span></div></div>
 <div class="card list" style="padding:2px 14px">${pg.length?pg.map(item).join(''):'<p class="mute">Nenhum pagamento recebido neste período.</p>'}${pgAll.length>7?`<button class="btn2" data-act="pgRecExp" style="width:100%;margin:10px 0">${pgRecExp?'Mostrar só os 7 mais recentes':'Ver todos ('+pgAll.length+')'}</button>`:''}</div>`}
let rotaHome=false,pgConf=null,histOpen=false,anModo='regiao',anMais=false;
function setPag(id,patch){const cur0=pags[id]||{id};const n={...cur0,...patch,id};pags[id]=n;if(base)write(base.collection('pagamentos').doc(id),n);render()}
const br2=n=>(Math.round(n*100)/100).toFixed(2).replace('.',',');
function auxKmDe(r){const k=calc(r);const km=r.modo==='simples'?k.kmDia:k.kmRota;return isFinite(km)&&km>0?km:0}
let AX=null;
function auxDif(id,val){const v=dec(val);if(!isFinite(v)||v<=0)return;const c=ciclosPag().find(x=>x.id===id);if(!c||!c.auxKm)return;const diff=Math.round((v-c.valor)*100)/100;if(Math.abs(diff)<0.01)return;
 const rs=c.dias.map(x=>rotas.find(r=>r.id===x.id)).filter(r=>r&&r.auxilio?.ativo&&r.auxilio.tipo==='km');if(!rs.length)return;
 const it=rs.map(r=>({id:r.id,aux:calc(r).aux||0,km:auxKmDe(r)}));const auxT=it.reduce((s,x)=>s+x.aux,0),kmT=it.reduce((s,x)=>s+x.km,0);if(auxT+diff<0)return;
 const novo=kmT>0?(auxT+diff)/kmT:NaN;const emp=getEmp(c.empId);const atual=dec(emp?.auxValor);
 AX={id,diff,it,novo:isFinite(novo)?Math.round(novo*100)/100:NaN,empId:c.empId,dia:(pags[id]||{}).pagoDia||hoje()};
 const ln=(a,b)=>`<div class="row small" style="justify-content:space-between;border-top:1px solid var(--line);padding:6px 0"><span>${a}</span><span style="color:var(--ink)">${b}</span></div>`;
 $('#modal').innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="Diferença no pagamento"><div class="sheet col"><b style="font:600 18px 'Space Grotesk',sans-serif">Caiu ${brl(Math.abs(diff))} a ${diff>0?'mais':'menos'}</b><div class="small">O valor das rotas é fixo, então a diferença deve ter sido no auxílio combustível.</div>
 <div>${ln('Auxílio calculado',brl(auxT))}${ln('Auxílio que caiu','<b>'+brl(auxT+diff)+'</b>')}${isFinite(AX.novo)?ln('Valor por km',(isFinite(atual)?brl(atual)+' → ':'')+'<b style="color:var(--g2)">'+brl(AX.novo)+'</b>'):''}</div>
 <button class="btn" data-act="auxSim">Sim, foi no auxílio</button><button class="btn2" data-act="auxNao">Não, foi outra coisa</button>
 <div class="small" style="text-align:center">O app divide a diferença entre ${it.length===1?'a rota':'as '+it.length+' rotas'}${kmT>0?', pelo km de cada uma':''}.</div></div></div>`}
function auxAplicar(){if(!AX)return;const{diff,it}=AX;const kmT=it.reduce((s,x)=>s+x.km,0),auxT=it.reduce((s,x)=>s+x.aux,0);const w=x=>kmT>0?x.km:auxT>0?x.aux:1;const W=it.reduce((s,x)=>s+w(x),0);let resto=Math.round(diff*100);
 it.forEach((x,i)=>{const r=rotas.find(y=>y.id===x.id);if(!r)return;const parte=i===it.length-1?resto:Math.round(diff*100*w(x)/W);resto-=parte;const n={...r,auxFixo:br2(Math.max(0,x.aux+parte/100))};saveRota0(n)});
 const emp=getEmp(AX.empId);if(emp&&isFinite(AX.novo)&&AX.novo>0){const e2={...emp,auxValor:br2(AX.novo),auxAprendido:{valor:br2(AX.novo),em:AX.dia}};empresas=empresas.map(x=>x.id===e2.id?e2:x);saveEmp(e2);
  rotas.filter(r=>r.empresaId===e2.id&&!r.pago&&(r.auxFixo==null||r.auxFixo==='')&&r.auxilio?.ativo&&r.auxilio.tipo==='km').forEach(r=>saveRota0({...r,auxilio:{...r.auxilio,valor:e2.auxValor}}))}
 AX=null;$('#modal').innerHTML='';uso('acoes','auxAprendido');render()}
// ---------- ANÁLISES
let anPer='mes';

// ---------- Balão de problemas e sugestões (capiSvg guardado para usar a Capi no lançamento)
function capiSvg(px,feliz){return`<svg width="${px}" height="${px}" viewBox="86 44 228 228" aria-hidden="true"><circle cx="112" cy="112" r="20" fill="#7A4F2A"/><circle cx="288" cy="112" r="20" fill="#7A4F2A"/><rect x="100" y="95" width="200" height="160" rx="72" fill="#B07D4A"/><path d="M108 128 Q200 30 292 128 Z" fill="#16A34A"/><rect x="190" y="116" width="128" height="20" rx="10" fill="#15803D"/><path d="M200 70 c-8 0 -13 6 -13 12 c0 9 13 19 13 19 c0 0 13 -10 13 -19 c0 -6 -5 -12 -13 -12 z" fill="#FFF7ED"/>${feliz?'<path d="M148 172 Q160 160 172 172 M228 172 Q240 160 252 172" fill="none" stroke="#2B1B10" stroke-width="6" stroke-linecap="round"/><circle cx="132" cy="196" r="12" fill="#F9A8A8" opacity=".75"/><circle cx="268" cy="196" r="12" fill="#F9A8A8" opacity=".75"/>':'<circle cx="160" cy="168" r="11" fill="#2B1B10"/><circle cx="240" cy="168" r="11" fill="#2B1B10"/><circle cx="164" cy="164" r="4" fill="#fff"/><circle cx="244" cy="164" r="4" fill="#fff"/>'}<ellipse cx="200" cy="212" rx="64" ry="38" fill="#8A5A30"/><ellipse cx="182" cy="200" rx="6" ry="4" fill="#2B1B10"/><ellipse cx="218" cy="200" rx="6" ry="4" fill="#2B1B10"/>${feliz?'<path d="M176 222 Q200 248 224 222" fill="#7C2D12" stroke="#2B1B10" stroke-width="5" stroke-linejoin="round"/>':'<path d="M182 226 Q200 240 218 226" fill="none" stroke="#2B1B10" stroke-width="5" stroke-linecap="round"/>'}</svg>`}
const APPV=(()=>{try{return(document.querySelector('script[src*="app.js"]').getAttribute('src').split('v=')[1]||'').slice(0,20)}catch(e){return''}})();
function msgSvg(px,cor){return`<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20l1.3-3.9A9 8 0 1 1 7.7 19L3 20"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>`}
let capiTipo='problema';
function capiBtn(){let b=document.getElementById('capiBtn');if(!b){b=document.createElement('button');b.id='capiBtn';b.setAttribute('aria-label','Problemas e sugestões: relatar problema ou sugerir melhoria');b.dataset.act='capiAbrir';b.innerHTML=msgSvg(26,'#fff');
 b.style.cssText='position:fixed;right:14px;bottom:calc(78px + env(safe-area-inset-bottom));width:54px;height:54px;border-radius:27px;border:none;background:#16A34A;box-shadow:0 4px 14px rgba(0,0,0,.18);z-index:6;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;transition:opacity .15s,transform .15s';document.body.appendChild(b)}
 const on=!document.body.classList.contains('rolando')&&!!(uid&&base)&&authReady&&!authView&&!lockView&&!libView&&!document.getElementById('capiSheet')&&!document.body.classList.contains('digitando')&&view!=='admin';b.style.opacity=on?'1':'0';b.style.pointerEvents=on?'auto':'none';b.style.transform=on?'scale(1)':'scale(.6)'}
let rolT=null;window.addEventListener('scroll',()=>{if(!document.body.classList.contains('rolando')){document.body.classList.add('rolando');capiBtn()}clearTimeout(rolT);rolT=setTimeout(()=>{document.body.classList.remove('rolando');capiBtn()},1200)},{passive:true});
document.addEventListener('focusin',e=>{if(e.target.matches('input,textarea,select')&&!e.target.closest('#capiSheet')){document.body.classList.add('digitando');capiBtn()}});
document.addEventListener('focusout',()=>setTimeout(()=>{const a=document.activeElement;if(!a||!a.matches||!a.matches('input,textarea,select')){document.body.classList.remove('digitando');capiBtn()}},80));
function capiAbrir(){const d=document.createElement('div');d.id='capiSheet';d.setAttribute('role','dialog');d.setAttribute('aria-label','Problemas e sugestões');
 d.innerHTML=`<div data-act="capiFechar" style="position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:40"></div><div id="capiBox" style="position:fixed;left:0;right:0;bottom:0;z-index:41;background:var(--card,#fff);border-radius:18px 18px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));max-width:560px;margin:0 auto;box-shadow:0 -8px 30px rgba(0,0,0,.2)"></div>`;document.body.appendChild(d);capiTipo='problema';capiForm();capiBtn()}
function capiForm(){const x=document.getElementById('capiBox');if(!x)return;
 x.innerHTML=`<div class="row" style="gap:12px;align-items:center"><div style="flex:none;width:48px;height:48px;border-radius:24px;background:#DCFCE7;display:flex;align-items:center;justify-content:center">${msgSvg(26,'#15803D')}</div><div style="flex:1"><b style="font-size:16px">Problemas e sugestões</b><div class="small">Conte o que deu errado ou o que pode melhorar.</div></div><button class="link" data-act="capiFechar" aria-label="Fechar" style="font-size:22px;color:var(--mute);padding:0 4px">✕</button></div>
 <div class="grid2" style="margin-top:12px"><button class="chip ${capiTipo==='problema'?'on':''}" data-act="capiTipo" data-v="problema" style="justify-content:center;min-height:44px">Relatar problema</button><button class="chip ${capiTipo==='sugestao'?'on':''}" data-act="capiTipo" data-v="sugestao" style="justify-content:center;min-height:44px">Sugerir melhoria</button></div>
 <label class="f" style="margin-top:10px">${capiTipo==='problema'?'O que aconteceu?':'Qual a sua ideia?'}<textarea id="capiTxt" maxlength="1000" rows="4" placeholder="${capiTipo==='problema'?'Ex.: ao registrar a última entrega, o km não salvou.':'Ex.: poder anexar foto do comprovante.'}" style="resize:vertical;font:inherit"></textarea></label>
 <div class="small" style="margin-top:4px">Junto vai só a tela em que você está (${esc(TELA_TXT[view]||view)}) e a versão do app.</div>
 <div id="capiErr" class="err"></div><button class="btn" data-act="capiEnviar" style="margin-top:8px">Enviar</button>`}
async function capiEnviar(){const t=($('#capiTxt')?.value||'').trim();const er=$('#capiErr');if(t.length<5){er.textContent='Escreva um pouco mais de detalhe.';return}if(!db||!uid){er.textContent='Entre na sua conta para enviar.';return}
 const bt=document.querySelector('[data-act=capiEnviar]');if(bt){bt.disabled=true;bt.textContent='Enviando…'}
 try{await db.collection('feedback').add({uid,email:(firebase.auth().currentUser||{}).email||'',tipo:capiTipo,texto:t.slice(0,1000),tela:String(view||'').slice(0,40),versao:APPV,ua:navigator.userAgent.slice(0,200),criadoEm:firebase.firestore.FieldValue.serverTimestamp(),status:'novo'});
  const x=document.getElementById('capiBox');if(x)x.innerHTML=`<div class="col" style="align-items:center;text-align:center;gap:8px;padding:8px 0"><div style="width:64px;height:64px;border-radius:32px;background:#DCFCE7;display:flex;align-items:center;justify-content:center"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#15803D" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg></div><b style="font-size:17px">Recebido. Obrigado pela mensagem.</b><div class="small">${capiTipo==='problema'?'O problema vai ser analisado o quanto antes.':'Sua ideia foi anotada para avaliação.'}</div><button class="btn" data-act="capiFechar" style="margin-top:6px">Fechar</button></div>`}
 catch(e){if(bt){bt.disabled=false;bt.textContent='Enviar'}er.textContent='Não consegui enviar agora. Confira a internet e tente de novo.'}}
function capiFechar(){const d=document.getElementById('capiSheet');if(d)d.remove();capiBtn()}
let ADM={stats:null,err:'',fb:null,hist:null,fbF:'novo',fbErr:{},quiz:null,quizErr:'',qBusca:'',qDel:'',qMais:false},admOpen=new Set(),FBT=null;
const FB_ATALHOS=['Corrigido no app','Guardado na fila de ideias','Respondido por fora','Não era problema'];
function fbTratAbrir(id,st){FBT={id,st};$('#modal').innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="O que foi feito?"><div class="sheet col"><b style="font:600 18px 'Space Grotesk',sans-serif">O que foi feito?</b>
 <div class="chips sm">${FB_ATALHOS.map(t=>`<button class="chip" data-act="fbTratChip" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>
 <textarea id="fbTratTxt" maxlength="500" rows="3" placeholder="Corrigido no app (v64): …" style="width:100%;font:inherit;border:1.5px solid var(--line2);border-radius:10px;padding:10px;background:var(--card);color:var(--ink)"></textarea>
 <div class="small">Opcional · até 500 letras. Não escreva nome nem e-mail: este texto fica guardado mesmo se a pessoa excluir a conta.</div>
 <div class="small" id="fbTratErr" style="color:var(--r)"></div>
 <button class="btn" data-act="fbTratOk">${st==='resolvido'?'Marcar resolvida':'Apagar mensagem'}</button><button class="link" data-act="pgFechar" style="align-self:center">Cancelar</button></div></div>`}
async function fbTratSalvar(){if(!FBT)return;const{id,st}=FBT;const f=(ADM.fb||[]).find(x=>x._id===id);if(!f)return;const t=(($('#fbTratTxt')||{}).value||'').trim().slice(0,500);const ts=firebase.firestore.FieldValue.serverTimestamp();const btn=document.querySelector('[data-act=fbTratOk]');if(btn)btn.disabled=true;
 try{await db.collection('feedback').doc(id).update({status:st,tratativa:t,tratadoEm:ts});
  try{await db.collection('feedbackHist').doc(id).set({tipo:f.tipo==='problema'?'problema':'sugestao',tela:String(f.tela||'').slice(0,40),chegouEm:f.criadoEm||ts,tratadoEm:ts,status:st,tratativa:t})}catch(e){ADM.fbErr[id]='Tratada, mas o registro anônimo não foi salvo ('+((e&&e.code)||'erro')+').'}
  f.status=st;f.tratativa=t;f.tratadoEm={toDate:()=>new Date(),seconds:Date.now()/1000};if(!ADM.fbErr[id])delete ADM.fbErr[id];ADM.hist=[...(ADM.hist||[]).filter(x=>x._id!==id),{_id:id,tipo:f.tipo,tela:f.tela,chegouEm:f.criadoEm,tratadoEm:f.tratadoEm,status:st,tratativa:t}];FBT=null;$('#modal').innerHTML='';uso('acoes','fbTratada');render()}
 catch(e){const m='Não consegui salvar ('+((e&&e.code)||'erro')+'). Confira se as regras novas do Firebase foram publicadas.';const x=$('#fbTratErr');if(x)x.textContent=m;if(btn)btn.disabled=false;ADM.fbErr[id]=m}}
const admSec=(k,tit,n,corpo)=>{const op=admOpen.has(k);return`<button data-act="admTog" data-v="${k}" aria-expanded="${op}" class="card row" style="width:100%;box-sizing:border-box;gap:8px;font:inherit;color:var(--ink);text-align:left;cursor:pointer;min-height:52px"><b style="flex:1;font-size:15px">${tit} (${n})</b><span style="color:var(--mute)">${op?'▴':'▾'}</span></button>${op?`<div class="card" style="padding:2px 14px;margin-top:-6px">${corpo}</div>`:''}`};
const VAGA_IDS=Array.from({length:20},(_,i)=>String(i+1));let vagaMax=3;
function admVagas(){if(!db)return;db.collection('vagas').get().then(q=>{const m={};q.docs.forEach(d=>m[d.id]=d);guardaVagas(VAGA_IDS.map(i=>m[i]||{exists:false}),VAGA_IDS);if(view==='admin')render()}).catch(()=>{});db.doc('config/vagas').get().then(x=>{vagaMax=x.exists&&Number.isInteger((x.data()||{}).max)?x.data().max:3;if(view==='admin')render()}).catch(()=>{})}
let admFbNovos=0,admPendT=0;
function admPend(){if(!window._admin)return 0;const fbN=ADM.fb?ADM.fb.filter(f=>(f.status||'novo')==='novo').length:admFbNovos;const vg=Object.values(window._vagaDocs||{}).filter(d=>d.n!=='1'&&vagaSt(d)==='pendente').length;return fbN+vg}
function admPendLoad(){if(!db||!window._admin||Date.now()-admPendT<60000)return;admPendT=Date.now();db.collection('feedback').where('status','==','novo').limit(50).get().then(s=>{admFbNovos=s.size;if(!ADM.fb)render()}).catch(()=>{});admVagas()}
setInterval(()=>{admPendT=0;admPendLoad()},300000);
function admLoad(){if(!db||!window._admin)return;db.collection('quiz').orderBy('t','desc').limit(1000).get().then(s=>{ADM.quiz=s.docs.map(d=>({...d.data(),_id:d.id}));ADM.quizErr='';if(view==='admin')render()}).catch(()=>{ADM.quiz=ADM.quiz||[];ADM.quizErr='Não consegui ler as respostas do quiz. Confira se as regras novas do Firebase foram publicadas.';if(view==='admin')render()});db.collection('feedback').orderBy('criadoEm','desc').limit(300).get().then(s=>{ADM.fb=s.docs.map(d=>({...d.data(),_id:d.id}));if(view==='admin')render()}).catch(()=>{ADM.fb=ADM.fb||[]});db.collection('feedbackHist').orderBy('tratadoEm','desc').limit(300).get().then(s=>{ADM.hist=s.docs.map(d=>({...d.data(),_id:d.id}));if(view==='admin')render()}).catch(()=>{ADM.hist=ADM.hist||[]});loadCatalogo();admVagas();db.collection('stats').get().then(s=>{ADM.stats=s.docs.map(d=>({...d.data(),_id:d.id}));ADM.err='';if(view==='admin')render()}).catch(e=>{ADM.err='Não consegui ler as estatísticas. Confira se as regras novas do Firebase foram publicadas.';if(view==='admin')render()})}
const TELA_TXT={inicio:'Início',rota:'Rota',rotas:'Histórico de rotas',lixeira:'Lixeira',empresas:'Empresas',empresa:'Cadastro de empresa',ajustes:'Ajustes',conta:'Conta',privacidade:'Privacidade',abastecimento:'Combustível',analises:'Análises',pagamentos:'Pagamentos',admin:'Administrador'};
const ACAO_TXT={rotaConcluida:'Rotas concluídas',valeApena:'Calculadora de ofertas',cartaoPeriodo:'Meses anteriores no Início',pagamentoRecebido:'Pagamentos marcados',abastecimento:'Abastecimentos salvos',pausa:'Pausas usadas',juntar:'Rotas juntadas',rotaExcluida:'Rotas excluídas',rotaRestaurada:'Rotas restauradas da lixeira',pausaEditada:'Pausas editadas',voltarRota:'Voltar à rota',veiculo:'Troca de veículo',fbTratada:'Mensagens tratadas',auxAprendido:'Auxílio ajustado pelo pagamento'};
// ---------- Respostas do quiz (quiz.html): anônimas, só o administrador lê
const QZ=[['Dias por semana que roda',['1 a 2','3 a 4','5 ou mais']],['Anota o que ganha?',['Não','Só de cabeça','Caderno ou planilha','Usa um app']],null,['Sabe quanto gastou de combustível?',['Sei certinho','Mais ou menos','Não faço ideia']],['Sabe quanto sobra por hora?',['Sei','Tem um chute','Nunca pensou']],['Sabe qual empresa dá mais lucro?',['Sei com certeza','Acha que sabe','Não sei']],['Já recebeu pagamento errado?',['Sim','Não','Não tem como conferir']]];
const qzData=x=>x&&x.t&&x.t.toDate?x.t.toDate():null;
const qzVelhas=()=>{const lim=Date.now()-183*864e5;return(ADM.quiz||[]).filter(x=>{const d=qzData(x);return d&&d.getTime()<lim})};
function quizLista(){const q=ADM.quiz||[];const nDev={};q.forEach(x=>{nDev[x.d]=(nDev[x.d]||0)+1});const b=(ADM.qBusca||'').trim();
 let l=b?q.filter(x=>String(x._id).includes(b)):q;const tot=l.length;if(!b&&!ADM.qMais)l=l.slice(0,15);
 return (l.length?l.map(x=>{const d=qzData(x);const rep=nDev[x.d]>1;const conf=ADM.qDel===x._id;
  return`<div class="row" style="gap:8px;padding:8px 0;border-bottom:1px solid var(--line)"><span style="flex:1"><b style="font-size:14px;letter-spacing:.04em">${esc(x._id)}</b><span class="small" style="display:block">${d?esc(d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit'})):'—'} · aparelho ${esc(String(x.d||'').slice(-4))}${rep?' <span class="tag a">mesmo aparelho de outra</span>':''}${x.luc>-100000?' · sobrou '+brl(+x.luc||0):''}</span></span><button class="link" style="color:var(--r)" data-act="admQuizDel" data-v="${esc(x._id)}">${conf?'Confirmar apagar':'Apagar'}</button></div>`}).join(''):`<p class="mute">${b?'Nenhum código encontrado.':'Ainda sem respostas.'}</p>`)
  +(!b&&tot>15?`<button class="link" data-act="admQuizMais">${ADM.qMais?'Mostrar só as 15 mais recentes':'Ver todas ('+tot+')'}</button>`:'')}
function quizH(){const q=ADM.quiz;if(!q)return'<p class="mute">Carregando…</p>';
 if(!q.length)return(ADM.quizErr?`<div class="banner a">${esc(ADM.quizErr)}</div>`:'')+'<p class="mute" style="margin:0">Ainda sem respostas. Quem responder o quiz e autorizar o envio aparece aqui.</p>';
 const devs=new Set(q.map(x=>x.d)).size;const ok=q.filter(x=>x.luc>-100000&&x.gan>0);
 const mh=ok.filter(x=>x.hora>-10000);const medH=mh.length?mh.reduce((s,x)=>s+(+x.hora||0),0)/mh.length:NaN;
 const pc=ok.length?ok.reduce((s,x)=>s+Math.max(0,Math.min(1,(x.gan-x.luc)/x.gan)),0)/ok.length:NaN;
 const sem=q.filter(x=>x.sem>0);const medS=sem.length?sem.reduce((s,x)=>s+(+x.sem||0),0)/sem.length:NaN;
 const noChute=q.filter(x=>{const r=x.r||[];return [r[1]===0||r[1]===1,r[3]===1||r[3]===2,r[4]===1||r[4]===2,r[5]===1||r[5]===2,r[6]===2].filter(Boolean).length>=2}).length;
 const perg=QZ.map((p,k)=>{if(!p)return'';const rs=q.map(x=>(x.r||[])[k]).filter(v=>Number.isInteger(v)&&v>=0);const n=rs.length;
  return`<div class="col" style="gap:6px;padding:10px 0;border-bottom:1px solid var(--line)"><b style="font-size:14px">${esc(p[0])}</b>${p[1].map((o,i)=>{const c=rs.filter(v=>v===i).length;const w=n?c/n*100:0;
   return`<div class="col" style="gap:2px"><div class="row small"><span style="flex:1;color:var(--ink)">${esc(o)}</span><b style="color:var(--ink)">${c} · ${Math.round(w)}%</b></div><div class="bar"><div style="width:${w.toFixed(1)}%;background:var(--g)"></div></div></div>`}).join('')}</div>`}).join('');
 const velhas=qzVelhas().length;
 return(ADM.quizErr?`<div class="banner a">${esc(ADM.quizErr)}</div>`:'')+`<div class="small" style="margin:4px 0 8px">${q.length} resposta${q.length>1?'s':''} · ${devs} aparelho${devs>1?'s':''} diferente${devs>1?'s':''} · ${noChute} com 2 ou mais "não sei"</div>
 <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:6px"><span class="tag g">Sobra por hora: ${isFinite(medH)?brl(medH):'—'} (média)</span><span class="tag a">Combustível: ${isFinite(pc)?Math.round(pc*100)+'% do ganho':'—'}</span><span class="tag">Recebem por semana: ${isFinite(medS)?brl(medS):'—'} (média)</span></div>
 ${perg}
 <h3 style="margin:14px 0 4px;font-size:15px">Respostas por código</h3><div class="small">Para apagar a pedido da pessoa, busque o código que ela te mandar.</div>
 <input id="admQB" placeholder="Buscar código" value="${esc(ADM.qBusca||'')}" autocomplete="off" style="margin:8px 0;text-transform:uppercase">
 <div id="admQL">${quizLista()}</div>
 ${velhas?`<button class="btn2" data-act="admQuizVelhas" style="width:100%;margin-top:10px">${ADM.qDel==='__velhas'?'Confirmar: apagar '+velhas:'Apagar as com mais de 6 meses ('+velhas+')'}</button>`:'<div class="small" style="margin-top:8px">Respostas com mais de 6 meses aparecem aqui para apagar.</div>'}`}
function vAdmin(){if(!window._admin)return vInicio();const st=ADM.stats||[];const vg=window._vagas||{};
 const soma=g=>{const o={};st.forEach(u=>Object.entries(u[g]||{}).forEach(([k,v])=>{if(k!=='admin')o[k]=(o[k]||0)+(+v||0)}));return Object.entries(o).sort((a,b)=>b[1]-a[1])};
 const barras=(lst,txt)=>{const mx=Math.max(1,...lst.map(x=>x[1]));return lst.length?lst.map(([k,v])=>`<div class="col" style="gap:3px"><div class="row small"><span style="flex:1;color:var(--ink)">${esc(txt[k]||k)}</span><b style="color:var(--ink)">${v}</b></div><div class="bar"><div style="width:${(v/mx*100).toFixed(1)}%;background:var(--g)"></div></div></div>`).join(''):'<p class="mute" style="margin:0">Ainda sem dados.</p>'};
 const usoCat=id=>st.filter(u=>u.catUsados&&u.catUsados[id]).length;
 const usuarios=st.map(u=>`<div class="row" style="gap:8px;padding:8px 0;border-bottom:1px solid var(--line)"><span style="flex:1"><b style="font-size:14px">${esc(u.email||'(sem e-mail)')}</b><span class="small" style="display:block">Vaga ${esc(vg[u._id]||'?')} · ${num0(u.aberturas)} aberturas · ${num0((u.acoes||{}).rotaConcluida)} rotas concluídas</span></span><span class="small">${u.ultimoAcesso?new Date(u.ultimoAcesso).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}):'—'}</span></div>`).join('');
 const cat=[...catTodos].sort((a,b)=>(a.removido?1:0)-(b.removido?1:0)||usoCat(b._id)-usoCat(a._id)||a.nome.localeCompare(b.nome)).map(c=>`<div class="row" style="gap:8px;padding:8px 0;border-bottom:1px solid var(--line);${c.removido?'opacity:.55':''}"><span style="flex:1"><b style="font-size:14px">${esc(c.nome)}</b>${c.verificada?' <span class="tag g">✓ verificada</span>':''}${c.removido?' <span class="tag a">removida</span>':''}<span class="small" style="display:block">${esc({pacote:'Pacote',hora:'Hora',bloco:'Bloco'}[c.forma]||'')}${c.cnpj?' · '+esc(c.cnpj):''} · criada pela vaga ${esc(vg[c.criadoPor]||'?')} · usada por ${usoCat(c._id)}</span></span>${c.removido?`<button class="link" data-act="admRest" data-v="${esc(c._id)}">Restaurar</button>`:`<button class="link" style="color:var(--r)" data-act="admRem" data-v="${esc(c._id)}">Remover</button>`}</div>`).join('');
 const ST_TXT={ativo:['Liberado','g'],pendente:['Aguardando aprovação','a'],bloqueado:['Bloqueado','r']};
 const vDocs=Object.values(window._vagaDocs||{});const limH=`<div class="row" style="gap:8px;padding:10px 0;border-bottom:1px solid var(--line)"><span style="flex:1"><b style="font-size:15px">Limite de vagas</b><span class="small" style="display:block">Em uso: ${vDocs.length} de ${vagaMax}${vagaMax>vDocs.length?' · '+(vagaMax-vDocs.length)+' livre'+(vagaMax-vDocs.length>1?'s':''):''}</span></span><button class="btn2" data-act="admLim" data-v="-1" aria-label="Menos uma vaga" style="width:40px;min-height:40px;padding:0" ${vagaMax<=1?'disabled':''}>−</button><b style="font-size:18px;min-width:28px;text-align:center">${vagaMax}</b><button class="btn2" data-act="admLim" data-v="1" aria-label="Mais uma vaga" style="width:40px;min-height:40px;padding:0" ${vagaMax>=20?'disabled':''}>+</button></div><div class="small" style="padding:6px 0">Até 20. Diminuir não tira ninguém: só impede novos cadastros acima do limite.</div>`;
 const vagasH=limH+vDocs.sort((a,b)=>(+a.n)-(+b.n)).map(d=>{const s=vagaSt(d);const t=ST_TXT[s]||[s,'a'];const em=d.email||(st.find(u=>u._id===d.uid)||{}).email||'(sem e-mail)';
  const bts=d.n==='1'?'<span class="small">Você (administrador)</span>':`${s!=='ativo'?`<button class="link" data-act="admVagaSt" data-k="${esc(d.n)}" data-v="ativo">${s==='pendente'?'Aprovar':'Desbloquear'}</button>`:''}${s!=='bloqueado'?`<button class="link" style="color:var(--r)" data-act="admVagaSt" data-k="${esc(d.n)}" data-v="bloqueado">Bloquear</button>`:''}<button class="link" style="color:var(--r)" data-act="admVagaDel" data-k="${esc(d.n)}">Liberar vaga</button>`;
  return`<div class="row" style="gap:8px;padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:wrap"><span style="flex:1;min-width:160px"><b style="font-size:14px">${esc(em)}</b><span class="small" style="display:block">Vaga ${esc(d.n)} · <span class="tag ${t[1]}">${esc(t[0])}</span></span></span><span class="row" style="gap:12px">${bts}</span></div>`}).join('');
 const fb=ADM.fb||[];const stOf=f=>f.status||'novo';const novos=fb.filter(f=>stOf(f)==='novo').length;
 const ids=new Set(fb.map(f=>f._id));const anon=(ADM.hist||[]).filter(h=>!ids.has(h._id)).map(h=>({...h,_anon:true,criadoEm:h.chegouEm}));
 const todos=[...fb,...anon];const cnt=k=>todos.filter(f=>stOf(f)===k).length;const F=ADM.fbF||'novo';
 const dd=t=>t&&t.toDate?esc(t.toDate().toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})):'';
 const lista=todos.filter(f=>stOf(f)===F).sort((a,b)=>((b.tratadoEm||b.criadoEm)?.seconds||0)-((a.tratadoEm||a.criadoEm)?.seconds||0));
 const chipF=(k,l)=>`<button class="chip ${F===k?'on':''}" data-act="admFbF" data-v="${k}">${l} (${cnt(k)})</button>`;
 const fbH=`<div class="chips sm" style="margin:6px 0 2px">${chipF('novo','Novas')}${chipF('resolvido','Resolvidas')}${chipF('apagado','Apagadas')}</div>`+(lista.length?lista.map(f=>{const st=stOf(f);const er=ADM.fbErr[f._id];
  return`<div class="col" style="gap:4px;padding:10px 0;border-bottom:1px solid var(--line)"><div class="row small" style="gap:6px;flex-wrap:wrap">${st!=='novo'?`<span class="tag ${st==='resolvido'?'g':'r'}">${st==='resolvido'?'Resolvida':'Apagada'} ${dd(f.tratadoEm)}</span>`:''}<span class="tag ${f.tipo==='problema'?'a':'g'}">${f.tipo==='problema'?'Problema':'Sugestão'}</span><span style="flex:1">${f._anon?'Conta excluída':esc(f.email||'')} · ${esc(TELA_TXT[f.tela]||f.tela||'')}</span><span>${dd(f.criadoEm)}</span></div>
  <div style="font-size:14px;white-space:pre-wrap;word-break:break-word">${f._anon?'<span class="mute">Texto apagado com a conta.</span>':esc(f.texto||'')}</div>
  ${st!=='novo'&&f.tratativa?`<div class="small" style="background:var(--soft);border-radius:8px;padding:6px 8px;color:var(--ink)"><b>O que foi feito:</b> ${esc(f.tratativa)}</div>`:''}
  ${f._anon?'':`<div class="row" style="gap:16px">${st==='novo'?`<button class="link" data-act="admFbTrat" data-v="${esc(f._id)}" data-k="resolvido" style="padding:0">Resolver</button><button class="link" data-act="admFbTrat" data-v="${esc(f._id)}" data-k="apagado" style="padding:0;color:var(--r)">Apagar</button>`:`<button class="link" data-act="admFbReab" data-v="${esc(f._id)}" style="padding:0">Reabrir</button>`}</div>`}
  ${er?`<div class="small" style="color:var(--r)">${esc(er)}</div>`:''}</div>`}).join(''):`<p class="mute">${F==='novo'?'Nenhuma mensagem nova.':F==='resolvido'?'Nenhuma mensagem resolvida.':'Nenhuma mensagem apagada.'}</p>`);
 return header('Modo administrador','inicio')+`<div style="margin-top:12px">${admSec('quiz','Respostas do quiz',(ADM.quiz||[]).length,quizH())}</div>`+`<div style="margin-top:12px">${admSec('fb','Mensagens recebidas'+(novos?' · '+novos+' nova'+(novos>1?'s':''):''),todos.length,fbH)}</div>`+`${ADM.err?`<div class="banner a" style="margin-top:12px">${esc(ADM.err)}</div>`:''}
 <div class="small" style="margin-top:8px">Só aparece para a conta da vaga 1. <button class="link" data-act="admRecarregar">Atualizar</button></div>
 <h2 class="row" style="gap:6px">Vagas ${info('admVagas','vagas')}</h2><div class="card" style="padding:2px 14px">${vagasH||'<p class="mute">Nenhuma vaga ocupada.</p>'}</div>
 <h2>Usuários (${st.length})</h2><div class="card" style="padding:2px 14px">${usuarios||'<p class="mute">Ainda sem dados.</p>'}</div>
 <h2>Telas mais acessadas</h2><div class="card col" style="gap:10px">${barras(soma('telas'),TELA_TXT)}</div>
 <h2>Funções mais usadas</h2><div class="card col" style="gap:10px">${barras(soma('acoes'),ACAO_TXT)}</div>
 ${(()=>{const fora=empresas.filter(e=>{const c=catTodos.find(x=>x._id===normNome(e.nome));return !c||c.removido}).map(e=>{const c=catTodos.find(x=>x._id===normNome(e.nome));const m=c&&c.removido?'removida por você do catálogo':catMotivo(e)||'vai entrar na próxima abertura do app';return`<a href="#empresa-${esc(e.id)}" class="row" style="gap:8px;padding:8px 0;border-bottom:1px solid var(--line);text-decoration:none;color:var(--ink)"><span style="flex:1"><b style="font-size:14px">${esc(e.nome)}</b><span class="small" style="display:block">${esc(m)}</span></span><span style="color:var(--mute)">›</span></a>`}).join('');const nF=(fora.match(/href="#empresa-/g)||[]).length;return fora?`<div style="margin-top:16px">${admSec('fora','Suas empresas fora do catálogo',nF,fora)}</div>`:''})()}
 <div style="margin-top:12px">${admSec('cat','Catálogo de empresas',catTodos.filter(c=>!c.removido).length,cat||'<p class="mute">Catálogo vazio.</p>')}</div><div class="row small" style="gap:6px;margin-top:4px">Como funciona o catálogo ${info('admCat','catálogo')}</div>`}
let anRegOpen=new Set(),anMaisEmp=false;
function vAnal(){const[a,b]=perRange('an');const rs=rotas.filter(r=>r.status==='fechada'&&r.data>=a&&r.data<=b);
 const grp=(lst,keyf)=>{const m=new Map();lst.forEach(r=>{const k=keyf(r);if(!k)return;const c=calc(r);const hrs=(isFinite(c.tRota)?c.tRota:durMin(r.bloco?.inicio,r.bloco?.fim))/60;if(!m.has(k))m.set(k,{k,nome:r.empresaNome,n:0,ent:0,car:0,dev:0,luc:0,rec:0,h:0,dias:[],rs:[]});const g=m.get(k);g.n++;g.rs.push(r);g.dias.push({id:r.id,data:r.data,luc:c.lucro,ent:c.entregues,car:c.carreg,reg:r.etapas?.carregado?.regiao||''});g.luc+=isFinite(c.lucro)?c.lucro:0;g.rec+=isFinite(c.receita)?c.receita:0;if(isFinite(hrs))g.h+=hrs;if(c.carreg>0){g.car+=c.carreg;g.ent+=c.entregues}const dv=num(r.etapas?.ultima?.devolvidos);if(isFinite(dv))g.dev+=dv});return[...m.values()].sort((x,y)=>y.luc-x.luc)};
 const emp=grp(rs,r=>r.empresaId||r.empresaNome);const um=emp.length===1;const vis=um||anMaisEmp?emp:emp.slice(0,3);
 const card=g=>{const p=g.car>0?g.ent/g.car:NaN;const key='emp|'+g.k;const op=anOpen.has(key),ro=anRegOpen.has(g.k);const nd=new Set(g.dias.map(x=>x.data)).size;
  const regs=ro?grp(g.rs,r=>(r.etapas?.carregado?.regiao||'').trim()||'Sem região'):[];
  return`<div class="card col" style="gap:4px;${um?'border:2px solid var(--g);':''}"><div class="row"><b style="flex:1;font-size:${um?17:15}px">${esc(g.nome||g.k)}</b><span class="num" style="color:var(--g2);font-size:${um?24:18}px">${brl(g.luc)}</span></div>
  ${isFinite(p)?`<div class="bar"><div style="width:${(p*100).toFixed(1)}%;background:var(--g)"></div><div style="width:${((1-p)*100).toFixed(1)}%;background:var(--r);opacity:.55"></div></div>`:''}
  <div class="small">${g.n} rota${g.n>1?'s':''}${isFinite(p)?' · '+Math.round(p*100)+'% entregue · '+g.dev+' dev.':''}${g.h>0?' · '+brl(g.luc/g.h)+'/h de lucro':''}${g.rec>0?' · margem '+Math.round(g.luc/g.rec*100)+'%':''}${g.rec>0?' · ganho '+brl(g.rec):''}</div>
  <div class="row" style="justify-content:space-between"><button class="link" data-act="anOpen" data-v="${esc(key)}" aria-expanded="${op}" style="padding:0;min-height:36px">${op?'Ocultar dias ▴':'Ver os '+nd+' dia'+(nd>1?'s':'')+' ▾'}</button><button class="link" data-act="anReg" data-v="${esc(g.k)}" aria-expanded="${ro}" style="padding:0;min-height:36px;font-weight:600">${ro?'Fechar regiões ▴':'Por região ›'}</button></div>
  ${op?`<div style="background:var(--soft);border-radius:10px;padding:4px 10px">${[...g.dias].sort((x,y)=>x.data<y.data?1:-1).map(x=>{const pe=x.car>0?Math.round(x.ent/x.car*100)+'% entregue':(isFinite(x.ent)?x.ent+' entregues':'');return`<button data-act="abrir" data-id="${esc(x.id)}" class="row small" style="width:100%;border:0;background:none;padding:6px 0;font:inherit;font-size:12px;color:var(--mute);text-align:left;min-height:36px"><span style="flex:1;color:var(--ink)">${esc(dataBR(x.data).slice(0,5))} · ${esc(new Date(x.data+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'short'}))}${x.reg?' · '+esc(x.reg):''}${pe?' · '+esc(pe):''}</span><b style="color:var(--g2)">${brl(x.luc)}</b></button>`}).join('')}</div>`:''}
  ${ro?`<div style="background:var(--soft);border-radius:10px;padding:4px 10px;margin-top:4px">${regs.map(r=>{const q=r.car>0?r.ent/r.car:NaN;return`<div class="col" style="gap:2px;padding:6px 0;border-bottom:1px solid var(--line)"><div class="row small"><span style="flex:1;color:var(--ink)">${esc(r.k)}</span><b style="color:var(--g2)">${brl(r.luc)}</b></div><div class="small" style="font-size:12px">${r.n} rota${r.n>1?'s':''}${isFinite(q)?' · '+Math.round(q*100)+'% entregue':''}${r.h>0?' · '+brl(r.luc/r.h)+'/h':''}</div></div>`}).join('')}</div>`:''}</div>`};
 return header('Análises','inicio',perRes('an'))+notice()+loadingHtml()+`${perHtml('an')}
 <div class="row small" style="margin-top:6px;gap:6px"><span style="flex:1">${rs.length} rota${rs.length===1?'':'s'} no período</span>${info('margem','margem')}</div>
 ${emp.length?vis.map(card).join('')+(!um&&emp.length>3?`<button class="btn2" data-act="anMaisEmp" style="width:100%;border-style:dashed">${anMaisEmp?'Mostrar só as 3 principais ▴':'Ver as outras ('+(emp.length-3)+') ▾'}</button>`:''):`<div class="card"><p class="mute" style="margin:0">Sem rotas neste período.</p></div>`}`}
const SERV={rota:'Rota',sameday:'SameDay','rota extr':'Rota extra','rota extra':'Rota extra',resgate:'Resgate','substituição':'Substituição','substituicao':'Substituição'};
function horasDe(r){if((r.forma||getEmp(r.empresaId)?.forma)!=='hora')return NaN;const h=dec(r.horasBloco);if(h>0)return h;const g=dec(r.ganhoFixo),v=dec(r.valorUnit);return g>0&&v>0?Math.round(g/v*100)/100:NaN}
function migrarBlocos(){rotas.forEach(r=>{if(r.horasBloco)return;const h=horasDe(r);if(!(h>0))return;const n={...r,horasBloco:String(h).replace('.',',')};
 if(r.servico){const k=String(r.servico).trim().toLowerCase();n.servico=SERV[k]||String(r.servico).trim()}Object.assign(r,n);write(rotaRef(r.id),n)})}
function blocoTxt(r){const h=horasDe(r);if(!(h>0))return'';return(r.servico&&r.servico!=='Rota'&&r.servico!=='Resgate'?r.servico+' · ':'')+'bloco '+fmt1(h)+'h'}
function vrFim(r){const et=ET(r);for(let i=et.length-1;i>=0;i--){const k=et[i][0],e=r.etapas?.[k];if(e&&e.ok&&isFinite(numKm(e.km))&&e.hora)return{k,l:et[i][1],km:e.km,hora:e.hora}}return null}
function vrAbrir(){const f=vrFim(cur);if(!f)return;$('#modal').innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="Voltar à rota"><div class="sheet col"><b style="font:600 18px 'Space Grotesk',sans-serif">Voltar à rota</b>
 <div class="small">A rota terminou às ${esc(f.hora)}, com ${esc(f.km)} km (${esc(f.l)}). O tempo e o km de lá até agora viram uma pausa e não contam na rota.</div>
 <div class="grid2"><label class="f">Km no painel agora<input inputmode="numeric" id="vrKm" placeholder="${esc(f.km)}"></label><label class="f">Hora<input type="time" id="vrHora" value="${esc(agora())}"></label></div>
 <div class="err" id="vrErr"></div><button class="btn" data-act="vrOk">Voltar à rota</button><button class="link" data-act="pgFechar" style="align-self:center">Cancelar</button></div></div>`}
function travada(r){if(!r||r.status!=='fechada')return false;const g=pagMap()[r.id];return!!(g&&g.pago&&g.fechado)}
function pagStatus(r){const g=pagMap()[r.id];if(!g)return'';
 return g.status==='pago'?'<span class="tag g">Pago</span>':g.status==='nf'?'<span class="tag a">Falta nota</span>':`<span class="tag" style="background:var(--soft);color:var(--mute)">Receber ${esc(dataBR(g.pagto).slice(0,5))}</span>`}
let _pm=null,_pmKey='';function pagMap(){const k=rotas.length+'|'+Object.keys(pags).length+'|'+JSON.stringify(pags).length+'|'+empresas.length;if(_pm&&_pmKey===k)return _pm;_pm={};ciclosPag().forEach(g=>g.dias.forEach(x=>_pm[x.id]=g));_pmKey=k;return _pm}
function itemRota(r){const c=calc(r);const det=r.forma==='bloco'?('bloco '+durTxt(durMin(r.bloco?.inicio,r.bloco?.fim))):r.forma==='hora'?blocoTxt(r):(isFinite(c.entregues)?c.entregues+' entregues':'');
 const dv=num(r.etapas?.ultima?.devolvidos);
 return`<button class="it" data-act="abrir" data-id="${esc(r.id)}" style="width:100%;border:0;border-bottom:1px solid var(--line);background:none;font:inherit;color:var(--ink);text-align:left;cursor:pointer;gap:10px"><div style="flex:1"><div style="font-weight:600;font-size:14px">${esc(r.empresaNome)}${r.servico==='Resgate'?' <span class="tag a">Resgate</span>':''}${pausaTot(r).n?` <span class="tag">${pausaTot(r).n} pausa${pausaTot(r).n>1?'s':''}</span>`:''}${r.etapas?.carregado?.regiao?' · '+esc(r.etapas.carregado.regiao):''}</div><div class="small">${esc(dataBR(r.data))} · ${esc(det)}${isFinite(dv)&&dv>0?' · '+dv+' dev.':''}</div><div style="margin-top:3px">${pagStatus(r)}</div></div>
 <div style="text-align:right"><div style="font-weight:600;font-size:14px;color:var(--g2)">${brl(c.lucro)}</div><div class="small">${isFinite(c.margem)?Math.round(c.margem*100)+'% margem':'lucro do dia'}</div></div>
 <span style="color:var(--mute);font-size:20px;padding-left:2px" aria-hidden="true">›</span></button>`}
// ---------- ROTA
function vRota(){
 if(startForm&&startForm.passada&&!cur?.passada)return vRotaInicio();
 if(rotaHome)return vRotaInicio();
 if(!cur){const a=rotas.find(r=>r.status==='aberta');if(a)cur=JSON.parse(JSON.stringify(a))}
 if(cur)return vRotaAberta();
 return vRotaInicio()}
let OF=null,dicaSem=null;
function ofHoras(r,c){const e=r.etapas||{};let h=(durMin(e.casa?.hora,e.retorno?.hora)-(c.pzMin||0))/60;if(isFinite(h)&&h>0&&h<20)return h;
 if(r.forma==='bloco'){h=durMin(r.bloco?.inicio,r.bloco?.fim)/60;if(isFinite(h)&&h>0)return h}if(dec(r.horasBloco)>0)return dec(r.horasBloco);h=c.tRota/60;return isFinite(h)&&h>0?h:NaN}
function ofBase(lista){const lim=addDias(hoje(),-60);const rec=lista.filter(r=>r.data>=lim);return rec.length>=3?rec:lista}
function ofStats(empId){const fe=rotas.filter(r=>r.status==='fechada'&&r.data);const rows=x=>x.map(r=>{const c=calc(r);const km=c.kmDia>0?c.kmDia:(c.kmRota>0?c.kmRota:NaN);return{r,c,km,h:ofHoras(r,c)}});
 const all=rows(ofBase(fe)),emp=rows(ofBase(fe.filter(r=>r.empresaId===empId)));
 const avg=(L,k)=>{const v=L.map(x=>x[k]).filter(x=>isFinite(x)&&x>0);return v.length?v.reduce((a,b)=>a+b,0)/v.length:NaN};
 const ok=all.filter(x=>isFinite(x.h)&&x.h>0&&isFinite(x.c.lucro));const sh=ok.reduce((a,x)=>a+x.h,0);const med=sh>0?ok.reduce((a,x)=>a+x.c.lucro,0)/sh:NaN;
 const pk=emp.filter(x=>isFinite(x.h)&&x.c.entregues>0);const hPac=pk.length?pk.reduce((a,x)=>a+x.h,0)/pk.reduce((a,x)=>a+x.c.entregues,0):NaN;
 const bl=emp.filter(x=>x.r.forma==='bloco').map(x=>{const e=x.r.etapas||{},pz=x.c.pzMin||0;const b=durMin(x.r.bloco?.inicio,x.r.bloco?.fim)/60;
  const w=(durMin(e.base?.hora||e.carregado?.hora,e.ultima?.hora)-pz)/60,t=(durMin(e.casa?.hora,e.retorno?.hora)-pz)/60;
  return{b,w:b>0&&w>0&&w/b>=0.3&&w/b<=1.5?w:NaN,t:b>0&&t>0&&t<20?t:NaN}}).filter(x=>x.b>0);
 const mean=a=>a.length?a.reduce((p,q)=>p+q,0)/a.length:NaN;
 const rW=mean(bl.filter(x=>isFinite(x.w)).map(x=>x.w/x.b));const desl=mean(bl.filter(x=>isFinite(x.w)&&isFinite(x.t)&&x.t>=x.w&&x.t-x.w<3).map(x=>x.t-x.w));
 const rT=mean(bl.filter(x=>isFinite(x.t)).map(x=>x.t/x.b));const ex0=mean(bl.filter(x=>isFinite(x.t)&&x.t>=x.b&&x.t-x.b<4).map(x=>x.t-x.b));
 const blocoH=hb=>{if(isFinite(rW)){const d=isFinite(desl)?desl:(isFinite(rT)?Math.max(0,rT-rW)*hb:0);return{h:hb*rW+d,txt:fmt1(hb*rW)+' h de entrega ('+Math.round(rW*100)+'% do bloco, pelo seu histórico) + '+fmt1(d)+' h de deslocamento'}}
  if(isFinite(rT))return{h:hb*rT,txt:fmt1(hb*rT)+' h de casa até voltar (média das suas rotas)'};
  if(isFinite(ex0))return{h:hb+ex0,txt:fmt1(hb)+' h de bloco + '+fmt1(ex0)+' h de deslocamento (média)'};return{h:hb,txt:fmt1(hb)+' h de bloco'}};
 const proprio=emp.length>0;const kmMed=proprio&&isFinite(avg(emp,'km'))?avg(emp,'km'):avg(all,'km');
 return{med,kmMed,hMed:proprio?avg(emp,'h'):avg(all,'h'),hPac,proprio,blocoH,n:all.length}}
function ofCalc(){const emp=getEmp(OF.empId);if(!emp)return null;const st=ofStats(emp.id);const dt=OF.dt||hoje();const fu=fuelAt(dt);const ck=fu.preco/fu.consumo;
 let gan=NaN,h=NaN,hEst=false,vu=OF.vu!==''&&OF.vu!=null?dec(OF.vu):valorDia(emp,dt);
 let hTxt='';if(emp.forma==='bloco'){gan=dec(OF.v);const bh=st.blocoH(OF.h);h=bh.h;hTxt=bh.txt}
 else if(emp.forma==='pacote'){const p=num(OF.p);gan=p*vu;h=p>0&&isFinite(st.hPac)?p*st.hPac:st.hMed;hEst=true}
 else{h=dec(OF.hr);gan=h*vu}
 let aux=0;if(emp.auxAtivo){const av=dec(emp.auxValor);aux=emp.auxTipo==='km'?(isFinite(st.kmMed)?st.kmMed:0)*(av||0):(av||0)}
 const g=isFinite(st.kmMed)&&isFinite(ck)?st.kmMed*ck:0;const l=(isFinite(gan)?gan:0)+aux-g;return{emp,st,ck,gan,aux,g,h,hEst,l,lh:h>0?l/h:NaN,vu,hTxt}}
function metaGuia(nr,dt){const S=metaPara('semana');if(!(S>0))return null;const fe=rotas.filter(r=>r.status==='fechada');if(fe.length<10)return null;
 const b0=periodo('semana')[1];const d=dt||hoje();const prox=d>b0;const[pa,pb]=periodo('semana',d);
 const T=prox?{luc:0,n:0}:totais('semana',0);const falta=Math.round((S-T.luc)*100)/100;if(falta<=0)return{batida:true,S,prox,pa,pb};
 const sem=[1,2,3,4].map(k=>{const[a,b]=periodo('semana',refOff('semana',k));return fe.filter(r=>r.data>=a&&r.data<=b).length});const comR=sem.filter(n=>n>0);const media=comR.length?comR.reduce((a,b)=>a+b,0)/comR.length:3;
 const auto=Math.max(1,Math.round(media)-T.n);const rest=nr>0?nr:auto;const lr=falta/rest;
 const lucs=ofBase(fe).map(r=>calc(r).lucro).filter(x=>isFinite(x)&&x>0);const lmed=lucs.length?lucs.reduce((a,b)=>a+b,0)/lucs.length:NaN;
 const proxRota=media>0?S/media:NaN;const muito=isFinite(lmed)&&lr>lmed*2.5;return{S,falta,rest,auto,lr,lmed,muito,proxRota,feitas:T.n,prox,pa,pb}}
function metaNome(G){return G.prox?'Meta da próxima semana':'Meta da semana'}
function metaBox(x){if(!x)return'';const G=metaGuia(OF&&OF.nr,OF&&OF.dt);if(!G)return'';
 if(G.batida)return`<div class="banner g" style="margin:0"><span style="flex:1">Meta da semana batida! O que fizer agora é lucro extra.</span></div>`;
 const ln=(a,b)=>`<div class="row small" style="justify-content:space-between;border-top:1px solid #9FE1CB;padding:5px 0;color:var(--g2)"><span>${a}</span><span>${b}</span></div>`;
 const extra=x.g-x.aux;let tit='';const need=G.lr+extra;
 if(G.muito)tit='falta muito: '+brl(G.lr)+' de lucro por rota';
 else if(x.emp.forma==='bloco')tit='aceite a partir de '+brl(Math.ceil(need));
 else if(isFinite(x.vu)&&x.vu>0){if(x.emp.forma==='pacote')tit='faça pelo menos '+Math.ceil(need/x.vu)+' pacotes';else{const h=Math.ceil(need/x.vu*2)/2;tit='faça pelo menos '+fmt1(h).replace(/,0$/,'')+'h'}}
 else tit='precisa de '+brl(Math.ceil(need))+' de ganho';
 const step=`<div class="row small" style="justify-content:space-between;border-top:1px solid #9FE1CB;padding:3px 0;color:var(--g2)"><span>Rotas na semana</span><span class="row" style="gap:6px"><button class="btn2" data-act="ofNr" data-v="-1" aria-label="Menos uma rota" style="width:32px;min-height:32px;padding:0">−</button><b>${G.rest}</b><button class="btn2" data-act="ofNr" data-v="1" aria-label="Mais uma rota" style="width:32px;min-height:32px;padding:0">+</button></span></div>`;
 const det=OF.exp?ln(G.prox?'Meta da semana ('+dataBR(G.pa).slice(0,5)+' a '+dataBR(G.pb).slice(0,5)+')':'Falta para a meta',brl(G.falta))+`<div class="small" style="padding:8px 0 2px;color:var(--g2)">Quanto a oferta precisa pagar</div>`+ln('Lucro que precisa sobrar',brl(G.lr))+(x.g>0?ln('Mais a gasolina que vai gastar'+(isFinite(x.st.kmMed)?' ('+Math.round(x.st.kmMed)+' km)':''),brl(x.g)):'')+(x.aux>0?ln('Menos o auxílio que a empresa paga',brl(x.aux)):'')+`<div class="row" style="justify-content:space-between;border-top:1.5px solid var(--g2);padding:6px 0 2px;color:var(--g2)"><b>Ganho mínimo da oferta</b><b>${brl(Math.max(0,need))}</b></div>`+(G.muito?`<div class="small" style="padding-top:5px">Aumente as rotas, ou mire na próxima semana: ≈ ${brl(G.proxRota)} por rota.</div>`:''):'';
 return`<div style="background:var(--gbg);border-radius:12px;padding:10px 12px;color:var(--g2)"><button data-act="ofExp" aria-expanded="${OF.exp?'true':'false'}" style="all:unset;cursor:pointer;display:flex;gap:8px;align-items:center;width:100%;padding-bottom:6px"><span style="flex:1;font-size:14px"><b>${metaNome(G)}:</b> ${tit}</span><span aria-hidden="true" style="transform:rotate(${OF.exp?'180':'0'}deg)">⌄</span></button>${step}${det}</div>`}
function ofResHtml(){const x=ofCalc();if(!x)return'';const{st}=x;let bg,c,t;
 if(!(x.gan>0)||!(x.h>0)){bg='var(--bg)';c='var(--mute)';t='Preencha a oferta.'}
 else if(!isFinite(st.med)){bg='var(--bg)';c='var(--ink)';t='Sobra '+brl(x.l)+' ('+brl(x.lh)+'/h). Registre mais rotas para comparar com a sua média.'}
 else if(x.lh>=st.med*1.1){bg='var(--gbg)';c='var(--g2)';t='<b>Vale a pena.</b> Sobra '+brl(x.l)+' ('+brl(x.lh)+'/h), acima da sua média.'}
 else if(x.lh>=st.med*0.9){bg='#FFF4DC';c='#7A5200';t='<b>Na média.</b> Sobra '+brl(x.l)+' ('+brl(x.lh)+'/h).'}
 else{bg='#FCE8E6';c='#8C2B22';t='<b>Abaixo da sua média.</b> Sobra '+brl(Math.max(x.l,0))+' ('+brl(Math.max(x.lh,0))+'/h).'}
 const det=x.gan>0&&x.h>0?'Ganho '+brl(x.gan)+(x.aux>0?' + auxílio '+brl(x.aux):'')+' − gasolina '+brl(x.g)+(isFinite(x.st.kmMed)?' ('+Math.round(x.st.kmMed)+' km em média '+(st.proprio?'nas suas rotas dessa empresa':'nas suas rotas; essa empresa ainda não tem rotas')+')':'')+(x.emp.forma==='bloco'?' · '+x.hTxt:x.hEst?' · '+fmt1(x.h)+' h estimadas pelo seu histórico':''):'';
 const G=x.gan>0?metaGuia(OF&&OF.nr,OF&&OF.dt):null;const qual=G&&G.prox?'da próxima semana':'da semana';const mt=G&&!G.batida&&!G.muito?(x.l>=G.lr?'<div class="small" style="margin-top:6px;color:var(--g2)">✓ Atinge o mínimo para a meta '+qual+'.</div>':'<div class="small" style="margin-top:6px;color:#8C2B22">Abaixo do mínimo para a meta '+qual+': precisa sobrar '+brl(G.lr)+' por rota.</div>'):'';
 return`<div style="border-radius:12px;padding:12px;background:${bg};color:${c}">${t}</div>${mt}<div class="small" style="margin-top:8px">${esc(det)}</div>`}
function ofHLabel(h){const hh=Math.floor(h),mm=Math.round((h-hh)*60);return hh+'h'+(mm?String(mm).padStart(2,'0'):'')}
function ofDiaTxt(d){const w=new Date(d+'T12:00:00').getDay();return DIAS[w]+' '+dataBR(d).slice(0,5)}
function ofSheet(){const emp=getEmp(OF.empId);const ch=(on,act,v,lb)=>`<button class="chip ${on?'on':''}" data-act="${act}" data-v="${esc(v)}">${esc(lb)}</button>`;
 const S=OF.step;const un=emp?(emp.forma==='pacote'?'pacote':'hora'):'';let body='',tit='';
 const err=OF.err?`<div class="small" style="color:#8C2B22">${esc(OF.err)}</div>`:'';
 const cont=(lb)=>`<button class="btn" data-act="ofCont">${lb||'Continuar'}</button>`;
 if(S===1){tit='Para qual empresa é a oferta?';body=`<div class="chips">${empresas.map(e=>ch(e.id===OF.empId,'ofEmp',e.id,e.nome)).join('')}</div>`}
 else if(S===2){tit='Para quando?';const am=addDias(hoje(),1);const qual=OF.outra?'o':OF.dt===hoje()?'h':OF.dt===am?'a':'o';
  const prox=OF.dt>periodo('semana')[1];const vd=emp&&emp.forma!=='bloco'?valorDia(emp,OF.dt):NaN;const fer=emp&&emp.feriadosAtivo&&(emp.feriados||[]).some(f=>f.data===OF.dt);
  const nota=[ofDiaTxt(OF.dt),fer?'feriado':(isDomingo(OF.dt)&&emp&&isFinite(dec(emp.valorDomingo))&&emp.forma!=='bloco'?'tarifa de domingo':''),isFinite(vd)&&(fer||isDomingo(OF.dt))?brl(vd)+' por '+un:'',prox?'conta para a meta da próxima semana':''].filter(Boolean).join(' · ');
  body=`<div class="chips">${ch(qual==='h','ofDt','h','Hoje')}${ch(qual==='a','ofDt','a','Amanhã')}${ch(qual==='o','ofDt','o','Outra data')}</div>${qual==='o'?`<input type="date" data-of="dt" min="${hoje()}" value="${esc(OF.dt)}" aria-label="Data da oferta">`:''}<div class="small">${esc(nota)}</div>${err}`+cont()}
 else if(S===3){if(emp.forma==='bloco'){tit='Quanto tempo de bloco?';body=`<div class="chips">${[...new Set([2,3,3.5,4,4.5,5,6,...(emp.horarios||[]).map(x=>{const[i,f]=String(x).split('-');return Math.round(durMin(i,f)/60*4)/4}),...rotas.filter(r=>r.empresaId===emp.id&&r.bloco).map(r=>Math.round(durMin(r.bloco.inicio,r.bloco.fim)/60*4)/4)].filter(h=>h>0&&h<=12))].sort((x,y)=>x-y).map(h=>ch(OF.h===h,'ofH',h,ofHLabel(h))).join('')}</div>`}
  else if(emp.forma==='pacote'){tit='Quantos pacotes?';body=`<input inputmode="numeric" data-of="p" value="${esc(OF.p)}" placeholder="100" aria-label="Quantos pacotes">${err}${cont()}`}
  else{tit='Quantas horas?';body=`<input inputmode="decimal" data-of="hr" value="${esc(OF.hr)}" placeholder="4" aria-label="Quantas horas">${err}${cont()}`}}
 else if(S===4){if(emp.forma==='bloco'){tit='Qual o valor da oferta?';body=`<label class="f">Valor do bloco de ${ofHLabel(OF.h)} (R$)<input inputmode="decimal" data-of="v" value="${esc(OF.v)}" placeholder="150,00"></label>${err}${cont('Ver resultado')}`}
  else{const vd=valorDia(emp,OF.dt);tit='Valor por '+un;if(OF.vu===''&&isFinite(vd))OF.vu=fmt2(vd);body=`<label class="f">Valor por ${un} (R$)<input inputmode="decimal" data-of="vu" value="${esc(OF.vu)}" placeholder="0,00"></label><div class="small">${isFinite(vd)?'Do seu cadastro para '+ofDiaTxt(OF.dt)+'. Confirme ou mude se a oferta for diferente.':'Sem valor no cadastro: digite o da oferta.'}</div>${err}${cont('Ver resultado')}`}}
 else{const x=ofCalc();const terc=emp.forma==='bloco'?ofHLabel(OF.h):emp.forma==='pacote'?num(OF.p)+' pacotes':fmt1(dec(OF.hr)).replace(/,0$/,'')+'h';const val=emp.forma==='bloco'?brl(dec(OF.v)):brl(x?x.vu:dec(OF.vu))+'/'+un;
  const it=(n,t)=>`<button class="chip" data-act="ofStep" data-v="${n}" aria-label="Editar ${esc(t)}">${esc(t)}</button>`;
  const med=x&&isFinite(x.st.med)?`<div class="small" style="border-top:1px solid var(--line);padding-top:8px">Sua média: <b>${brl(x.st.med)}/h</b> de lucro nas rotas dos últimos 60 dias, todas as empresas.</div>`:'';
  body=`<div class="col" style="gap:6px"><div class="small">Toque para editar</div><div class="chips sm">${it(1,emp.nome)}${it(2,ofDiaTxt(OF.dt))}${it(3,terc)}${it(4,val)}</div></div><div id="ofRes">${ofResHtml()}</div>${metaBox(x)}${med}`}
 const dots=[1,2,3,4].map(i=>`<span style="width:${i===S?18:8}px;height:8px;border-radius:4px;background:${i<=S?'var(--g)':'var(--line)'}"></span>`).join('');
 $('#modal').innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="Calculadora de ofertas"><div class="sheet col"><div class="row" style="justify-content:space-between;align-items:center"><b style="font:600 18px 'Space Grotesk',sans-serif">Calculadora de ofertas</b>${S<5?`<span class="row" style="gap:4px" aria-label="Passo ${S} de 4">${dots}</span>`:''}</div>
 ${S<5?`<div style="font-weight:600">${tit}</div>`:''}${body}
 <div class="row" style="justify-content:space-between">${S>1&&S<5?`<button class="link" data-act="ofVolta">‹ Voltar</button>`:'<span></span>'}<button class="link" data-act="ofFechar">Fechar</button></div></div></div>`;
 const inp=$('#modal input[data-of]:not([type=date])');if(inp&&S>=3)setTimeout(()=>inp.focus(),50)}
function ofValida(){const emp=getEmp(OF.empId);if(!emp)return'Escolha a empresa.';
 if(OF.step===3){if(emp.forma==='pacote'&&!(num(OF.p)>0))return'Digite quantos pacotes.';if(emp.forma!=='pacote'&&emp.forma!=='bloco'&&!(dec(OF.hr)>0))return'Digite quantas horas.'}
 if(OF.step===4){if(emp.forma==='bloco'&&!(dec(OF.v)>0))return'Digite o valor do bloco.';if(emp.forma!=='bloco'&&!(dec(OF.vu)>0))return'Digite o valor por '+(emp.forma==='pacote'?'pacote':'hora')+'.'}
 if(OF.step===2&&!(OF.dt>=hoje()))return'Escolha uma data de hoje em diante.';return''}
function vRotaInicio(){
 if(!empresas.length)return header('Nova rota')+notice()+`<div class="card col"><p style="margin:0">Cadastre primeiro a empresa para quem você faz a rota.</p><a href="#empresa-nova" class="btn" style="display:flex;align-items:center;justify-content:center;text-decoration:none">Cadastrar empresa</a></div>`;
 const s=startForm||(startForm={empresaId:empresas.length===1?empresas[0].id:'',data:hoje(),estacao:'',inicio:'',fim:'',valor:'',modoPacotes:'carregados',valorUnit:'',modo:cfg.modoReg||'simples'});
 const emp=getEmp(s.empresaId);let extra='',extraH='';
 if(emp){
  if(emp.forma==='bloco'){const est=emp.estacoes||[],hor=emp.horarios||[];const d=durMin(s.inicio,s.fim),vh=dec(s.valor)/(d/60);
   extra=`<div class="small">Copie da oferta: estação, horário e valor</div>
   <div class="col" style="gap:6px"><div class="small">Estação de carregamento</div>${chipsSm(est,s.estacao,'sEst','estacao',s._novaEst,'Nova estação (ex.: Base Norte)','sf')}</div>
   <div class="col" style="gap:6px"><div class="small">Horário do bloco</div>${chipsSm(hor,s.inicio&&s.fim?s.inicio+'-'+s.fim:'','sHor','',s._novoHor||!hor.length,'','sf',x=>x.replace('-','–'))}</div>
   ${(s._novoHor||!hor.length)?`<div class="grid2"><label class="f">Início<input type="time" value="${esc(s.inicio)}" data-sf="inicio"></label><label class="f">Fim<input type="time" value="${esc(s.fim)}" data-sf="fim"></label></div>`:''}
   <label class="f">Valor da oferta (R$)<input inputmode="decimal" placeholder="156,00" value="${esc(s.valor)}" data-sf="valor"></label>
   <div class="grid2"><div class="card" style="margin:0;background:var(--soft);border:0;padding:10px"><div class="small">Duração</div><div class="num" id="sDur">${durTxt(d)}</div></div><div class="card" style="margin:0;background:var(--soft);border:0;padding:10px"><div class="small">Valor por hora</div><div class="num" id="sVh">${isFinite(vh)&&vh>0?brl(vh):'—'}</div></div></div>`}
  else{const vd=valorDia(emp,s.data);if(emp.forma==='hora'){const hs=(emp.horasBlocos&&emp.horasBlocos.length?emp.horasBlocos:['6','4','3','2','1']);const hsel=dec(s.horas);const vu=isFinite(vd)?vd:dec(s.valorUnit);
   extraH=`<div class="col" style="gap:6px"><div class="row" style="gap:6px"><span class="small">Pagamento referente a bloco</span>${info('hbloco','pagamento referente a bloco')}</div>${tip('hbloco')}
   <div class="chips sm">${hs.map(x=>`<button class="chip ${s.horas===x&&!s._outraH?'on':''}" data-act="sHoras" data-v="${esc(x)}">${esc(x)}h</button>`).join('')}<button class="chip ${s._outraH?'on':'add'}" data-act="sHorasOutra">+ Outro</button></div>
   ${s._outraH?`<label class="f">Horas do bloco<input inputmode="decimal" value="${esc(s.horas)}" placeholder="5" data-sf="horas"></label>`:''}
   <div class="grid2"><div class="card" style="margin:0;background:var(--soft);border:0;padding:10px"><div class="small">Horas pagas</div><div class="num" id="sHp">${hsel>0?fmt1(hsel)+'h':'—'}</div></div><div class="card" style="margin:0;background:var(--soft);border:0;padding:10px"><div class="small">Valor do bloco</div><div class="num" id="sVb">${hsel>0&&vu>0?brl(hsel*vu):'—'}</div></div></div>
   ${s.horas?'<button class="link" data-act="sHoras" data-v="" style="min-height:28px;align-self:flex-start;padding:0">Tirar bloco</button>':''}</div>`}
   const tipo=emp.feriadosAtivo&&(emp.feriados||[]).some(f=>f.data===s.data)?'feriado':isDomingo(s.data)?'domingo':'seg a sáb';
   extra=`${isFinite(vd)?`<div class="banner g">Valor ${emp.forma==='hora'?'da hora':'por pacote'} (${tipo}): <b>${brl(vd)}</b></div>`:`<label class="f">Valor ${emp.forma==='hora'?'da hora':'por pacote'} (${tipo}) — fica salvo no cadastro<input inputmode="decimal" value="${esc(s.valorUnit)}" data-sf="valorUnit"></label>`}
   ${extraH}`}}
 const ab=rotas.find(r=>r.status==='aberta');
 return header(s.passada?'Rota já feita':'Nova rota')+notice()+(s.passada?'':(()=>{const nf=rotas.filter(r=>r.status==='fechada').length;return nf>=10?`<button class="btn2" data-act="ofAbrir" style="width:100%;margin-top:10px;border:1.5px solid var(--g);color:var(--g2);font-weight:600">Calculadora de ofertas</button>`:`<div class="small" style="margin-top:10px;text-align:center">A Calculadora de ofertas fica disponível depois de 10 rotas registradas (falta${10-nf>1?'m':''} ${10-nf}).</div>`})())+(!s.passada?rotas.filter(r=>r.status==='aberta').map(r=>`<button class="banner g" data-act="rotaCont" data-id="${esc(r.id)}" style="width:100%;border:0;margin-top:10px;font:inherit;text-align:left"><span style="flex:1">Rota ${esc(r.empresaNome)} de ${esc(dataBR(r.data).slice(0,5))} em andamento</span><b>Continuar</b></button>`).join(''):'')+`<div class="card col">
 <div class="small">Empresa</div><div class="chips">${empresas.map(e=>`<button class="chip ${s.empresaId===e.id?'on':''}" data-act="sEmp" data-v="${esc(e.id)}">${esc(e.nome)}</button>`).join('')}</div>
 <label class="f">Data<input type="date" value="${esc(s.data)}" data-sf="data" data-rerender="1"></label>
 ${extra}${modoHtml(s.modo)}${(()=>{const ag=rotas.find(r=>r.status==='agendada'&&r.empresaId===s.empresaId&&r.data===s.data);return ag?`<div class="banner a">Há um bloco agendado para ${s.data===hoje()?'hoje':esc(dataBR(s.data).slice(0,5))}${ag.bloco?': '+esc(ag.bloco.inicio+'–'+ag.bloco.fim)+' · '+brl(dec(ag.bloco.valor)):''}.${s.data<=hoje()?` <button class="link" data-act="agStart" data-id="${esc(ag.id)}">Usar agendamento</button>`:''}</div>`:''})()}<div id="sErr" class="err"></div>
 ${s.data<hoje()?`<div class="banner g">Rota de outro dia: você preenche tudo de uma vez, com os horários que anotou.</div>`:''}
 ${s.data>hoje()?`<div class="banner g">Rota para um dia futuro: fica agendada e aparece no Início. No dia, é só tocar em Começar.</div>`:''}
 <button class="btn" data-act="iniciar">${s.data<hoje()?'Preencher rota já feita':s.data>hoje()?'Agendar':'Começar rota'}</button>
 ${startForm&&startForm.passada?`<button class="link" data-act="cancelPass" style="align-self:center">Cancelar</button>`:''}</div>${agendHtml(rotas.find(r=>r.status==='aberta'))}<p class="small">Blocos agendados não entram nos cálculos até a rota ser registrada.</p>`}
function modoHtml(sel){const m=sel==='detalhado'?'detalhado':'simples';return`<div class="col" style="gap:6px"><div class="small">Como registrar</div><div class="chips sm"><button class="chip ${m==='simples'?'on':''}" data-act="modoRota" data-v="simples">Simplificado</button><button class="chip ${m==='detalhado'?'on':''}" data-act="modoRota" data-v="detalhado">Detalhado</button></div><div class="small">${m==='simples'?'3 etapas: saída de casa, pacotes (carregados e devolvidos) e chegada em casa.':'Todas as etapas: casa, base, carregado, última entrega e retorno.'}</div></div>`}
function regOrdem(empId,lista){const n={},u={};rotas.forEach(r=>{if(r.empresaId!==empId)return;const g=(r.etapas?.carregado?.regiao||'').trim().toLowerCase();if(!g)return;n[g]=(n[g]||0)+1;if(!u[g]||r.data>u[g])u[g]=r.data});
 return[...lista].sort((a,b)=>{const x=a.toLowerCase(),y=b.toLowerCase();return(n[y]||0)-(n[x]||0)||String(u[y]||'').localeCompare(String(u[x]||''))||a.localeCompare(b)})}
function chipsSm(lista,sel,act,field,showInput,ph,kind,lab){const MAX=act==='regPick'?6:8;const exp=chipExp[act];let vis=exp?lista:lista.slice(0,MAX);if(!exp&&sel&&lista.includes(sel)&&!vis.includes(sel))vis=[...vis.slice(0,MAX-1),sel];
 const inp=showInput&&ph?(kind==='sf'?`<input value="${lista.includes(sel)?'':esc(sel)}" placeholder="${esc(ph)}" data-sf="${field}" style="height:40px">`:`<input value="${lista.includes(sel)?'':esc(sel)}" placeholder="${esc(ph)}" data-ef="carregado.regiao" data-live="1" style="height:40px" autocomplete="off">`):'';
 return`<div class="chips sm">${vis.map(x=>`<button class="chip ${x===sel?'on':''}" data-act="${act}" data-v="${esc(x)}">${esc(lab?lab(x):x)}</button>`).join('')}${lista.length>MAX?(exp?`<button class="chip add" data-act="chipMais" data-v="${act}">Mostrar menos</button>`:`<button class="chip add" data-act="chipMais" data-v="${act}">+${lista.length-vis.length} mais</button>`):''}${lista.length?`<button class="chip add" data-act="chipNovo" data-v="${act}">+ ${act==='sHor'?'Outro horário':'Nova'}</button>`:''}</div>${inp}`}
let chipExp={};
function horaHtml(k,e,pass){if(pass||e.horaEdit)return`<label class="f"><span class="row" style="min-height:22px">Hora</span><input type="time" value="${esc(e.hora??'')}" data-ef="${k}.hora"></label>`;
 return`<div class="f" style="font-size:12px;color:var(--mute);display:flex;flex-direction:column;gap:4px"><span class="row" style="min-height:22px">Hora</span><button type="button" class="btn2" data-act="horaEdit" data-k="${k}" aria-label="Mudar a hora" style="height:44px;width:100%;text-align:left;display:flex;align-items:center;gap:6px"><b style="color:var(--ink);flex:1">${e.hora&&(e.ok||e.horaEdit)?esc(e.hora):'Agora'}</b><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="color:var(--mute)"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button></div>`}
function stepHtml(k,label,i){const e=cur.etapas[k]=cur.etapas[k]||{};const first=ET(cur).findIndex(([x])=>!cur.etapas[x]?.ok&&!cur.etapas[x]?.pulado);const pass=!!cur.passada;const isCur=pass||edit===k||(edit==null&&i===first);
 const st=e.ok?'ok':isCur?'cur':'off';
 let resumo=[];if(e.hora)resumo.push(e.hora);if(e.km)resumo.push('km '+e.km);if(k==='carregado'){if(e.pacotes)resumo.push(e.pacotes+' pct.');if(e.regiao)resumo.push(e.regiao)}if(k==='ultima'&&e.devolvidos)resumo.push(e.devolvidos+' dev.');if(k==='pacotes'){resumo=[];if(e.carregados)resumo.push(e.carregados+' carreg.');resumo.push((e.devolvidos||0)+' dev.')}if(k==='base'&&isFinite(numKm(e.km)-numKm(cur.etapas.casa?.km)))resumo.push('ida: '+(numKm(e.km)-numKm(cur.etapas.casa?.km))+' km');
 if(!isCur)return`<div class="step"><div class="dot ${st}">${e.ok?'✓':i+1}</div><div style="flex:1"><div style="font-weight:600;font-size:14px;${e.ok?'':'color:var(--mute)'}">${label}</div><div class="small">${e.ok?esc(resumo.join(' · ')):(e.pulado?'Para preencher depois':'Pendente')}</div></div>${(e.ok||e.pulado||i<first)&&!travada(cur)?`<button class="link" data-act="corrigir" data-k="${k}">${e.ok?'Corrigir':'Preencher'}</button>`:''}</div>`;
 const emp=getEmp(cur.empresaId)||{};const f=(fk,lab,ph,ex='')=>`<label class="f">${lab}<input ${ex} value="${esc(e[fk]??'')}" placeholder="${esc(ph||'')}" data-ef="${k}.${fk}"></label>`;
 let body=`<div class="grid2">${f('km','<span class="row" style="gap:6px">Km no painel '+info('km','km')+'</span>','87.579','inputmode="numeric"')}${horaHtml(k,e,pass)}</div>${tip('km')}`;
 if(k==='carregado'){
  const pk=cur.modoPacotes!=='entregues'?`<label class="f"><span class="row" style="gap:6px">Pct. carreg. ${info('pctc','Pct. carreg.')}</span><input inputmode="numeric" value="${esc(e.pacotes??'')}" data-ef="carregado.pacotes"></label>${tip('pctc')}`:'';
  let reg;if(emp.regiaoTipo==='fixa'&&emp.regiaoFixa&&!cur.editRegiao){if(!e.regiao)e.regiao=emp.regiaoFixa;
   reg=`<div class="f" style="font-size:12px;color:var(--mute)">Região<div class="row" style="height:44px;border-radius:10px;border:1px solid var(--g);background:var(--gbg);padding:0 10px;gap:6px"><span style="flex:1;color:var(--g2);font-weight:600">${esc(e.regiao)}</span><button class="link" data-act="regOk">${e.regiaoOk?'✓ Confirmada':'Confirmar'}</button><button class="link" style="color:var(--mute)" data-act="regEdit">Editar</button></div></div>`}
  else{const lista=(emp.regioes||[]);const q=(e.regiao||'').trim().toLowerCase();const sug=lista.filter(x=>!q||x.toLowerCase().includes(q)).slice(0,6);const nova=q&&!lista.some(x=>x.toLowerCase()===q);
   reg=`<div class="col" style="gap:6px"><div class="small">Região${lista.length>6?' · as mais usadas primeiro':''}</div>${chipsSm(regOrdem(cur.empresaId,lista),e.regiao||'','regPick','',cur._novaReg||!lista.length||(e.regiao&&!lista.includes(e.regiao)),'Nova região','ef')}<div id="regSug" class="small">${nova?`“${esc(e.regiao)}” será adicionada às regiões da empresa`:''}</div></div>`}
  const kb=cur.etapas.base?.km;const kmLine=cur.kmCarrEdit?f('km','Km no painel','','inputmode="numeric"'):`<div class="row small" style="min-height:32px">Km: ${kb?'igual ao da base ('+esc(kb)+')':'o mesmo da chegada na base'}<button class="link" data-act="kmCarrEdit">Mudar</button></div>`;
  body=`<div class="grid2">${f('pacotes','<span class="row" style="gap:6px">Pct. carreg. '+info('pctc','Pct. carreg.')+'</span>','','inputmode="numeric"')}${horaHtml(k,e,pass)}</div>${tip('pctc')}${cur.modoPacotes==='entregues'?'':''}${kmLine}${reg}`;if(cur.modoPacotes==='entregues')body=body.replace(/<label class="f"><span class="row" style="gap:6px">Pct\. carreg\.[\s\S]*?<\/label>/,'<span></span>')}
 if(k==='pacotes'){body=`<div class="grid2"><label class="f"><span class="row" style="gap:6px">Pct. carreg. ${info('pctc','Pct. carreg.')}</span><input inputmode="numeric" value="${esc(e.carregados??'')}" data-ef="pacotes.carregados" data-live="1"></label><label class="f"><span class="row" style="gap:6px">Pct. dev. ${info('pctd','Pct. dev.')}</span><input inputmode="numeric" value="${esc(e.devolvidos??'')}" placeholder="0" data-ef="pacotes.devolvidos" data-live="1"></label></div><div id="entBar">${entBar()}</div>${cur.forma==='pacote'?`<div class="row small" style="gap:6px;color:#633806">Vai tentar entregar de novo em outro dia? ${info('tentativa','nova tentativa')}</div>`:''}`}
 if(k==='retorno'&&cur.modo==='simples'){
  if(cur.forma==='hora'){const t=durMin(cur.etapas.casa?.hora,e.hora);body+=horasDe(cur)>0?`<div class="small">Horas pagas: bloco de ${fmt1(horasDe(cur))}h.</div>`:`<div class="small">Horas pagas: da saída de casa até a chegada${isFinite(t)&&t>0?' ('+durTxt(t)+')':''}.</div>`}}
 if(k==='ultima'){
  if(cur.modoPacotes==='entregues')body+=`<label class="f">Pacotes entregues<input inputmode="numeric" value="${esc(cur.entregues??'')}" data-rf="entregues"></label>`;
  else body+=`<label class="f"><span class="row" style="gap:6px">Pct. dev. ${info('pctd','Pct. dev.')}</span><input inputmode="numeric" value="${esc(e.devolvidos??'')}" data-ef="ultima.devolvidos" data-live="1"></label>${tip('pctd')}${cur.forma==='pacote'?`<div class="row small" style="gap:6px;color:#633806">Vai tentar entregar de novo em outro dia? ${info('tentativa','nova tentativa')}</div>`:''}<div id="entBar">${entBar()}</div>`}
 return`<div class="step"><div class="dot cur">${i+1}</div><div class="col" style="flex:1">${'<div style="font-weight:600;font-size:15px">'+label+'</div>'}${body}${pass?'':`<div id="stErr" class="err"></div>
 <div class="row" style="gap:8px"><button class="btn" data-act="registrar" data-k="${k}" style="height:36px;font-size:13px;flex:1;width:auto;padding:0 10px">${e.ok?'Salvar correção':'Registrar'}</button>${!e.ok&&!(cur.status==='rascunho'&&k==='casa')?`<button class="btn2" data-act="pular" data-k="${k}" style="min-height:36px;height:36px;font-size:13px;flex:1;padding:0 10px">Preencher depois</button>`:''}</div>`}</div></div>`}
function entBar(){const c=calc(cur);if(!(c.carreg>0))return'';const p=Math.max(0,Math.min(1,c.pctEnt));
 return`<div class="small" style="margin-bottom:4px">${c.entregues} entregues de ${c.carreg} · ${Math.round(p*100)}% de entrega</div><div class="bar"><div style="width:${(p*100).toFixed(1)}%;background:var(--g)"></div><div style="width:${((1-p)*100).toFixed(1)}%;background:var(--r)"></div></div>`}
let rvDados=false;
function vRotaAberta(){
 const emp=getEmp(cur.empresaId);const c=calc(cur);const done=ET(cur).every(([k])=>cur.etapas[k]?.ok);
 const sub=cur.forma==='bloco'?`Bloco ${esc((cur.bloco?.inicio||'')+'–'+(cur.bloco?.fim||''))} · ${esc(cur.bloco?.estacao||'')} · ${brl(dec(cur.bloco?.valor))}`:cur.forma==='pacote'?`Por pacote · ${brl(dec(cur.valorUnit))}`:horasDe(cur)>0?`${esc(cur.servico||'Rota')} · bloco ${fmt1(horasDe(cur))}h · ${brl(dec(cur.valorUnit))}/h`:`Por hora · ${brl(dec(cur.valorUnit))}`;
 if(cur.status==='fechada'&&!cur.passada){const tv=travada(cur);
  return header(esc(cur.empresaNome)+' · '+esc(dataBR(cur.data).slice(0,5)),rvDe||'rotas')+`<div id="savestate" style="min-height:4px"></div>${notice()}
  ${resumoHtml(c,`<button class="btn2" data-act="rvDados" aria-expanded="${rvDados}" style="width:auto;min-height:38px;padding:0 14px;border:1.5px solid var(--g);color:var(--g2);font-weight:600">${rvDados?'Fechar ▴':(tv?'Ver dados':'Corrigir rota')}</button>`)}
  ${rvDados?`${tv?`<div class="banner a" style="margin-top:10px">Rota paga: só para conferir, não dá para alterar.</div>`:''}<div class="card row"><div style="flex:1"><div style="font-weight:600">${esc(cur.empresaNome)}</div><div class="small">${sub}</div></div><label class="f" style="width:150px">Data<input type="date" value="${esc(cur.data)}" data-rf="data" ${tv?'disabled':''}></label></div>
  <div class="card" style="padding:2px 14px">${ET(cur).map(([k,l],i)=>stepHtml(k,l,i)).join('')}</div>${pausaHtml()}`:''}
  ${!tv&&!rvDados&&cur.data===hoje()&&vrFim(cur)?`<button class="btn2" data-act="voltarRota" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>Voltar à rota</button><div class="small" style="text-align:center;margin-top:4px">Para entregas de retorno de clientes, depois de concluir</div>`:''}
  ${juntarHtml()}<div class="row" style="justify-content:center;margin-top:14px;gap:16px">${tv?'':`<button class="link" style="color:var(--r)" data-act="excluirRota">Excluir esta rota</button>`}</div>`}
 return (cur.status==='fechada'?header('Rota de '+esc(dataBR(cur.data)),rvDe||'rotas'):`<div class="row" style="margin-bottom:4px"><button class="btn2" data-act="rotaHome" aria-label="Voltar para Rotas" style="width:44px;display:flex;align-items:center;justify-content:center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><h1 style="flex:1">${cur.passada?'Rota de '+esc(dataBR(cur.data)):'Rota de hoje'}</h1></div>`)+`<div id="savestate" style="min-height:18px">${cur.status==='rascunho'?'<span class="small">A rota começa quando você registrar o km de saída de casa.</span>':''}</div>${notice()}
 <div class="card row"><div style="width:40px;height:40px;border-radius:10px;background:var(--gbg);color:var(--g2);display:flex;align-items:center;justify-content:center;font-weight:600;font-size:13px">${esc((cur.empresaNome||'?').slice(0,2).toUpperCase())}</div><div style="flex:1"><div style="font-weight:600">${esc(cur.empresaNome)}</div><div class="small">${sub}</div></div><label class="f" style="width:150px">Data<input type="date" value="${esc(cur.data)}" data-rf="data" ${travada(cur)?'disabled':''}></label></div>
 ${travada(cur)?`<div class="banner g" style="margin-top:10px">Rota paga: o ciclo fechou e o pagamento foi recebido, então ela não pode mais ser alterada nem excluída.${pagMap()[cur.id]&&pagMap()[cur.id].pagto.slice(0,7)===hoje().slice(0,7)?' Se marcou como pago por engano, toque em “Desfazer” em Pagamentos (só vale para pagamentos deste mês).':''}</div>`:''}
 ${cur.status!=='fechada'&&!['base','carregado','ultima','retorno','pacotes'].some(x=>cur.etapas[x]?.ok)?`<div class="card">${modoHtml(cur.modo)}</div>`:''}${pzTopo()?pausaHtml():''}<div class="card" style="padding:2px 14px">${ET(cur).map(([k,l],i)=>stepHtml(k,l,i)).join('')}</div>${pzTopo()?'':pausaHtml()}
 ${cur.passada?`<div id="passErr" class="err" style="margin-top:10px"></div><button class="btn" style="margin-top:10px" data-act="salvarPass">Salvar rota</button><div id="passRes">${resumoHtml(c).replace(/<button[\s\S]*?<\/button>/,'')}</div>`:(done||cur.status==='fechada')?resumoHtml(c):(()=>{const pend=ET(cur).filter(([x])=>cur.etapas[x]?.pulado&&!cur.etapas[x]?.ok);const resto=ET(cur).some(([x])=>!cur.etapas[x]?.ok&&!cur.etapas[x]?.pulado);return pend.length&&!resto?`<div class="banner a" style="margin-top:12px">Falta completar: ${esc(pend.map(p=>p[1]).join(', '))}. Toque em “Preencher” na etapa para concluir a rota.</div>`:`<div class="row small" style="justify-content:center;gap:6px;margin-top:8px">Esqueceu algum momento? ${info('depois','preencher depois')}</div>`})()}
 ${juntarHtml()}<div class="row" style="justify-content:center;margin-top:14px;gap:16px">${cur.status==='aberta'&&!cur.passada?`<button class="link" data-act="novaPass">Registrar rota de outro dia</button>`:''}${travada(cur)?'':`<button class="link" style="color:var(--r)" data-act="excluirRota">Excluir esta rota</button>`}</div>`}
function pzTopo(){return !!pausaAberta(cur)||(!cur.passada&&cur.status==='aberta'&&pzEmRota()&&!travada(cur))}
function pzEmRota(){return cur.modo==='simples'?(cur.etapas.casa?.ok&&!cur.etapas.retorno?.ok):(cur.etapas.carregado?.ok&&!cur.etapas.ultima?.ok)}
function pausaHtml(){const ps=cur.pausas||[];const ed=!travada(cur);const live=!cur.passada&&cur.status==='aberta';const ab=pausaAberta(cur);
 if(!ps.length&&!(live&&pzEmRota())&&!cur.passada&&!(pzForm&&pzForm.full))return'';
 const inp=(f,lab,ph,t)=>`<label class="f">${lab}<input ${t==='time'?'type="time"':'inputmode="numeric"'} value="${esc(pzForm?.[f]??'')}" placeholder="${esc(ph||'')}" data-pz="${f}"></label>`;
 const lista=ps.filter(p=>p.horaVolta).map((p,i)=>{const d=durMin(p.hora,p.horaVolta),k=numKm(p.kmVolta)-numKm(p.km);return`<div class="row small" style="gap:10px;padding:6px 0;border-bottom:1px solid var(--line)"><span style="flex:1;color:var(--ink)"><b>${esc(p.hora)} → ${esc(p.horaVolta)}</b> · ${durTxt(d)}<span class="small" style="display:block">km ${esc(p.km||'—')} → ${esc(p.kmVolta||'—')}${k>0?' · '+k+' km pessoais':' · km entra na rota'}</span></span>${ed?`<button class="link" data-act="pzEdit" data-i="${ps.indexOf(p)}" style="color:var(--g2);font-weight:600">Editar</button><button class="link" data-act="pzDel" data-i="${ps.indexOf(p)}" style="color:var(--r)">Remover</button>`:''}</div>`}).join('')+(ab?`<div class="row small" style="gap:10px;padding:6px 0;border-bottom:1px solid var(--line)"><span style="flex:1;color:var(--ink)"><b>${esc(ab.hora)} → em andamento</b><span class="small" style="display:block">km ${esc(ab.km||'—')} ao pausar</span></span>${ed?`<button class="link" data-act="pzEdit" data-i="${ps.indexOf(ab)}" style="color:var(--g2);font-weight:600">Editar</button><button class="link" data-act="pzDel" data-i="${ps.indexOf(ab)}" style="color:var(--r)">Remover</button>`:''}</div>`:'');
 let corpo='';
 if(pzForm&&pzForm.idx>=0&&ed){const o=pzForm.aberta;corpo=`<b style="font-size:14px">Editar pausa</b><div class="grid2">${inp('km','Km ao pausar','')}${inp('hora','Hora ao pausar','','time')}</div>${o?'':`<div class="grid2">${inp('kmVolta','Km ao retomar','')}${inp('horaVolta','Hora ao retomar','','time')}</div>`}<div id="pzErr" class="err"></div><div class="row" style="gap:8px"><button class="btn" data-act="pzSalvar" style="flex:1;width:auto">Salvar pausa</button><button class="btn2" data-act="pzCancel" style="flex:1">Cancelar</button></div>`}
 else if(ab&&ed){corpo=`<div class="banner a row" style="margin:0;gap:6px"><span style="flex:1">Rota pausada desde ${esc(ab.hora)} (km ${esc(ab.km)}).</span>${info('pausa','pausar rota')}</div><div class="grid2">${inp('kmVolta','Km ao retomar',ab.km)}${inp('horaVolta','Hora (vazio = agora)','','time')}</div><div id="pzErr" class="err"></div><button class="btn" data-act="pzRetomar">Retomar rota</button>`}
 else if(pzForm&&ed){corpo=pzForm.full?`<div class="grid2">${inp('km','Km ao pausar','')}${inp('hora','Hora da pausa','','time')}</div><div class="grid2">${inp('kmVolta','Km ao retomar','')}${inp('horaVolta','Hora da volta','','time')}</div>`:`<div class="grid2">${inp('km','Km no painel','87.579')}${inp('hora','Hora','','time')}</div><div class="row small" style="gap:6px">Onde tocar faz diferença no km ${info('pausa','pausar rota')}</div>`;
  corpo+=`<div id="pzErr" class="err"></div><div class="row" style="gap:8px"><button class="btn" data-act="pzSalvar" style="flex:1;width:auto">${pzForm.full?'Salvar pausa':'Pausar agora'}</button><button class="btn2" data-act="pzCancel" style="flex:1">Cancelar</button></div>`}
 else if(ed&&live&&pzEmRota())corpo=`<div class="row" style="gap:8px"><button class="btn" data-act="pzNova" style="flex:1;width:auto;background:#FAEEDA;color:#633806;border:1.5px solid #EF9F27;display:flex;align-items:center;justify-content:center;gap:8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>Pausar rota</button>${info('pausa','pausar rota')}</div>`;
 else if(ed&&(cur.passada||cur.status==='fechada'))corpo=`<button class="link" data-act="pzNova" data-full="1" style="align-self:flex-start;padding:0">+ Adicionar pausa</button>`;
 if(!lista&&!corpo)return'';
 return`<div class="card col" style="gap:8px">${lista?`<b style="font-size:14px">Pausas</b>${lista}`:''}${corpo}</div>`}
function juntarCands(){if(!cur||cur.status!=='fechada'||cur.passada||travada(cur)||cur.forma==='bloco')return[];return rotas.filter(x=>x.id!==cur.id&&x.status==='fechada'&&x.data===cur.data&&x.empresaId===cur.empresaId&&!travada(x)&&(x.modo==='simples')===(cur.modo==='simples')&&(x.modoPacotes==='entregues')===(cur.modoPacotes==='entregues'))}
const hIni0=r=>r.etapas?.casa?.hora||r.etapas?.base?.hora||'';
function juntarRotas(a0,b0){const[A,B]=[a0,b0].sort((x,y)=>(x.data+hIni0(x)).localeCompare(y.data+hIni0(y)));const a=JSON.parse(JSON.stringify(A)),b=JSON.parse(JSON.stringify(B));const m=a;const simp=a.modo==='simples';
 const ea=a.etapas||{},eb=b.etapas||{};const fimA=ea.retorno?.km?ea.retorno:ea.ultima||{};const iniB=eb.casa?.km?eb.casa:eb.base||{};
 m.etapas=simp?{casa:ea.casa,pacotes:{...(ea.pacotes||{})},retorno:eb.retorno}:{casa:ea.casa,base:ea.base,carregado:{...(ea.carregado||{})},ultima:{...(eb.ultima||{})},retorno:eb.retorno};
 const rb=eb.carregado?.regiao,ra=ea.carregado?.regiao;if(!simp&&rb&&ra&&rb.trim().toLowerCase()!==ra.trim().toLowerCase())m.etapas.carregado.regiao=ra+' / '+rb;else if(!simp&&rb&&!ra)m.etapas.carregado.regiao=rb;
 if(!simp&&a.modoPacotes!=='entregues'){const sm=(x,y)=>{const u=num(x),v=num(y);return isFinite(u)||isFinite(v)?String((isFinite(u)?u:0)+(isFinite(v)?v:0)):''};const cp=sm(ea.carregado?.pacotes,eb.carregado?.pacotes);if(cp!=='')m.etapas.carregado.pacotes=cp;const dv=sm(ea.ultima?.devolvidos,eb.ultima?.devolvidos);if(dv!=='')m.etapas.ultima.devolvidos=dv}
 if(simp){const sm=(x,y)=>{const u=num(x),v=num(y);return isFinite(u)||isFinite(v)?String((isFinite(u)?u:0)+(isFinite(v)?v:0)):''};const cp=sm(ea.pacotes?.carregados,eb.pacotes?.carregados),dv=sm(ea.pacotes?.devolvidos,eb.pacotes?.devolvidos);if(cp!==''){m.etapas.pacotes.carregados=cp;m.etapas.pacotes.ok=true}if(dv!=='')m.etapas.pacotes.devolvidos=dv}
 if(simp||a.modoPacotes==='entregues'){const s=(num(a.entregues)||0)+(num(b.entregues)||0);if(isFinite(num(a.entregues))||isFinite(num(b.entregues)))m.entregues=String(s)}
 m.pausas=[...(a.pausas||[]),{km:fimA.km||'',hora:fimA.hora||'',kmVolta:iniB.km||'',horaVolta:iniB.hora||''},...(b.pausas||[])];
 const sumF=f=>{if((a[f]==null||a[f]==='')&&(b[f]==null||b[f]===''))return;const v=x=>x[f]!=null&&x[f]!==''?dec(x[f]):(f==='ganhoFixo'?calc(x).ganho:calc(x).aux);m[f]=String(Math.round(((v(A)||0)+(v(B)||0))*100)/100).replace('.',',')};sumF('ganhoFixo');sumF('auxFixo');
 if(dec(a.horasBloco)>0&&dec(b.horasBloco)>0)m.horasBloco=String(dec(a.horasBloco)+dec(b.horasBloco)).replace('.',',');
 return{m,apaga:b.id,outra:B}}
function juntarHtml(){const cs=juntarCands();if(!cs.length)return'';
 if(!jnOpen)return`<button class="btn2" data-act="jnAbrir" style="width:100%;margin-top:12px">Juntar com outra rota do mesmo dia</button>`;
 const op=cs.map(x=>{const c=calc(x);const e=x.etapas||{};return`<button class="op ${jnSel===x.id?'on':''}" data-act="jnSel" data-v="${esc(x.id)}" style="display:flex;width:100%;text-align:left;gap:10px;align-items:center;border:${jnSel===x.id?'2px solid var(--g)':'1px solid var(--line2)'};background:${jnSel===x.id?'var(--gbg)':'none'};border-radius:10px;padding:10px;margin-bottom:6px;font:inherit;color:var(--ink);cursor:pointer"><span style="flex:1"><b style="font-size:14px">${esc(hIni0(x)||'?')} às ${esc(e.retorno?.hora||e.ultima?.hora||'?')}</b><span class="small" style="display:block">${esc(e.carregado?.regiao||'')}${isFinite(c.carreg)?' · '+c.carreg+' pacotes':''}${isFinite(c.kmDia)?' · '+c.kmDia+' km':''}</span></span>${jnSel===x.id?'✓':''}</button>`}).join('');
 let prev='';const o=cs.find(x=>x.id===jnSel);
 if(o){const{m,outra}=juntarRotas(cur,o);const c=calc(m);const pz=m.pausas.filter(p=>p.horaVolta);
  prev=`<div style="background:var(--soft);border-radius:10px;padding:10px" class="col"><div class="row" style="gap:6px"><b style="font-size:14px">Como vai ficar</b>${info('juntar','juntar rotas')}</div>
  <div class="small">Começo: ${esc(hIni0(m))}${m.etapas.casa?.km?' · km '+esc(m.etapas.casa.km):''} · fim: ${esc(m.etapas.retorno?.hora||m.etapas.ultima?.hora||'—')}${m.etapas.retorno?.km?' · km '+esc(m.etapas.retorno.km):''}</div>
  ${pz.map(p=>`<div class="small">Pausa ${esc(p.hora)}–${esc(p.horaVolta)} · ${durTxt(durMin(p.hora,p.horaVolta))}</div>`).join('')}
  <div class="grid2 small">${isFinite(c.carreg)?`<span>Pacotes: <b style="color:var(--ink)">${c.carreg} carreg. · ${c.entregues} entregues</b></span>`:isFinite(c.entregues)?`<span>Entregues: <b style="color:var(--ink)">${c.entregues}</b></span>`:''}<span>Tempo: <b style="color:var(--ink)">${durTxt(c.tRota)} (sem a pausa)</b></span><span>Km do dia: <b style="color:var(--ink)">${isFinite(c.kmDia)?c.kmDia:'—'}</b></span><span>Lucro: <b style="color:var(--g2)">${brl(c.lucro)}</b></span></div>
  <div class="small">A rota das ${esc(hIni0(outra)||'?')} será apagada.</div>
  <button class="btn" data-act="jnOk">Juntar rotas</button></div>`}
 return`<div class="card col" style="margin-top:12px;gap:8px"><b style="font-size:14px">Juntar com outra rota do mesmo dia</b>${op}${prev}<button class="link" data-act="jnFechar" style="align-self:center">Cancelar</button></div>`}
function resumoHtml(c,btn){return`<div class="card col"><div class="row" style="gap:8px"><h2 style="margin:0;flex:1">Resultado do dia</h2>${btn||''}</div>
 <div class="row" style="align-items:baseline;gap:10px"><span class="num big" style="color:var(--g2)">${brl(c.lucro)}</span>${isFinite(c.margem)?`<span class="tag g" style="font-size:13px">${Math.round(c.margem*100)}% de margem</span>`:''}</div>
 <div class="grid2 small"><span>Ganho: <b style="color:var(--ink)">${brl(c.ganho)}</b></span>${c.aux?`<span>Auxílio: <b style="color:var(--ink)">${brl(c.aux)}</b></span>`:''}<span>Combustível: <b style="color:var(--ink)">${brl(c.comb)}</b></span><span>Km do dia: <b style="color:var(--ink)">${isFinite(c.kmDia)?c.kmDia:'—'}</b></span>${isFinite(c.kmRota)?`<span>Km da rota: <b style="color:var(--ink)">${c.kmRota}</b></span>`:''}<span>${cur&&cur.modo==='simples'?'Tempo do dia':'Tempo da rota'}: <b style="color:var(--ink)">${durTxt(c.tRota)}</b></span>${isFinite(c.pctEnt)?`<span>Entrega: <b style="color:var(--ink)">${Math.round(c.pctEnt*100)}%</b></span>`:''}${c.pzN?`<span>Pausa${c.pzN>1?'s':''}: <b style="color:var(--ink)">${durTxt(c.pzMin)}${c.pzKm?' · '+c.pzKm+' km pessoais':''}</b></span>`:''}</div>
 ${(()=>{if(!cur||(cur.auxFixo!=null&&cur.auxFixo!=='')||!(cur.auxilio?.ativo&&cur.auxilio.tipo==='km'))return'';const em=getEmp(cur.empresaId);const ap=em?.auxAprendido;return ap&&isFinite(dec(cur.auxilio.valor))?`<div class="small">Auxílio estimado com ${brl(dec(cur.auxilio.valor))}/km, aprendido no pagamento de ${esc(dataBR(ap.em).slice(0,5))}. Vira o valor real quando o pagamento cair.</div>`:''})()}
 ${(()=>{const fu=fuelAt(cur.data);const M=modoV(cur.data),U=UN(M);if(M.zero)return'<div class="small">Bicicleta comum: sem custo de combustível.</div>';return`<div class="small">${M.ele?'Energia':'Combustível'} calculad${M.ele?'a':'o'} com ${fmt1(fu.consumo)} ${U.cons} e ${brl(fu.preco)}/${M.ele?'kWh':'litro'} (${fu.fonte==='abast'?'d'+(M.ele?'as suas recargas':'os seus abastecimentos'):M.bike?'valor de Ajustes':'valor de Ajustes, até você registrar '+U.regs}).</div>`})()}
 ${cur.status!=='fechada'?`<button class="btn" data-act="concluir">Concluir rota</button>`:''}</div>`}
// ---------- HISTÓRICO
let voltaY=null,rvDe='rotas',lixeira=[],toastT=null;
const LIX_DIAS=30,lixRest=r=>Math.max(0,LIX_DIAS-Math.floor((Date.now()-(r.excluidaEm||0))/864e5));
function lixPurga(){lixeira.filter(r=>lixRest(r)<=0).forEach(r=>del(rotaRef(r.id)))}
function toast(txt,act,id){clearTimeout(toastT);let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.innerHTML=`<span style="flex:1">${esc(txt)}</span>${act?`<button class="link" data-act="${act}" data-id="${esc(id||'')}" style="color:#9FE1CB;font-weight:600;padding:0">Desfazer</button>`:''}`;t.hidden=false;toastT=setTimeout(()=>{t.hidden=true},10000)}
let hPer='mes',hMais=false,hIni='',hFim='',hEmp='',hLim=50;
function vRotas(){const all=rotas.filter(r=>r.status==='fechada');let a='0000-00-00',b='9999-12-31';if(hPer==='custom'){a=hIni||a;b=hFim||b}else if(hPer!=='tudo'){[a,b]=periodo(hPer)}
 const fe=all.filter(r=>r.data>=a&&r.data<=b&&(!hEmp||r.empresaId===hEmp));const cs=fe.map(calc);const luc=cs.reduce((s,c)=>s+(isFinite(c.lucro)?c.lucro:0),0),rec=cs.reduce((s,c)=>s+(isFinite(c.receita)?c.receita:0),0);
 const pers=[['semana','Semana'],['quinzena','Quinzena'],['mes','Mês']],mais=[['3m','3 meses'],['6m','6 meses'],['tudo','Tudo'],['custom','Escolher datas']];const emps=[...new Map(all.map(r=>[r.empresaId,r.empresaNome])).entries()];
 return header('Histórico','inicio',(PER_NOME[hPer]||'')+(hPer==='mes'?' · '+(t=>t.charAt(0).toUpperCase()+t.slice(1))(new Date(a+'T12:00:00').toLocaleDateString('pt-BR',{month:'long',year:'numeric'})):['semana','quinzena'].includes(hPer)?' · '+dataBR(a).slice(0,5)+' a '+dataBR(b>hoje()?hoje():b).slice(0,5):hPer==='custom'?' · '+(hIni?dataBR(hIni):'início')+' a '+(hFim?dataBR(hFim):'hoje'):'')+' · '+(hEmp?(emps.find(x=>x[0]===hEmp)||['',''])[1]:'Todas'))+notice()+(empresas.length?`<button class="btn2" style="width:100%;margin-top:10px" data-act="novaPass">+ Registrar rota de outro dia</button>`:'')+
 `<div class="chips sm filt" style="margin-top:10px">${pers.map(([k,l])=>`<button class="chip ${hPer===k?'on':''}" data-act="hPer" data-v="${k}">${l}</button>`).join('')}${maisHtml('h',mais,hPer,'hPer','')}</div>
 ${hPer==='custom'?`<div class="grid2" style="margin-top:8px"><label class="f">De<input type="date" value="${esc(hIni)}" data-hf="hIni"></label><label class="f">Até<input type="date" value="${esc(hFim)}" data-hf="hFim"></label></div>`:''}
 ${emps.length>1?`<div class="chips sm filt" style="margin-top:8px"><button class="chip ${!hEmp?'on':''}" data-act="hEmp" data-v="">Todas</button>${emps.map(([id,n])=>`<button class="chip ${hEmp===id?'on':''}" data-act="hEmp" data-v="${esc(id)}">${esc(n)}</button>`).join('')}</div>`:''}
 <div class="small" style="margin-top:8px">${hPer==='tudo'?'Todas as datas':esc(dataBR(a==='0000-00-00'?'':a))+(b!=='9999-12-31'?' a '+esc(dataBR(b>hoje()&&hPer!=='custom'?hoje():b)):'')} · <b style="color:var(--ink)">${fe.length} rota${fe.length===1?'':'s'}</b> · lucro <b style="color:var(--g2)">${brl(luc)}</b> · ganho ${brl(rec)}</div>
 <div class="card list" style="padding:2px 14px">${fe.length?fe.slice(0,hLim).map(itemRota).join('')+(fe.length>hLim?`<button class="btn2" data-act="hMaisRotas" style="width:100%;margin:10px 0">Mostrar mais (${fe.length-hLim})</button>`:''):`<p class="mute">Nenhuma rota neste período.</p>`}</div>${lixeira.length?`<a href="#lixeira" class="row small" style="justify-content:center;gap:6px;margin-top:14px;color:var(--mute);text-decoration:none"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3"/></svg>Lixeira (${lixeira.length}) ›</a>`:''}`}
function vLix(){const L=[...lixeira].sort((a,b)=>(b.excluidaEm||0)-(a.excluidaEm||0));return header('Lixeira','rotas')+`<div class="small" style="margin:4px 0 8px">Rotas excluídas ficam aqui por ${LIX_DIAS} dias. Depois somem de vez.</div><div class="card list" style="padding:2px 14px">${L.length?L.map(r=>{const c=calc(r);const dx=r.excluidaEm?new Date(r.excluidaEm).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}):'';const n=lixRest(r);return`<div class="it"><div style="flex:1"><div style="font-weight:600;font-size:14px">${esc(r.empresaNome||'')} · ${esc(dataBR(r.data).slice(0,5))}</div><div class="small">Excluída ${dx===new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})?'hoje':'em '+esc(dx)} · some em ${n} dia${n===1?'':'s'}${isFinite(c.kmRota)?' · '+Math.round(c.kmRota)+' km':''} · ${brl(c.ganho)}</div></div><button class="link" data-act="lixRestaurar" data-id="${esc(r.id)}" style="color:var(--g2);font-weight:600">Restaurar</button></div>`}).join(''):'<p class="mute">A lixeira está vazia.</p>'}</div>${L.length?`<div class="row" style="justify-content:center;margin-top:14px"><button class="link" data-act="lixEsvaziar" style="color:var(--r)">Esvaziar lixeira</button></div>`:''}`}
// ---------- EMPRESAS
function vEmpresas(){return`<div class="row"><a href="#inicio" class="btn2" aria-label="Voltar" style="width:44px;display:flex;align-items:center;justify-content:center;color:var(--ink)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></a><h1 style="flex:1" class="row">Empresas <span style="margin-left:6px">${info('empSalva','empresas')}</span></h1><a href="#empresa-nova" class="btn" style="width:auto;display:flex;align-items:center;text-decoration:none;height:44px">+ Nova</a></div>${notice()}
 ${empresas.length?empresas.map(e=>{const inc=incompleto(e);const fr={pacote:'Por pacote',hora:'Por hora',bloco:'Por bloco'}[e.forma]||'';
 let l2='';if(e.forma==='bloco')l2=(e.estacoes||[]).length?'Estações: '+e.estacoes.join(', '):'';else l2=[isFinite(dec(e.valorSemana))?brl(dec(e.valorSemana)):'',isFinite(dec(e.valorDomingo))?brl(dec(e.valorDomingo))+' dom.':''].filter(Boolean).join(' / ');
 return`<div class="card row" style="align-items:flex-start;${inc.length?'border-color:var(--a)':''}"><div style="width:40px;height:40px;border-radius:10px;background:var(--gbg);color:var(--g2);display:flex;align-items:center;justify-content:center;font-weight:600;font-size:13px;flex:none">${esc(e.nome.slice(0,2).toUpperCase())}</div>
 <div style="flex:1" class="col" ><div class="row" style="gap:8px"><b>${esc(e.nome)}</b>${inc.length?'<span class="tag a">incompleto</span>':''}</div><div class="small" style="margin-top:-8px">${esc(fr)}${l2?' · '+esc(l2):''}</div>
 <div class="small" style="margin-top:-8px">${e.regiaoTipo==='fixa'?'Região fixa: '+esc(e.regiaoFixa||'—'):'Região aleatória · '+(e.regioes||[]).length+' salvas'}</div>${inc.length?`<div class="small" style="color:var(--a);margin-top:-8px">Falta: ${esc(inc.join(', '))}</div>`:''}</div>
 <a href="#empresa-${esc(e.id)}" class="btn2" aria-label="Editar ${esc(e.nome)}" style="width:40px;display:flex;align-items:center;justify-content:center;color:var(--ink)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg></a></div>`}).join(''):`<div class="card"><p style="margin:0">Cadastre a primeira empresa: só o nome e a forma de pagamento são obrigatórios.</p></div>`}`}
let E=null,calMes=null,calSel=new Set();
function vEmpresa(){
 if(!E)return header('Empresa','empresas')+'<p class="mute">Empresa não encontrada.</p>';
 const fi=(k,lab,ex='')=>`<label class="f">${lab}<input ${ex} value="${esc(E[k]??'')}" data-xf="${k}"></label>`;
 const forma=(v,l)=>`<button class="chip ${E.forma===v?'on':''}" data-act="xset" data-k="forma" data-v="${v}">${l}</button>`;
 const tg=(k,on)=>`<button type="button" role="switch" aria-checked="${on}" data-act="xtoggle" data-k="${k}" style="width:50px;height:30px;border-radius:15px;border:none;background:${on?'var(--g)':'var(--line2)'};display:flex;align-items:center;justify-content:${on?'flex-end':'flex-start'};padding:3px;flex:none"><span style="width:24px;height:24px;border-radius:12px;background:#fff"></span></button>`;
 if(E._novo&&E._passo&&E._passo!=='form')return header('Nova empresa','empresas')+notice()+guiaHtml();
 return header(E._novo?'Nova empresa':'Editar empresa','empresas')+notice()+(E._novo&&E._prev?`<button class="link" data-act="guiaVoltaForm" style="padding:0;margin-top:8px">‹ Voltar ${E._prev==='cnpj'?'para o CNPJ':'para a busca'}</button>`:'')+`
 ${E._colar?`<div class="card col" id="colarBox" style="background:var(--soft)"><div class="row"><b style="flex:1;font-size:14px">Preencher com a mensagem da transportadora</b>${info('colar','colar mensagem')}</div>${tip('colar')}
 <textarea id="colarTxt" placeholder="Cole aqui a mensagem com valores, ciclo de pagamento e nota fiscal"></textarea>
 <button class="btn2" data-act="colar" id="colarBtn">Preencher automaticamente</button><div id="colarMsg" class="small"></div><button class="link" data-act="xtoggle" data-k="_colar" style="align-self:center">Fechar</button></div>`:``}
 <div id="catBox">${catBoxHtml()}</div>${(cnpjAuto(),'')}<div class="card col">${fi('nome','Nome da empresa *','placeholder="Ex.: Transportes Exemplo" data-live="cat"')}
 <div class="col" style="gap:6px"><div class="row" style="gap:6px;font-size:12px;color:var(--mute)">Forma de pagamento * ${info('forma','forma de pagamento')}</div>${tip('forma')}<div class="seg">${forma('pacote','Pacote')}${forma('hora','Hora')}${forma('bloco','Bloco')}</div></div>
 ${E.forma!=='bloco'?`<div class="grid2">${fi('valorSemana','Seg a sáb (R$)','inputmode="decimal"')}${fi('valorDomingo','Domingo (R$)','inputmode="decimal"')}</div>${E.forma==='hora'?`<div class="col" style="gap:6px"><div class="row small" style="gap:6px">Blocos de horas mais usados ${info('blocosH','blocos de horas')}</div>${chipList('horasBlocos','4','h',true)}</div>`:''}`:`<div class="col" style="gap:6px"><div class="small">Estações de carregamento (a distância de casa é opcional)</div>${chipList('estacoes','Nova estação (ex.: Base Norte)')}<div class="small">Horários de bloco mais usados</div>${chipList('horarios','19:00-22:30')}<div class="small">O valor do bloco é digitado a cada rota.</div></div>`}
 <div class="row" style="min-height:44px"><span style="flex:1;font-size:14px" class="row">Pagamento de feriados válidos ${info('fer','feriados')}</span>${tg('feriadosAtivo',!!E.feriadosAtivo)}</div>${tip('fer')}
 ${E.feriadosAtivo?calHtml():''}
 <div class="row" style="min-height:44px"><span style="flex:1;font-size:14px" class="row">Auxílio combustível ${info('aux','auxílio combustível')}</span>${tg('auxAtivo',!!E.auxAtivo)}</div>${tip('aux')}
 ${E.auxAtivo?`<div class="seg"><button class="chip ${E.auxTipo!=='km'?'on':''}" data-act="xset" data-k="auxTipo" data-v="fixo">Valor fixo</button><button class="chip ${E.auxTipo==='km'?'on':''}" data-act="xset" data-k="auxTipo" data-v="km">Por km</button></div>${fi('auxValor',E.auxTipo==='km'?'Valor por km (R$)':'Valor fixo por rota (R$)','inputmode="decimal"')}${E.auxTipo==='km'&&E.auxAprendido?`<div class="small">Aprendido no pagamento de ${esc(dataBR(E.auxAprendido.em).slice(0,5))}.</div>`:''}`:''}</div>
 <div class="card col"><div class="row" style="gap:6px"><h2 style="margin:0;flex:1">Pagamento</h2>${info('pag','pagamento')}</div>${tip('pag')}
 <div class="small">Como você recebe desta empresa?</div>
 <div class="seg">${[['diario','Todo dia'],['semanal','Toda semana'],['quinzenal','A cada 15 dias'],['mensal','Todo mês']].map(([v,l])=>`<button class="chip ${E.ciclo===v?'on':''}" data-act="xset" data-k="ciclo" data-v="${v}" style="padding:0 4px;font-size:12px">${l}</button>`).join('')}</div>
 ${E.ciclo==='semanal'?`<div class="small">Em que dia da semana o dinheiro cai?</div><div class="chips sm">${[['1','Seg'],['2','Ter'],['3','Qua'],['4','Qui'],['5','Sex']].map(([k,l])=>`<button class="chip ${String(E.diaSemana)===k?'on':''}" data-act="xDia" data-v="${k}">${l}</button>`).join('')}</div>`:''}
 ${E.ciclo==='quinzenal'?`<div class="grid2"><label class="f">Rotas de 1 a 15: dia em que cai<input inputmode="numeric" value="${esc(E.q1Dia??'')}" placeholder="30" data-xf="q1Dia" data-live="dias"></label><label class="f">Rotas de 16 ao fim: dia em que cai<input inputmode="numeric" value="${esc(E.q2Dia??'')}" placeholder="15" data-xf="q2Dia" data-live="dias"></label></div>`:''}
 ${E.ciclo==='mensal'?`<label class="f">Dia do mês seguinte em que cai<input inputmode="numeric" value="${esc(E.mesDia??'')}" placeholder="10" data-xf="mesDia" data-live="dias"></label>`:''}
 ${E.ciclo?`<div class="tip" id="diasEx" style="margin-top:0">${esc(exPag())}</div>`:''}
 <div class="row" style="gap:6px"><span class="small" style="flex:1">Exige nota fiscal para pagar?</span>${info('nfi','nota fiscal')}</div>${tip('nfi')}<div class="seg"><button class="chip ${E.nf===true?'on':''}" data-act="xset" data-k="nf" data-v="1">Sim</button><button class="chip ${E.nf===false?'on':''}" data-act="xset" data-k="nf" data-v="0">Não</button></div>
 ${E.nf?`<label class="f">CNPJ da empresa<input inputmode="numeric" maxlength="18" value="${esc(cnpjMask(E.cnpj||''))}" placeholder="00.000.000/0000-00" data-xf="cnpj" data-live="cnpj"></label><div id="cnpjBox" class="col" style="gap:6px">${cnpjBoxHtml()}</div>`+fi('nfDias','Lembrar de enviar a nota quantos dias depois que o período fecha','inputmode="numeric" placeholder="1"'):''}</div>
 <div class="card col"><h2 style="margin:0;gap:6px" class="row">Região ${info('regTipo','tipo de região')}</h2><div class="seg"><button class="chip ${E.regiaoTipo==='fixa'?'on':''}" data-act="xset" data-k="regiaoTipo" data-v="fixa">Fixa</button><button class="chip ${E.regiaoTipo!=='fixa'?'on':''}" data-act="xset" data-k="regiaoTipo" data-v="aleatoria">Aleatória</button></div>
 ${E.regiaoTipo==='fixa'?fi('regiaoFixa','Sua região nesta empresa','placeholder="Samambaia"'):`<div class="small">Regiões salvas</div>${chipList('regioes','Nova região')}`}</div>
 <div id="xErr" class="err" style="margin-top:10px"></div>
 <button class="btn" style="margin-top:12px" data-act="salvarEmp">Salvar empresa</button>
 <p class="small" style="text-align:center">* obrigatório. Mudanças de valor valem só para as próximas rotas.</p>
 ${!E._novo?`<div class="row" style="justify-content:center"><button class="link" style="color:var(--r)" data-act="excluirEmp">Excluir empresa</button></div>`:''}`}
function diasEx(){const n=parseInt(E.diasPagar,10);if(!isFinite(n))return'';const fim={diario:'hoje',semanal:'domingo (fim da semana)',quinzenal:'dia 15',mensal:'dia 30'}[E.ciclo]||'último dia do ciclo';
 if(E.ciclo==='quinzenal')return'Exemplo: ciclo de 1 a 15 → pagamento no dia '+(15+n)+'.';if(E.ciclo==='diario')return'Exemplo: trabalhou hoje → recebe em '+n+' dia'+(n===1?'':'s')+'.';return'Exemplo: ciclo fecha '+fim+' → pagamento '+n+' dia'+(n===1?'':'s')+' depois.'}
function chipList(k,ph,suf,im){const arr=E[k]||[];let it=arr.map((x,i)=>[x,i]);let mais='';if(k==='regioes'&&arr.length>8){const ord=regOrdem(E.id,arr);it=ord.map(x=>[x,arr.indexOf(x)]);if(!chipExp.empReg){it=it.slice(0,8);mais=`<button class="chip add" data-act="chipMais" data-v="empReg">Ver todas (${arr.length})</button>`}else mais=`<button class="chip add" data-act="chipMais" data-v="empReg">Mostrar menos</button>`}
 return`${k==='regioes'&&arr.length>8?'<div class="small">As mais usadas primeiro</div>':''}<div class="chips">${it.map(([x,i])=>`<button class="chip" data-act="xrm" data-k="${k}" data-i="${i}" aria-label="Remover ${esc(x)}">${esc(x)}${suf||''} ✕</button>`).join('')}${mais}</div><div class="row"><input id="add-${k}" placeholder="${esc(ph)}" ${im?'inputmode="decimal"':''}><button class="btn2" data-act="xadd" data-k="${k}">Adicionar</button></div>`}
function calHtml(){const d=calMes||(calMes=new Date(new Date().getFullYear(),new Date().getMonth(),1));const y=d.getFullYear(),m=d.getMonth();const n=new Date(y,m+1,0).getDate(),off=new Date(y,m,1).getDay();
 const fer=new Map((E.feriados||[]).map(f=>[f.data,f.valor]));const key=dd=>y+'-'+String(m+1).padStart(2,'0')+'-'+String(dd).padStart(2,'0');
 let cells='';for(let i=0;i<off;i++)cells+='<span></span>';for(let dd=1;dd<=n;dd++){const k=key(dd);const on=calSel.has(k)||fer.has(k);cells+=`<button class="${on?'on':''}" data-act="calDia" data-d="${k}" aria-pressed="${on}" ${fer.has(k)&&!calSel.has(k)?'style="opacity:.75"':''}>${dd}</button>`}
 const lista=[...(E.feriados||[])].sort((a,b)=>a.data<b.data?-1:1);
 return`<div style="border:1px solid var(--line);border-radius:12px;padding:8px 10px" class="col"><div class="row"><button class="btn2" data-act="calNav" data-v="-1" aria-label="Mês anterior" style="width:40px">‹</button><b style="flex:1;text-align:center;font-size:14px;text-transform:capitalize">${d.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</b><button class="btn2" data-act="calNav" data-v="1" aria-label="Próximo mês" style="width:40px">›</button></div>
 <div class="cal">${['D','S','T','Q','Q','S','S'].map(x=>`<span class="h">${x}</span>`).join('')}${cells}</div>
 ${calSel.size?`<div class="row" style="background:var(--gbg);border-radius:10px;padding:8px 10px"><span style="flex:1;font-size:13px;color:var(--g2)">${calSel.size} data${calSel.size>1?'s':''} · valor ${E.forma==='hora'?'da hora':E.forma==='bloco'?'(bloco: só referência)':'por pacote'}</span><input id="calVal" inputmode="decimal" value="${esc(E.valorDomingo||'')}" style="width:80px;height:38px"><button class="btn2" data-act="calAplicar" style="background:var(--g);color:#fff;border:0">Aplicar</button></div>`:'<div class="small">Toque nos feriados válidos (pode marcar vários). Toque de novo para desmarcar.</div>'}
 ${lista.length?`<div class="chips">${lista.map(f=>`<button class="chip" data-act="ferRm" data-d="${esc(f.data)}" aria-label="Remover feriado ${esc(dataBR(f.data))}">${esc(dataBR(f.data).slice(0,5))} · ${brl(dec(f.valor))} ✕</button>`).join('')}</div>`:''}</div>`}
// ---------- AJUSTES
function combCard(){const M=modoV(),U=UN(M);if(M.zero)return`<div class="card col"><b>Combustível</b><div class="small">Bicicleta comum não gasta combustível: o custo das rotas fica R$ 0,00 e o lucro é igual ao ganho.</div></div>`;const fu=fuelAt(hoje());const calcOk=fu.fonte==='abast'||fu.fonte==='est';const velho=fu.last&&fu.dias>FUEL_VELHO;
 const head=`<div class="row" style="gap:6px"><b style="flex:1">${U.card}</b>${info('cons','consumo')}</div>${tip('cons')}`;
 if(!M.bike&&calcOk&&!velho)return`<div class="card col">${head}<div class="grid2"><div><div class="small" style="margin-bottom:6px">Consumo médio (${U.cons})</div><div style="border-radius:10px;min-height:44px;display:flex;align-items:center;padding:0 12px;background:var(--gbg);color:var(--g2);font-weight:600">${fmt1(fu.consumo)}</div></div><div><div class="small" style="margin-bottom:6px">${U.preco} (R$)</div><div style="border-radius:10px;min-height:44px;display:flex;align-items:center;padding:0 12px;background:var(--gbg);color:var(--g2);font-weight:600">${fmt2(fu.preco)}</div></div></div>
 <div class="small" style="color:var(--g2)">Custo por km: <b>${brl(fu.preco/fu.consumo)}</b></div>
 <div class="small">${fu.fonte==='abast'?(M.ele?'Calculado pelas suas recargas: média das últimas 3 cargas completas usadas em rotas e preço da última recarga (':'Calculado pelos seus abastecimentos: média dos últimos 3 tanques cheios usados em rotas e preço do último abastecimento (')+dataBR(fu.last.data).slice(0,5)+').':(M.ele?'Estimado pelas suas recargas: km rodados entre a primeira e a última ÷ kWh carregados, e preço da última (':'Estimado pelos seus abastecimentos: km rodados entre o primeiro e o último ÷ litros colocados, e preço do último (')+dataBR(fu.last.data).slice(0,5)+'). Fica mais preciso a cada abastecimento.'} Atualiza sozinho a cada ${U.reg}.</div>
 <a href="#abastecimento" style="color:var(--g);text-align:center;font-weight:600;text-decoration:none">Ver ${U.regs} ›</a></div>`;
 const usaCfg=velho&&cfg.combEm&&cfg.combEm>fu.last.data;const base0=velho&&!usaCfg?fuelAt(fu.last.data):null;
 const vc=base0?String(Math.round(base0.consumo*10)/10).replace('.',','):(M.ele?(cfg.consumoE||VEIC_EX[M.t][1]):cfg.consumo),vp=base0?String(Math.round(base0.preco*100)/100).replace('.',','):(M.ele?(cfg.precoE||''):cfg.preco);
 return`<div class="card col">${head}${velho?`<div class="small" style="background:#FFF4DC;color:#7A5200;border-radius:10px;padding:10px 12px">Sua última ${M.ele?'recarga':'vez no posto'} foi em ${dataBR(fu.last.data).slice(0,5)} (há ${fu.dias} dias). Se o preço mudou, atualize aqui ou registre ${M.ele?'uma recarga':'um abastecimento'}.</div>`:''}
 <div class="grid2"><label class="f">${M.ele?'Consumo (km por kWh)':'Consumo médio (km/l)'}<input inputmode="decimal" id="cfgCons" value="${esc(vc)}" placeholder="${esc(VEIC_EX[M.t][M.ele?1:0]||'')}"></label><label class="f">${U.preco} (R$)<input inputmode="decimal" id="cfgPreco" value="${esc(vp)}" placeholder="${M.ele?'0,90':'6,07'}"></label>${M.ele?'<div class="small" style="grid-column:1/-1">Consumo: aparece no painel ou no app do veículo. Preço: o da conta de luz, se carrega em casa (também preenche as recargas em casa), ou o do eletroposto.</div>':''}</div>
 <div class="small">Custo por km: ${brl(dec(vp)/dec(vc))}. ${M.bike?'Usado em todas as rotas.':velho?'Vale para as rotas de agora em diante, até você registrar '+(M.ele?'uma nova recarga.':'um novo abastecimento.'):'Valor estimado por você, usado até o app ter '+U.regs+' para calcular.'}</div>
 <button class="btn" data-act="salvarCfg">Salvar</button><div id="cfgMsg" class="saved"></div></div>`}
const VEIC_SVG={carro:'<path d="M5 17h14M6 17v2M18 17v2M4 13l2-5h12l2 5v4H4z"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>',moto:'<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M5.5 16.5l4-6h5l4 6M14 10.5l-2-4h-3M15 6h3"/>',van:'<path d="M3 17V7h11v10M14 10h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',bike:'<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5L9 9h6l3.5 7.5M9 9l3 7.5L15 9M8 6h3"/>'};
function veicCard(){const t=cfg.veiculo||'carro',e=cfg.energia==='eletrico';const bt=(k)=>`<button class="chip ${t===k?'on':''}" data-act="veicSet" data-v="${k}" style="flex-direction:column;height:auto;min-height:64px;padding:8px 4px;gap:4px;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">${VEIC_SVG[k]}</svg>${VEIC_TXT[k]}</button>`;
 const en=t==='bike'?[['comb','Comum'],['eletrico','Elétrica']]:[['comb','Combustível'],['eletrico','Elétrico']];
 return`<div class="card col"><b>Seu veículo</b><div class="grid2">${['carro','moto','van','bike'].map(bt).join('')}</div>
 <div class="small">${t==='bike'?'Bicicleta':'Movido a'}</div><div class="seg">${en.map(([k,l])=>`<button class="chip ${(k==='eletrico')===e?'on':''}" data-act="energiaSet" data-v="${k}">${l}</button>`).join('')}</div>
 <div class="small">${t==='bike'?(e?'Sem a aba de combustível: o custo usa o consumo e o preço do kWh do cartão Energia. Km do painel é opcional nas rotas.':'Sem custo de combustível: o lucro é igual ao ganho. Km do painel é opcional nas rotas.'):e?'A aba de baixo vira Recarga: registre as cargas e o app calcula o consumo em km/kWh.':'O app calcula o consumo pelos seus abastecimentos.'+(t!=='carro'?' Consumo de exemplo: '+VEIC_EX[t][0]+' km/l.':'')} Rotas anteriores à troca não mudam.</div></div>`}
function vAjustes(){const mv=metaVals();const vM=cfg.metaMes!==undefined?cfg.metaMes:(mv.M>0?String(cfg.meta||''):''),vS=cfg.metaSem!==undefined?cfg.metaSem:(mv.S>0?String(Math.round(mv.S*100)/100).replace('.',','):'');
 return header('Ajustes','inicio')+veicCard()+`<div class="card col"><div class="row" style="gap:6px"><b style="flex:1">Meta de lucro</b>${info('meta','meta de lucro')}</div>
 <label class="f">Meta do mês (R$)<input inputmode="decimal" id="cfgMetaMes" value="${esc(vM)}" placeholder="4.000"></label><div class="small" style="color:var(--g2);margin-top:-4px">Mês atual: ${perTxt('mes')}</div>
 <label class="f">Meta da semana (R$) · opcional<input inputmode="decimal" id="cfgMetaSem" value="${esc(vS)}" placeholder="${mv.M>0?esc(fmt2(mv.M*7/30))+' (calculada pelo mês)':'900'}"></label><div class="small" style="color:var(--g2);margin-top:-4px">Semana de segunda a domingo · atual: ${perTxt('semana')}</div>
 <div class="small">Deixe a da semana em branco para o app calcular pelo mês.</div>
 <button class="btn" data-act="salvarMeta">Salvar metas</button><div id="metaMsg" class="saved"></div></div>
 ${combCard()}
`}
function vConta(){return header('Conta','inicio')+`<div class="card row" style="gap:12px"><div style="width:40px;height:40px;border-radius:50%;background:var(--gbg);color:var(--g2);display:flex;align-items:center;justify-content:center;flex:none"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></div><div style="min-width:0"><div class="small">Conectado como</div><div style="overflow-wrap:anywhere">${esc(userEmail||'')}</div></div></div>
 <div class="card col"><b>Entrar com a digital</b>${bioOk?(ls.get(bioKey())?`<div class="small">Ativada neste aparelho: ao abrir o app (ou voltar depois de 3 minutos fora), ele pede a digital.</div><button class="btn2" data-act="bioDesativar">Desativar neste aparelho</button>`:`<div class="small">Use a digital (ou o desbloqueio do celular) para abrir o app, sem digitar a senha. Vale só para este aparelho.</div><button class="btn2" data-act="bioAtivar">Ativar digital neste aparelho</button>`):`<div class="small">Este aparelho ou navegador não tem leitor de digital disponível.</div>`}<div class="small">${esc(bioNote)}</div></div>
 <div class="card col" id="impBox"><div class="row" style="gap:6px"><b style="flex:1">Backup</b>${info('backup','backup')}</div>
 <div class="row" style="gap:8px"><button class="btn2" data-act="baixarJson" style="flex:1">Baixar backup</button><label class="btn2" style="flex:1;display:flex;align-items:center;justify-content:center;cursor:pointer">Restaurar<input type="file" id="restFile" accept=".json,.txt,application/json,text/plain" style="display:none"></label></div>
 <button class="btn2" data-act="enviarJson">Enviar backup</button><div class="small" id="impMsg">${esc(restNote)}</div></div>
 <a href="#privacidade" class="card row" style="text-decoration:none;color:var(--ink)"><div style="flex:1"><b>Privacidade</b><div class="small">O que o app guarda, quem vê e como excluir sua conta.</div></div><span style="color:var(--mute)">›</span></a>
 <button class="btn2" data-act="sair" style="width:100%;margin-top:20px;color:var(--r)">Sair da conta</button>`}
// ---------- PRIVACIDADE (LGPD)
const PRIV_ITENS=[
 ['O que fica guardado','Seu e-mail, empresas, rotas (km, horários, pacotes, regiões), abastecimentos e pagamentos.'],
 ['Para que serve','Calcular seus ganhos, custos e pagamentos. Nada é vendido nem usado para propaganda.'],
 ['Onde fica','No Google Firebase, em servidor em São Paulo. Outros usuários não veem seus dados.'],
 ['Quem pode ver','O responsável pelo app consegue ver seus registros, só para dar suporte e melhorar o app. Ele também recebe as mensagens que você envia em Problemas e sugestões.'],
 ['Registro de uso','O app conta quantas vezes você abre e quais telas e funções usa, sem valores.'],
 ['O que é compartilhado','Nome e CNPJ das empresas entram no catálogo para outros usuários, sem valores nem regiões. O CNPJ é consultado na BrasilAPI e no CNPJá.'],
 ['Por quanto tempo','Enquanto sua conta existir. Rotas que você exclui ficam 30 dias na lixeira e depois são apagadas. Se você excluir a conta, tudo é apagado na hora.'],
 ['Seus direitos','Pedir cópia, correção ou exclusão dos dados e da conta. A cópia e a exclusão você faz aqui mesmo, nesta tela.']];
const PRIV_DATA='29/11/2026';
const privLista=()=>PRIV_ITENS.map(([t,x])=>`<div><b style="font-size:14px">${t}</b><div class="mute">${x}</div></div>`).join('');
const privResp=`<div style="background:var(--soft);border-radius:10px;padding:10px 12px"><div class="small">Responsável</div><div style="font-weight:600;font-size:14px">Luann · contato pelo balão Problemas e sugestões</div></div>`;
function vPriv(){const adm=window._vagas&&window._vagas[uid]==='1';
 return header('Privacidade','conta')+`<div class="card col"><div class="mute">Resumo de como o app cuida dos seus dados.</div>${privLista()}${privResp}
 ${adm?'<button class="btn2" data-act="baixarJson">Baixar cópia</button><div class="small">A conta do administrador não pode ser excluída por aqui.</div>':'<div class="grid2"><button class="btn2" data-act="baixarJson">Baixar cópia</button><button class="btn2" data-act="excAbrir" style="color:var(--r)">Excluir minha conta</button></div>'}
 <div class="small" id="impMsg">${esc(restNote)}</div><div class="small">Atualizado em ${PRIV_DATA}</div></div>`}
let privChecando=false;
async function privAviso(){if(excluindo||privMostrado||cfg.privOk||privChecando||!base)return;if(authView||lockView||libView||$('#modal').innerHTML){setTimeout(privAviso,2000);return}
 privChecando=true;try{const s=await base.get({source:'server'});if(s.exists){const d=s.data()||{};if(d.privOk){cfg={...cfg,privOk:d.privOk};ls.set('cfg',cfg);return}}}catch(e){setTimeout(privAviso,15000);return}finally{privChecando=false}
 if(privMostrado||cfg.privOk||$('#modal').innerHTML){if(!privMostrado&&!cfg.privOk)setTimeout(privAviso,2000);return}privMostrado=true;
 $('#modal').innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="Privacidade"><div class="sheet col" style="max-height:88vh;overflow:auto"><b style="font:600 18px 'Space Grotesk',sans-serif">Como o app cuida dos seus dados</b>${privLista()}${privResp}<button class="btn" data-act="privOk">Entendi</button><div class="small" style="text-align:center">Você pode ver isso de novo em Conta → Privacidade.</div></div></div>`;
 $('#modal').onclick=null}
function excAbrir(){if(window._vagas&&window._vagas[uid]==='1')return;
 $('#modal').innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="Excluir sua conta"><div class="sheet col"><b style="font:600 18px 'Space Grotesk',sans-serif;color:var(--r)">Excluir sua conta</b>
 <div class="mute">Tudo será apagado na hora e não dá para desfazer: rotas, empresas, abastecimentos, pagamentos e seu login.</div>
 <div class="banner a" style="flex-direction:column;align-items:flex-start;gap:6px"><span>Quer guardar uma cópia antes?</span><button class="btn2" data-act="baixarJson">Baixar cópia</button></div>
 <label class="f">Digite sua senha para confirmar<input type="password" id="excSenha" autocomplete="current-password"></label>
 <button class="btn" id="excBtn" data-act="excConfirmar" style="background:var(--r)">Excluir tudo agora</button>
 <button class="btn2" data-act="excFechar">Cancelar</button>
 <div class="small" id="excMsg" role="status"></div></div></div>`;
 $('#modal').onclick=e=>{if(!excluindo&&e.target.classList.contains('modal'))$('#modal').innerHTML=''}}
async function excluirConta(){const say=t=>{const m=$('#excMsg');if(m)m.textContent=t};const btn=$('#excBtn');const senha=($('#excSenha')||{}).value||'';
 const u=firebase.auth().currentUser;if(!u||excluindo)return;
 if(!senha){say('Digite sua senha.');return}
 if(window._vagas&&window._vagas[u.uid]==='1'){say('A conta do administrador não pode ser excluída por aqui.');return}
 if(navigator.onLine===false){say('Sem internet. Conecte e tente de novo.');return}
 excluindo=true;if(btn)btn.disabled=true;
 const falhou=t=>{excluindo=false;const b=$('#excBtn');if(b)b.disabled=false;say(t)};
 try{say('Conferindo a senha…');await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,senha))}
 catch(e){falhou(e&&['auth/wrong-password','auth/invalid-credential','auth/invalid-login-credentials'].includes(e.code)?'Senha incorreta.':AUTH_ERR[e&&e.code]||'Não deu certo. Tente de novo.');return}
 clearTimeout(usoT);
 try{const n=window._vagas&&window._vagas[u.uid];
  if(n){say('Apagando seus registros…');
   for(const c of ['rotas','empresas','abast','pagamentos']){const docs=(await base.collection(c).get({source:'server'})).docs;for(let i=0;i<docs.length;i+=400){const bt=db.batch();docs.slice(i,i+400).forEach(d=>bt.delete(d.ref));await bt.commit()}}
   await base.delete();
   say('Apagando suas empresas do catálogo…');
   for(const d of (await db.collection('catalogo').where('criadoPor','==',u.uid).get({source:'server'})).docs){if(!(d.data()||{}).removido)await d.ref.delete()}
   say('Apagando mensagens e registro de uso…');
   for(const d of (await db.collection('feedback').where('uid','==',u.uid).get({source:'server'})).docs)await d.ref.delete();
   await db.doc('stats/'+u.uid).delete();
   await db.doc('vagas/'+n).delete();try{await db.doc('donos/'+u.uid).delete()}catch(e){}delete window._vagas[u.uid]}
  say('Apagando seu login…');await u.delete()}
 catch(e){falhou('A exclusão parou no meio. Confira a internet e toque de novo para terminar.');return}
 try{localStorage.clear()}catch(e){}try{await db.terminate();await db.clearPersistence()}catch(e){}
 $('#modal').onclick=null;
 $('#modal').innerHTML=`<div class="modal" role="dialog" aria-modal="true"><div class="sheet col" style="text-align:center"><b style="font:600 18px 'Space Grotesk',sans-serif">Conta excluída</b><div class="mute">Seus dados foram apagados.</div><button class="btn" data-act="excFim">Fechar</button></div></div>`}
// ---------- ROUTING
function route(){const h=(location.hash||'#inicio').slice(1);
 if(h.startsWith('empresa-')){view='empresa';const id=h.slice(8);if(!window._catOk)loadCatalogo();if(id==='nova'){if(!E||!E._novo)E={id:uidGen(),_novo:true,_passo:'nf',forma:'',regiaoTipo:'aleatoria',regioes:[],estacoes:[],horarios:[],feriados:[]}}else{const e=getEmp(id);E=e?JSON.parse(JSON.stringify(e)):null}calSel=new Set()}
 else{view=['inicio','rota','rotas','lixeira','empresas','ajustes','conta','privacidade','abastecimento','analises','pagamentos',...(window._admin?['admin']:[])].includes(h)?h:'inicio';if(view==='admin')admLoad();if(view!=='rota'||(cur&&cur.status==='fechada'&&h==='rota'&&!cur._ver)){}if(view!=='rota'&&cur&&cur.status==='fechada')cur=null}
 openInfo.clear();menuOpen=false;maisOpen='';uso('telas',view);if(view!=='rota'&&cur&&cur.status==='rascunho')cur=null;if(view!=='rota')rotaHome=false;if(view!=='inicio'){swap=false;cardOff=0}render();const vy=voltaY;voltaY=null;if(vy&&vy.v===view){window.scrollTo(0,vy.y);const el=[...document.querySelectorAll('[data-act=abrir]')].find(x=>x.dataset.id===vy.id);if(el){el.classList.add('piscar');setTimeout(()=>el.classList.remove('piscar'),1800)}}else{window.scrollTo(0,0);if(view!=='rota')rvDe='rotas'}}
window.addEventListener('hashchange',route);
// ---------- EVENTS
let saveTimer=null;
function saveRota0(r){const i=rotas.findIndex(x=>x.id===r.id);if(i>=0)rotas[i]=r;else rotas.unshift(r);if(base){r.atualizado=Date.now();write(rotaRef(r.id),r)}else ls.set('rota-'+r.id,r)}
function saveRota(now){if(cur&&cur.status==='rascunho')return;ls.set('rota-'+cur.id,cur);{const c=JSON.parse(JSON.stringify(cur));delete c._ver;delete c.editRegiao;const i=rotas.findIndex(r=>r.id===c.id);if(i>=0)rotas[i]=c;else rotas.unshift(c)}clearTimeout(saveTimer);const go=()=>{if(!base)return;cur.atualizado=Date.now();write(rotaRef(cur.id),cur).then(ok=>{if(ok){savedAt=agora();paintSave()}})};if(now)go();else saveTimer=setTimeout(go,700)}
function saveEmp(e){const c={...e};Object.keys(c).forEach(k=>{if(k[0]==='_')delete c[k]});return base?write(empRef(c.id),c):Promise.resolve(false)}
document.addEventListener('input',ev=>{const t=ev.target;
 if(t.id==='admQB'){ADM.qBusca=t.value.toUpperCase();ADM.qDel='';const l=document.getElementById('admQL');if(l)l.innerHTML=quizLista();return}
 if(t.dataset.sf!=null&&startForm){startForm[t.dataset.sf]=t.value;if(t.dataset.sf==='data'){render();return}
  if(t.dataset.sf==='horSel'){if(t.value&&t.value!=='outro'){const[i,f]=t.value.split('-');startForm.inicio=i;startForm.fim=f}else if(t.value==='outro'){startForm.inicio='';startForm.fim=''}render();return}
  if(t.dataset.sf==='horas'||t.dataset.sf==='valorUnit'){const emp=getEmp(startForm.empresaId);const h=dec(startForm.horas);let vu=valorDia(emp,startForm.data);if(!isFinite(vu))vu=dec(startForm.valorUnit);const a=$('#sHp'),b=$('#sVb');if(a)a.textContent=h>0?fmt1(h)+'h':'—';if(b)b.textContent=h>0&&vu>0?brl(h*vu):'—';return}
  if(['inicio','fim','valor'].includes(t.dataset.sf)){const d=durMin(startForm.inicio,startForm.fim),vh=dec(startForm.valor)/(d/60);const a=$('#sDur'),b=$('#sVh');if(a)a.textContent=durTxt(d);if(b)b.textContent=isFinite(vh)&&vh>0?brl(vh):'—'}return}
 if(t.dataset.ef&&cur){const[k,f]=t.dataset.ef.split('.');cur.etapas[k]=cur.etapas[k]||{};cur.etapas[k][f]=t.value;saveRota(false);
  if(f==='devolvidos'||f==='pacotes'||f==='carregados'){const b=$('#entBar');if(b)b.innerHTML=entBar()}passRes();
  if(f==='regiao'){const emp=getEmp(cur.empresaId)||{};const lista=emp.regioes||[];const q=t.value.trim().toLowerCase();const sug=lista.filter(x=>!q||x.toLowerCase().includes(q)).slice(0,6);const nova=q&&!lista.some(x=>x.toLowerCase()===q);const el=$('#regSug');if(el)el.textContent=nova?'“'+t.value+'” será adicionada às regiões da empresa':''}return}
 if(t.dataset.pz){pzForm=pzForm||{full:false};pzForm[t.dataset.pz]=t.value;return}
 if(t.dataset.rf&&cur){if(travada(cur))return;cur[t.dataset.rf]=t.value;saveRota(false);passRes();return}
 if(t.dataset.pf){const[k,f]=t.dataset.pf.split('.');PS[k][f]=t.value;if(k==='pg')pgRecExp=false;render();return}
 if(t.dataset.hf){if(t.dataset.hf==='hIni')hIni=t.value;else hFim=t.value;render();return}
 if(t.dataset.of&&OF){OF[t.dataset.of]=t.value;if(t.dataset.of==='dt'){OF.vu='';OF.outra=true;ofSheet()}else OF.err='';return}
 if(t.dataset.af&&A){A[t.dataset.af]=t.value;if(t.dataset.af==='trip'){A._tripAuto=false;t.style.borderColor='';t.style.background='';const ti=$('#aTripInfo');if(ti)ti.textContent=''}if(t.dataset.af==='odo'||t.dataset.af==='data')tripAuto();if(['odo','data','trip'].includes(t.dataset.af))tripInfo();const x=$('#aLit');if(x)x.textContent=litTxt(A);return}
 if(t.dataset.xf&&E){E[t.dataset.xf]=t.value;if(t.dataset.live==='dias'){const x=$('#diasEx');if(x)x.textContent=exPag()}if(t.dataset.live==='cnpj'){const m=cnpjMask(t.value);if(t.value!==m){t.value=m;try{t.setSelectionRange(m.length,m.length)}catch(e){}}E.cnpj=m;const d=soDig(m);if(d.length===14&&cnpjOk(d)&&cnpjInfo.d!==d)cnpjBuscar(d);else cnpjBoxUp()}if(t.dataset.live==='cnpjq'){const raw=t.value;if(/[A-Za-zÀ-ÿ]/.test(raw)){E._q=raw;E.cnpj='';cnpjBoxUp()}else{E._q='';const m=cnpjMask(raw);if(raw!==m){t.value=m;try{t.setSelectionRange(m.length,m.length)}catch(e){}}E.cnpj=m;const d=soDig(m);if(d.length===14&&cnpjOk(d)&&cnpjInfo.d!==d)cnpjBuscar(d);else cnpjBoxUp()}}if(t.dataset.live==='cat'){const x=$('#catBox');if(x)x.innerHTML=catBoxHtml()}return}});
document.addEventListener('change',ev=>{const t=ev.target;if(t.dataset.ef&&cur)saveRota(true)});
function hdScroll(){const h=document.querySelector('.hdfix');if(!h)return;h.classList.toggle('sc',window.scrollY>4);const f=h.querySelector('.fres');if(!f)return;const rb=h.firstElementChild.getBoundingClientRect().bottom;const vis=[...document.querySelectorAll('.filt')].some(e=>{const r=e.getBoundingClientRect();return r.bottom>rb&&r.top<window.innerHeight});f.hidden=vis||window.scrollY<5}
window.addEventListener('scroll',hdScroll,{passive:true});
// Segurar para confirmar: 1 s para gravar, 2 s para apagar. Toque curto só mostra a dica.
const SEG={modo:'',b:null,t0:0,ms:0,raf:0,x:0,y:0,html:'',down:null,trava:false};
const SEG_T={aSalvar:1e3,registrar:1e3,concluir:1e3,pgOk:1e3,pgPago:1e3,salvarCfg:1e3,salvarMeta:1e3,salvarPass:1e3,salvarEmp:1e3,pzSalvar:1e3,pzRetomar:1e3,vrOk:1e3,
 excluirRota:2e3,aDel:2e3,excluirEmp:2e3,agDel:2e3,pzDel:2e3,jnOk:2e3,lixEsvaziar:2e3,excConfirmar:2e3,admQuizDel:2e3,admQuizVelhas:2e3};
const SEG_CONF=['excluirRota','aDel','excluirEmp','agDel','pzDel','jnOk','lixEsvaziar'];
const segBtn=t=>{const b=t&&t.closest&&t.closest('[data-act]');return b&&SEG_T[b.dataset.act]&&!b.disabled?b:null};
let segDicaT=0;function segDica(m){let d=document.getElementById('segDica');if(!d){d=document.createElement('div');d.id='segDica';d.setAttribute('role','status');document.body.appendChild(d)}d.textContent=m;d.hidden=false;clearTimeout(segDicaT);segDicaT=setTimeout(()=>{d.hidden=true},m.length>60?6000:2800)}
function segLimpa(){cancelAnimationFrame(SEG.raf);const b=SEG.b;SEG.b=null;if(b){if(SEG.html)b.innerHTML=SEG.html;const i=b.querySelector('.segBar');if(i)i.remove();b.classList.remove('segOn')}SEG.html=''}
function segVeste(b){b.classList.add('segOn');SEG.html='';if(b.classList.contains('btn')){const w=b.offsetWidth;SEG.html=b.innerHTML;b.textContent=w<220?'Segure…':'Continue segurando…'}const i=document.createElement('span');i.className='segBar';i.setAttribute('aria-hidden','true');b.appendChild(i);}
function segPasso(){const b=SEG.b;if(!b)return;if(!b.isConnected){const d=b.dataset;SEG.b=null;SEG.html='';const nb=[...document.querySelectorAll('[data-act="'+d.act+'"]')].find(x=>['id','k','v','i'].every(q=>x.dataset[q]===d[q]));if(nb){SEG.b=SEG.down=nb;segVeste(nb);SEG.raf=requestAnimationFrame(segPasso)}return}const p=Math.min(1,(performance.now()-SEG.t0)/SEG.ms);const i=b.querySelector('.segBar');if(i)i.style.width=(p*100)+'%';if(p<1){SEG.raf=requestAnimationFrame(segPasso);return}
 segLimpa();SEG.trava=true;const d=document.getElementById('segDica');if(d)d.hidden=true;try{navigator.vibrate&&navigator.vibrate(40)}catch(e){}segExec(b)}
function segExec(b){if(b.dataset.act==='admQuizDel')ADM.qDel=b.dataset.v;if(b.dataset.act==='admQuizVelhas')ADM.qDel='__velhas';SEG.modo='ok';try{b.click()}finally{SEG.modo=''}}
document.addEventListener('pointerdown',e=>{SEG.trava=false;SEG.down=null;if(SEG.b)segLimpa();if(e.button>0||e.isPrimary===false)return;const b=segBtn(e.target);if(!b)return;SEG.down=b;SEG.b=b;SEG.ms=SEG_T[b.dataset.act];SEG.t0=performance.now();SEG.x=e.clientX;SEG.y=e.clientY;
 segVeste(b);SEG.raf=requestAnimationFrame(segPasso)});
document.addEventListener('pointermove',e=>{if(SEG.b&&Math.hypot(e.clientX-SEG.x,e.clientY-SEG.y)>30)segLimpa()},{passive:true});
document.addEventListener('pointerup',()=>{if(SEG.b)segLimpa();if(SEG.trava)setTimeout(()=>{SEG.trava=false},80)});
document.addEventListener('pointercancel',()=>{if(SEG.b)segLimpa();SEG.trava=false});
document.addEventListener('contextmenu',e=>{if(segBtn(e.target))e.preventDefault()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SEG.b)segLimpa()});
document.addEventListener('click',ev=>{if(SEG.modo)return;const para=()=>{ev.stopImmediatePropagation();ev.preventDefault()};if(SEG.trava){SEG.trava=false;para();return}
 const b=segBtn(ev.target);if(!b)return;const a=b.dataset.act;
 // Teclado ou leitor de tela: não dá para segurar, então pergunta antes.
 if(ev.detail===0||SEG.down!==b){if(SEG_CONF.includes(a))return;para();if(window.confirm((b.getAttribute('aria-label')||b.textContent).trim()+'?'))segExec(b);return}
 para();if(SEG_CONF.includes(a)){SEG.modo='dica';try{b.click()}finally{SEG.modo=''}}else segDica('Segure o botão por '+(SEG_T[a]/1e3===1?'1 segundo':'2 segundos')+' para confirmar.')},true);
document.addEventListener('click',async ev=>{if(OF&&ev.target.classList&&ev.target.classList.contains('modal')){$('#modal').innerHTML='';OF=null;return}if(!ev.target.closest('[data-info]')){const p=document.getElementById('infoPop');if(p)p.remove()}const b=ev.target.closest('[data-act],[data-info]');if(!b)return;
 if(b.dataset.info){const k=b.dataset.info;const old=document.getElementById('infoPop');const same=old&&old.dataset.k===k;if(old)old.remove();if(same)return;
  const r=b.getBoundingClientRect();const w=Math.min(280,window.innerWidth-24);const pop=document.createElement('div');pop.id='infoPop';pop.dataset.k=k;pop.setAttribute('role','tooltip');pop.textContent=INFO[k]||'';if(k==='km')pop.insertAdjacentHTML('afterbegin',ODO_SVG);
  let left=r.left+r.width/2-w/2;left=Math.max(12,Math.min(left,window.innerWidth-w-12));const ax=r.left+r.width/2-left;
  pop.style.cssText=`position:absolute;z-index:60;width:${w}px;left:${left+window.scrollX}px;top:${r.bottom+window.scrollY+10}px;background:#1d2b24;color:#fff;font-size:13px;line-height:1.45;border-radius:10px;padding:10px 12px;box-shadow:0 8px 24px rgba(0,0,0,.25)`;
  const ar=document.createElement('span');ar.style.cssText=`position:absolute;top:-6px;left:${ax-6}px;width:12px;height:12px;background:#1d2b24;transform:rotate(45deg)`;pop.appendChild(ar);document.body.appendChild(pop);
  if(pop.getBoundingClientRect().bottom>window.innerHeight-70&&r.top-pop.offsetHeight-10>8){pop.style.top=(r.top+window.scrollY-pop.offsetHeight-10)+'px';ar.style.top='';ar.style.bottom='-6px'}return}
 const a=b.dataset.act,v=b.dataset.v;
 const S=startForm;
 if(a==='modoRota'){const m=v==='simples'?'simples':'detalhado';cfg={...cfg,modoReg:m};ls.set('cfg',cfg);if(base)write(base,{...cfg,tipo:'config'});const naAb=view==='rota'&&!rotaHome&&cur&&!(startForm&&startForm.passada&&!cur.passada);if(naAb){cur.modo=m;edit=null;saveRota(false)}else if(startForm)startForm.modo=m;render();return}
 if(a==='sEmp'){S.empresaId=v;S.estacao='';S.inicio='';S.fim='';render();return}
 if(a==='sEst'){S.estacao=v;S._novaEst=false;render();return}
 if(a==='chipMais'){chipExp[v]=!chipExp[v];render();return}
 if(a==='chipNovo'){if(v==='sEst'){S._novaEst=true;S.estacao=''}else if(v==='sHor'){S._novoHor=true;S.inicio='';S.fim=''}else if(v==='regPick'){cur._novaReg=true;cur.etapas.carregado=cur.etapas.carregado||{};cur.etapas.carregado.regiao=''}render();return}
 if(a==='sHor'){const[i,f]=v.split('-');S.inicio=i;S.fim=f;S._novoHor=false;render();return}
 if(a==='sHoras'){S.horas=v;S._outraH=false;render();return}
 if(a==='sHorasOutra'){S._outraH=true;S.horas='';render();return}
 if(a==='sModo'){S.modoPacotes=v;render();return}
 if(a==='iniciar'){const emp=getEmp(S.empresaId);const er=$('#sErr');if(S.data===hoje()&&rotas.some(r=>r.status==='aberta')){er.textContent='Já existe uma rota em andamento. Conclua ou exclua essa rota antes, ou escolha outra data.';return}rotaHome=false;if(!emp){er.textContent='Escolha a empresa.';return}
  const r={id:uidGen(),data:S.data||hoje(),empresaId:emp.id,empresaNome:emp.nome,forma:emp.forma,status:'aberta',etapas:{},modo:S.modo==='simples'?'simples':'detalhado',modoPacotes:emp.forma==='pacote'?S.modoPacotes:'carregados',consumo:cfg.consumo,preco:cfg.preco,criado:Date.now(),
   auxilio:emp.auxAtivo?{ativo:true,tipo:emp.auxTipo==='km'?'km':'fixo',valor:emp.auxValor}:{ativo:false}};
  let empMud=false;const e2=JSON.parse(JSON.stringify(emp));
  if(emp.forma==='bloco'){if(!S.estacao.trim()||!S.inicio||!S.fim||!isFinite(dec(S.valor))){er.textContent='Preencha estação, início, fim e valor da oferta.';return}
   r.bloco={estacao:S.estacao.trim(),inicio:S.inicio,fim:S.fim,valor:S.valor};
   if(!(e2.estacoes||[]).includes(r.bloco.estacao)){e2.estacoes=[...(e2.estacoes||[]),r.bloco.estacao];empMud=true}
   const hk=S.inicio+'-'+S.fim;if(!(e2.horarios||[]).includes(hk)){e2.horarios=[...(e2.horarios||[]),hk];empMud=true}}
  else{let vd=valorDia(emp,r.data);if(!isFinite(vd)){vd=dec(S.valorUnit);if(!isFinite(vd)){er.textContent='Informe o valor.';return}if(isDomingo(r.data))e2.valorDomingo=S.valorUnit;else e2.valorSemana=S.valorUnit;empMud=true}r.valorUnit=String(vd).replace('.',',');
   if(emp.forma==='hora'&&S.horas){const h=dec(S.horas);if(!(h>0&&h<=24)){er.textContent='Informe as horas do bloco em número, ex.: 4.';return}r.horasBloco=String(h).replace('.',',');const hv=r.horasBloco;if(!(e2.horasBlocos||['6','4','3','2','1']).includes(hv)){e2.horasBlocos=[...(e2.horasBlocos&&e2.horasBlocos.length?e2.horasBlocos:['6','4','3','2','1']),hv];empMud=true}}}
  if(empMud)saveEmp(e2);
  if(r.data>hoje()){r.status='agendada';cur=null;startForm=null;saveRota0(r);location.hash='#inicio';render();return}
  {const ag=rotas.find(x=>x.status==='agendada'&&x.empresaId===r.empresaId&&x.data===r.data);if(ag)r._substitui=ag.id}
  if(r.data<hoje()){r.passada=true;r.status='rascunho'}else{r.status='rascunho';r.etapas={}}cur=r;startForm=null;edit=null;saveRota(true);render();window.scrollTo(0,0);return}
 if(a==='novaPass'){cur=null;startForm={empresaId:empresas.length===1?empresas[0].id:'',data:'',estacao:'',inicio:'',fim:'',valor:'',modoPacotes:'carregados',valorUnit:'',passada:true};location.hash='#rota';render();return}
 if(a==='cancelPass'){startForm=null;location.hash='#rotas';return}
 if(a==='salvarPass'){const er=$('#passErr');const e=cur.etapas;['casa','base','carregado','ultima','retorno'].forEach(k=>e[k]=e[k]||{});
  if(cur.modo==='simples'){e.pacotes=e.pacotes||{};const fl=[];if(!isFinite(numKm(e.casa.km)))fl.push('km da saída de casa');if(!isFinite(numKm(e.retorno.km)))fl.push('km da chegada em casa');if(cur.forma==='pacote'&&!isFinite(num(e.pacotes.carregados)))fl.push('pacotes carregados');if(cur.forma==='hora'&&!(horasDe(cur)>0)&&(!e.casa.hora||!e.retorno.hora))fl.push('horários de saída e chegada');
   if(fl.length){er.textContent='Falta: '+fl.join(', ')+'.';return}if(numKm(e.retorno.km)<numKm(e.casa.km)){er.textContent='O km da chegada está menor que o da saída. Confira.';return}
   e.casa.ok=true;e.retorno.ok=true;if(isFinite(num(e.pacotes.carregados)))e.pacotes.ok=true;cur.status='fechada';delete cur.passada;saveRota(true);ls.rm('rota-'+cur.id);cur=null;location.hash='#rotas';return}
  if(!e.carregado.km&&e.base.km)e.carregado.km=e.base.km;
  const faltam=[];if(!isFinite(numKm(e.base.km)))faltam.push('km da base');if(!isFinite(numKm(e.ultima.km)))faltam.push('km da última entrega');if(cur.forma==='pacote'&&cur.modoPacotes!=='entregues'&&!isFinite(num(e.carregado.pacotes)))faltam.push('pacotes carregados');if(cur.forma==='pacote'&&cur.modoPacotes==='entregues'&&!isFinite(num(cur.entregues)))faltam.push('pacotes entregues');if(cur.forma==='hora'&&(!e.base.hora||!e.ultima.hora))faltam.push('horários da base e da última entrega');
  if(faltam.length){er.textContent='Falta: '+faltam.join(', ')+'.';return}
  const kms=ET(cur).map(([k])=>numKm(e[k].km)).filter(isFinite);if(kms.some((x,i)=>i&&x<kms[i-1])){er.textContent='Algum km está menor que o da etapa anterior. Confira.';return}
  ET(cur).forEach(([k])=>{if(isFinite(numKm(e[k].km)))e[k].ok=true});regSalvar();cur.status='fechada';delete cur.passada;saveRota(true);ls.rm('rota-'+cur.id);cur=null;location.hash='#rotas';return}
 if((a==='corrigir'||a==='excluirRota')&&travada(cur))return;
 if(a==='corrigir'){edit=b.dataset.k;cur.etapas[edit]=cur.etapas[edit]||{};render();return}
 if(a==='pular'){const k=b.dataset.k;cur.etapas[k]={...(cur.etapas[k]||{}),pulado:true};edit=null;const nx=ET(cur).find(([x])=>!cur.etapas[x]?.ok&&!cur.etapas[x]?.pulado);if(nx){cur.etapas[nx[0]]=cur.etapas[nx[0]]||{}}saveRota(true);render();return}
 if(a==='horaEdit'){const e=cur.etapas[b.dataset.k]=cur.etapas[b.dataset.k]||{};e.horaEdit=true;if(!e.hora)e.hora=agora();render();const el=document.querySelector(`[data-ef="${b.dataset.k}.hora"]`);if(el)el.focus();return}
 if(a==='kmCarrEdit'){cur.kmCarrEdit=true;const c=cur.etapas.carregado=cur.etapas.carregado||{};if(!c.km)c.km=cur.etapas.base?.km||'';render();return}
 if(a==='regOk'){cur.etapas.carregado.regiaoOk=true;saveRota(true);render();return}
 if(a==='regEdit'){cur.editRegiao=true;render();return}
 if(a==='regPick'){cur._novaReg=false;cur.etapas.carregado=cur.etapas.carregado||{};cur.etapas.carregado.regiao=v;saveRota(true);render();return}
 if(a==='registrar'){const k=b.dataset.k;const e=cur.etapas[k]=cur.etapas[k]||{};const er=$('#stErr');
  if(pausaAberta(cur)&&(k==='ultima'||k==='retorno')){er.textContent='A rota está pausada. Toque em “Retomar rota” antes.';return}
  if(k==='pacotes'){const c=num(e.carregados),d=num(e.devolvidos);if(!isFinite(c)){er.textContent='Informe os pacotes carregados.';return}if(isFinite(d)&&d>c){er.textContent='Os devolvidos são mais que os carregados. Confira.';return}
   e.ok=true;delete e.pulado;edit=null;const nx=ET(cur).find(([x])=>!cur.etapas[x]?.ok&&!cur.etapas[x]?.pulado);if(nx){cur.etapas[nx[0]]=cur.etapas[nx[0]]||{}}saveRota(true);render();return}
  if(k==='carregado'&&!cur.kmCarrEdit&&cur.etapas.base?.km)e.km=cur.etapas.base.km;
  const kmOpc=modoV(cur.data).bike&&!(e.km||'').trim();if(kmOpc)e.km='';
  if(!kmOpc&&(!e.km||!isFinite(numKm(e.km)))){er.textContent=k==='carregado'?'Registre antes a chegada na base (o km é o mesmo).':'Informe o km do painel.';return}if(!e.horaEdit||!e.hora)e.hora=e.horaEdit&&e.hora?e.hora:(e.ok&&e.hora?e.hora:agora());delete e.horaEdit;
  const prev=ET(cur).slice(0,ET(cur).findIndex(([x])=>x===k)).map(([x])=>numKm(cur.etapas[x]?.km)).filter(isFinite);if(!kmOpc&&prev.length&&numKm(e.km)<Math.max(...prev)){er.textContent='O km está menor que o de uma etapa anterior. Confira o número.';return}
  if(k==='carregado'){if(cur.modoPacotes!=='entregues'&&!isFinite(num(e.pacotes))){er.textContent='Informe os pacotes carregados.';return}
   const emp=getEmp(cur.empresaId);const rg=(e.regiao||'').trim();if(rg&&emp&&emp.regiaoTipo!=='fixa'&&!(emp.regioes||[]).some(x=>x.toLowerCase()===rg.toLowerCase())){const e2=JSON.parse(JSON.stringify(emp));e2.regioes=[...(e2.regioes||[]),rg];saveEmp(e2)}
   if(rg&&emp&&emp.regiaoTipo==='fixa'&&!emp.regiaoFixa){const e2=JSON.parse(JSON.stringify(emp));e2.regiaoFixa=rg;saveEmp(e2)}}
  e.ok=true;delete e.pulado;edit=null;cur.editRegiao=false;
  if(cur.status==='rascunho'){cur.status='aberta';if(cur._substitui){const sid=cur._substitui;del(rotaRef(sid));rotas=rotas.filter(x=>x.id!==sid);delete cur._substitui}}
  const nx=ET(cur).find(([x])=>!cur.etapas[x]?.ok&&!cur.etapas[x]?.pulado);if(nx){cur.etapas[nx[0]]=cur.etapas[nx[0]]||{}}
  saveRota(true);render();return}
 if(a==='guiaNf'){E.nf=v==='1';E._passo=E.nf?'cnpj':'lista';render();return}
 if(a==='guiaVolta'){E._passo='nf';render();return}
 if(a==='guiaZero'){E._prev='lista';E._passo='form';render();return}
 if(a==='guiaVoltaForm'){const pv=E._prev||'nf';E={id:E.id,_novo:true,_passo:pv,forma:'',regiaoTipo:'aleatoria',regioes:[],estacoes:[],horarios:[],feriados:[],nf:E.nf,cnpj:pv==='cnpj'?E.cnpj:'',nome:pv==='lista'?E.nome:''};render();window.scrollTo(0,0);return}
 if(a==='guiaSemCnpj'){if(E._q&&!E.nome)E.nome=E._q.trim();E._q='';E.cnpj='';E._semCnpj=true;E._prev='cnpj';E._passo='form';render();return}
 if(a==='guiaCont'){const d=soDig(E.cnpj);const cat=guiaCat(d);const i=cnpjInfo.d===d?cnpjInfo:{};if(cat){catCarregar(cat);E.nf=true}else if(i.st==='ok'&&!E.nome)E.nome=tCase(i.fant||i.razao);E.cnpj=cnpjFmt(d);E._prev='cnpj';E._passo='form';render();window.scrollTo(0,0);return}
 if(a==='cnpjNome'){const i=cnpjInfo;if(E&&i.st==='ok'){E.nome=tCase(v==='f'?i.fant:i.razao);const x=document.querySelector('[data-xf=nome]');if(x)x.value=E.nome;const c=$('#catBox');if(c)c.innerHTML=catBoxHtml()}return}
 if(a==='admVagaSt'){const n=b.dataset.k,novo=v;const d=(window._vagaDocs||{})[n];if(!d||n==='1')return;const ir=()=>db.doc('vagas/'+n).update({status:novo}).then(()=>{d.status=novo;render()}).catch(()=>{ADM.err='Não consegui mudar a vaga. Confira se as regras novas do Firebase foram publicadas.';render()});
  if(novo==='bloqueado')confirmar('Bloquear '+(d.email||'esta conta')+'? A pessoa perde o acesso ao app na hora, mas os dados dela ficam guardados.',ir,'Bloquear');else ir();return}
 if(a==='admLim'){const novo=Math.max(1,Math.min(20,vagaMax+parseInt(v,10)));if(novo===vagaMax)return;const antes=vagaMax;vagaMax=novo;render();db.doc('config/vagas').set({max:novo}).catch(e=>{vagaMax=antes;ADM.err='Não consegui mudar o limite ('+((e&&e.code)||'erro')+'). Confira se as regras novas do Firebase foram publicadas.';render()});return}
 if(a==='admVagaDel'){const n=b.dataset.k;const d=(window._vagaDocs||{})[n];if(!d||n==='1')return;confirmar('Liberar a vaga '+n+' ('+(d.email||'sem e-mail')+')? A pessoa sai do app e a vaga fica livre para outra conta. Se ela entrar de novo, volta como “Aguardando aprovação”.',()=>{db.doc('donos/'+d.uid).delete().catch(()=>{}).then(()=>db.doc('vagas/'+n).delete()).then(()=>{delete window._vagaDocs[n];render()}).catch(()=>{ADM.err='Não consegui liberar a vaga. Confira se as regras novas do Firebase foram publicadas.';render()})},'Liberar');return}
 if(a==='capiAbrir'){capiAbrir();return}
 if(a==='capiFechar'){capiFechar();return}
 if(a==='capiTipo'){const t=$('#capiTxt')?.value||'';capiTipo=v;capiForm();const n=$('#capiTxt');if(n){n.value=t;n.focus()}return}
 if(a==='capiEnviar'){capiEnviar();return}
 if(a==='admFbF'){ADM.fbF=v;render();return}
 if(a==='admFbTrat'){fbTratAbrir(v,b.dataset.k);return}
 if(a==='fbTratChip'){const t=$('#fbTratTxt');if(t){t.value=t.value.trim()?t.value.trim()+' '+v:v;t.focus()}return}
 if(a==='fbTratOk'){fbTratSalvar();return}
 if(a==='admFbReab'){const f=(ADM.fb||[]).find(x=>x._id===v);if(!f)return;delete ADM.fbErr[v];db.collection('feedback').doc(v).update({status:'novo'}).then(()=>{f.status='novo';db.collection('feedbackHist').doc(v).delete().catch(()=>{});ADM.hist=(ADM.hist||[]).filter(x=>x._id!==v);render()}).catch(e=>{ADM.fbErr[v]='Não consegui reabrir ('+((e&&e.code)||'erro')+'). Confira se as regras novas foram publicadas.';render()});return}
 if(a==='admQuizMais'){ADM.qMais=!ADM.qMais;render();return}
 if(a==='admQuizDel'){if(ADM.qDel!==v){ADM.qDel=v;render();return}ADM.qDel='';db.collection('quiz').doc(v).delete().then(()=>{ADM.quiz=(ADM.quiz||[]).filter(x=>x._id!==v);render()}).catch(()=>{ADM.quizErr='Não consegui apagar. Tente de novo.';render()});return}
 if(a==='admQuizVelhas'){if(ADM.qDel!=='__velhas'){ADM.qDel='__velhas';render();return}ADM.qDel='';const vs=qzVelhas();Promise.all(vs.map(x=>db.collection('quiz').doc(x._id).delete().then(()=>x._id,()=>null))).then(ids=>{const ap=new Set(ids.filter(Boolean));ADM.quiz=(ADM.quiz||[]).filter(x=>!ap.has(x._id));render()});return}
 if(a==='admTog'){admOpen.has(v)?admOpen.delete(v):admOpen.add(v);render();return}
 if(a==='admRecarregar'){ADM.stats=null;admLoad();render();return}
 if(a==='admRem'){const c=catTodos.find(x=>x._id===v);if(!c)return;confirmar('Remover “'+c.nome+'” do catálogo? Ela some da lista de sugestões para todos e não volta sozinha.',()=>{db.collection('catalogo').doc(v).set({removido:true,removidoEm:Date.now()},{merge:true}).then(()=>{c.removido=true;catalogo=catTodos.filter(x=>!x.removido);render()}).catch(()=>{ADM.err='Não consegui remover. Confira se as regras novas do Firebase foram publicadas.';render()})},'Remover');return}
 if(a==='admRest'){const c=catTodos.find(x=>x._id===v);if(!c)return;db.collection('catalogo').doc(v).set({removido:false},{merge:true}).then(()=>{c.removido=false;catalogo=catTodos.filter(x=>!x.removido);render()}).catch(()=>{});return}
 if(a==='catSug'){const c=catalogo.find(x=>normNome(x.nome)===v);if(!c||!E)return;const d=soDig(c.cnpj);if(d.length===14&&cnpjOk(d)){E._q='';E.cnpj=cnpjMask(d);render();if(cnpjInfo.d!==d)cnpjBuscar(d)}else{uso('catUsados',normNome(c.nome));catCarregar(c);E._prev='cnpj';E._passo='form';render();window.scrollTo(0,0)}return}
 if(a==='catUsar'){const c=catalogo.find(x=>normNome(x.nome)===v);if(c&&E){uso('catUsados',normNome(c.nome));catCarregar(c);E._prev=E._passo==='cnpj'?'cnpj':'lista';E._passo='form';render();window.scrollTo(0,0)}return}
 if(a==='pzNova'){if(travada(cur))return;pzForm={km:'',hora:b.dataset.full?'':agora(),kmVolta:'',horaVolta:'',full:!!b.dataset.full};render();return}
 if(a==='pzCancel'){pzForm=null;render();return}
 if(a==='pzEdit'){if(travada(cur))return;const i=+b.dataset.i;const p=(cur.pausas||[])[i];if(!p)return;pzForm={idx:i,aberta:!p.horaVolta,full:!!p.horaVolta,km:p.km||'',hora:p.hora||'',kmVolta:p.kmVolta||'',horaVolta:p.horaVolta||''};render();return}
 if(a==='pzSalvar'){uso('acoes','pausa');if(travada(cur))return;const er=$('#pzErr');const f=pzForm;if(!isFinite(numKm(f.km))){er.textContent='Informe o km do painel.';return}if(!f.hora){er.textContent='Informe a hora.';return}
  if(f.full){if(!isFinite(numKm(f.kmVolta))||!f.horaVolta){er.textContent='Informe o km e a hora da volta.';return}if(numKm(f.kmVolta)<numKm(f.km)){er.textContent='O km da volta está menor que o da pausa.';return}}
  const np=f.full?{km:f.km,hora:f.hora,kmVolta:f.kmVolta,horaVolta:f.horaVolta}:{km:f.km,hora:f.hora};if(f.idx>=0){cur.pausas=(cur.pausas||[]).map((p,j)=>j===f.idx?np:p);uso('acoes','pausaEditada')}else cur.pausas=[...(cur.pausas||[]),np];pzForm=null;saveRota(true);render();return}
 if(a==='pzRetomar'){const ab=pausaAberta(cur);if(!ab||travada(cur))return;const er=$('#pzErr');const f=pzForm||{};const kv=f.kmVolta;const hv=f.horaVolta||agora();
  if(!isFinite(numKm(kv))){er.textContent='Informe o km do painel ao retomar.';return}if(numKm(kv)<numKm(ab.km)){er.textContent='O km está menor que o da pausa ('+ab.km+'). Confira.';return}
  ab.kmVolta=kv;ab.horaVolta=hv;pzForm=null;saveRota(true);render();return}
 if(a==='pzDel'){if(travada(cur))return;const i=+b.dataset.i;confirmar('Remover esta pausa? O tempo e o km dela voltam a contar na rota.',()=>{cur.pausas.splice(i,1);saveRota(true);render()},'Remover');return}
 if(a==='jnAbrir'){jnOpen=true;jnSel='';render();return}
 if(a==='jnFechar'){jnOpen=false;jnSel='';render();return}
 if(a==='jnSel'){jnSel=v;render();return}
 if(a==='jnOk'){uso('acoes','juntar');const o=juntarCands().find(x=>x.id===jnSel);if(!o)return;const{m,apaga}=juntarRotas(cur,o);
  confirmar('Juntar as duas rotas em uma só? A segunda rota será apagada.',()=>{const mid=m.id;if(apaga===cur.id){}cur=m;delete cur._ver;cur.status='fechada';saveRota(true);del(rotaRef(apaga));ls.rm('rota-'+apaga);rotas=rotas.filter(x=>x.id!==apaga);jnOpen=false;jnSel='';cur._ver=true;render()},'Juntar');return}
 if(a==='voltarRota'){if(!cur||travada(cur))return;vrAbrir();return}
 if(a==='vrOk'){if(!cur||travada(cur))return;const f=vrFim(cur);const er=$('#vrErr');const km=($('#vrKm').value||'').trim(),h=$('#vrHora').value;
  if(!isFinite(numKm(km))){er.textContent='Informe o km do painel agora.';return}if(numKm(km)<numKm(f.km)){er.textContent='O km está menor que o do fim da rota ('+f.km+'). Confira.';return}if(!h){er.textContent='Informe a hora.';return}if(h<f.hora){er.textContent='A hora está antes do fim da rota ('+f.hora+').';return}
  cur.pausas=[...(cur.pausas||[]),{km:f.km,hora:f.hora,kmVolta:km,horaVolta:h}];const reab=cur.modo==='simples'?['retorno']:['ultima','retorno'];reab.forEach(k=>{cur.etapas[k]={}});
  cur.status='aberta';delete cur._ver;delete cur.passada;rvDados=false;$('#modal').innerHTML='';uso('acoes','voltarRota');saveRota(true);render();window.scrollTo(0,0);return}
 if(a==='concluir'){uso('acoes','rotaConcluida');setTimeout(catSync,800);cur.status='fechada';delete cur._agOrig;saveRota(true);ls.rm('rota-'+cur.id);location.hash='#inicio';cur=null;return}
 if(a==='abrir'){const r=rotas.find(x=>x.id===b.dataset.id);pzForm=null;rvDados=false;jnOpen=false;jnSel='';if(r){if(view==='rotas'||view==='inicio'){voltaY={v:view,y:window.scrollY,id:r.id};rvDe=view}cur=JSON.parse(JSON.stringify(r));cur._ver=true;edit=null;view='rota';history.pushState(null,'','#rota');render();window.scrollTo(0,0)}return}
 if(a==='excluirRota'&&cur&&cur.status==='rascunho'){cur=null;rotaHome=true;render();return}
 if(a==='excluirRota'){confirmar('Excluir esta rota? Ela vai para a lixeira e pode ser restaurada por 30 dias (Histórico → Lixeira).',()=>{const id=cur.id;const r=rotas.find(x=>x.id===id)||cur;const x={...r,excluida:true,excluidaEm:Date.now()};delete x._ver;delete x.passada;write(rotaRef(id),x);ls.rm('rota-'+id);rotas=rotas.filter(y=>y.id!==id);lixeira=[...lixeira.filter(y=>y.id!==id),x];cur=null;uso('acoes','rotaExcluida');location.hash='#inicio';render();toast('Rota de '+dataBR(x.data).slice(0,5)+' excluída','lixDesfazer',id)},'Excluir');return}
 if(a==='lixDesfazer'||a==='lixRestaurar'){const id=b.dataset.id;const r=lixeira.find(x=>x.id===id);if(!r)return;const x={...r};delete x.excluida;delete x.excluidaEm;write(rotaRef(id),x);lixeira=lixeira.filter(y=>y.id!==id);rotas=[x,...rotas];const t=document.getElementById('toast');if(t)t.hidden=true;uso('acoes','rotaRestaurada');render();if(a==='lixRestaurar')toast('Rota de '+dataBR(x.data).slice(0,5)+' restaurada');return}
 if(a==='lixEsvaziar'){confirmar('Apagar de vez as '+lixeira.length+' rotas da lixeira? Isso não pode ser desfeito.',()=>{lixeira.forEach(r=>del(rotaRef(r.id)));lixeira=[];render()},'Apagar de vez');return}
 // empresa
 if(a==='xset'){E[b.dataset.k]=b.dataset.k==='nf'?v==='1':v;render();return}
 if(a==='xtoggle'){E[b.dataset.k]=!E[b.dataset.k];render();return}
 if(a==='xadd'){const k=b.dataset.k;const inp=$('#add-'+k);const val=inp.value.trim();if(!val)return;if(k==='horarios'&&!/^\d{1,2}:\d{2}-\d{1,2}:\d{2}$/.test(val.replace(/[–\s]/g,m=>m==='–'?'-':''))){$('#xErr').textContent='Use o formato 19:00-22:30.';return}
  if(k==='horasBlocos'){const h=dec(val.replace(/h/i,''));if(!(h>0&&h<=24)){$('#xErr').textContent='Informe as horas em número, ex.: 4.';return}const hv=String(h).replace('.',',');if(!(E[k]||[]).includes(hv))E[k]=[...(E[k]||[]),hv];render();return}
  E[k]=[...(E[k]||[]),k==='horarios'?val.replace(/\s/g,'').replace('–','-'):val];render();return}
 if(a==='xrm'){const k=b.dataset.k;E[k]=(E[k]||[]).filter((_,i)=>i!==+b.dataset.i);render();return}
 if(a==='calNav'){calMes=new Date(calMes.getFullYear(),calMes.getMonth()+(+v),1);render();return}
 if(a==='calDia'){const d=b.dataset.d;if((E.feriados||[]).some(f=>f.data===d)&&!calSel.has(d)){calSel.add(d)}else calSel.has(d)?calSel.delete(d):calSel.add(d);render();return}
 if(a==='calAplicar'){const val=$('#calVal').value;if(!isFinite(dec(val))){return}const m=new Map((E.feriados||[]).map(f=>[f.data,f.valor]));calSel.forEach(d=>m.set(d,val));E.feriados=[...m].map(([data,valor])=>({data,valor}));calSel=new Set();render();return}
 if(a==='ferRm'){E.feriados=(E.feriados||[]).filter(f=>f.data!==b.dataset.d);render();return}
 if(a==='salvarEmp'){const er=$('#xErr');if(!(E.nome||'').trim()){er.textContent='Informe o nome da empresa.';return}if(!E.forma){er.textContent='Escolha a forma de pagamento.';return}
  if(soDig(E.cnpj)&&!cnpjOk(E.cnpj)){er.textContent='Esse CNPJ não é válido. Confira os números ou apague o campo.';return}if(E.cnpj){if(!cnpjOk(E.cnpj)&&!E.nf){er.textContent='Esse CNPJ não é válido. Confira os números ou apague o campo.';return}E.cnpj=cnpjFmt(E.cnpj)}
  E.nome=E.nome.trim();if(calSel.size){er.textContent='Você marcou datas no calendário: toque em Aplicar antes de salvar.';return}
  const ok=await saveEmp(E);if(ok===false&&base){er.textContent='Não consegui salvar agora. Tente de novo.';return}setTimeout(catSync,300);
  if(!base){er.textContent='Sem conexão com o banco de dados: não dá para salvar empresas agora.';return}
  const i=empresas.findIndex(x=>x.id===E.id);const c={...E};delete c._novo;if(i>=0)empresas[i]=c;else empresas.push(c);E=null;location.hash='#empresas';return}
 if(a==='excluirEmp'){confirmar('Excluir esta empresa? As rotas já registradas continuam no histórico.',()=>{del(empRef(E.id));empresas=empresas.filter(x=>x.id!==E.id);E=null;location.hash='#empresas'});return}
 if(a==='colar')return colar();
 if(a==='aTipo'){A.tipo=v;render();return}
 if(a==='aLocal'){A.local=v;if(v==='casa'&&!A.preco&&dec(cfg.precoE)>0){A.preco=cfg.precoE;A._tarifa=true}render();return}
 if(a==='aCheio'){A.cheio=v==='1';render();return}
 if(a==='aNovo'){A=null;render();return}
 if(a==='aEdit'){const x=abast.find(y=>y.id===b.dataset.id);if(x){A={...x};render();if(!A.trip)tripAuto();window.scrollTo(0,0)}return}
 if(a==='aSalvar'){uso('acoes','abastecimento');const er=$('#aErr');const p=dec(A.preco),v=dec(A.valor);let l=dec(A.litros);
  if(!A.data){er.textContent='Informe a data.';return}if(!(p>0)){er.textContent='Informe o '+UN().preco.toLowerCase()+'.';return}if(!(l>0)&&!(v>0)){er.textContent='Informe o valor total ou os litros.';return}
  if(!A.cheio&&!A.odo){er.textContent='No abastecimento parcial, informe o km do painel: é com ele que o app calcula o consumo.';return}
  if(!(l>0))l=v/p;const rec={id:A.id||uidGen(),data:A.data,odo:A.odo||'',tipo:modoV().ele?'eletrico':(A.tipo||'gasolina'),...(modoV().ele&&A.local?{local:A.local}:{}),preco:A.preco,litros:fmt2(l),valor:v>0?A.valor:fmt2(l*p),cheio:!!A.cheio,trip:A.trip||'',criado:A.criado||Date.now()};
  if(!base){er.textContent='Sem conexão com o banco de dados: tente de novo em instantes.';return}
  const ok=await write(base.collection('abast').doc(rec.id),rec);if(ok===false){er.textContent='Não consegui salvar. Tente de novo.';return}
  const i=abast.findIndex(y=>y.id===rec.id);if(i>=0)abast[i]=rec;else abast.push(rec);A=null;render();if(rec.cheio)document.getElementById('tanque')?.scrollIntoView({block:'center'});return}
 if(a==='aDel'){const id=A.id;confirmar('Excluir este abastecimento?',()=>{del(base.collection('abast').doc(id));abast=abast.filter(x=>x.id!==id);A=null;render()});return}
 if(a==='agStart'){const r=rotas.find(x=>x.id===b.dataset.id);if(!r)return;if(rotas.some(x=>x.status==='aberta')&&r.data>=hoje())return;rotaHome=false;cur=JSON.parse(JSON.stringify(r));if(!cur.modo)cur.modo=cfg.modoReg||'detalhado';cur._agOrig=JSON.parse(JSON.stringify(r));startForm=null;if(r.data<hoje()){cur.status='rascunho';cur.passada=true;cur.etapas={}}else{cur.status='rascunho';cur.data=hoje();cur.etapas={}}edit=null;saveRota(true);location.hash='#rota';render();return}
 if(a==='rotaHome'){if(cur&&cur.status==='rascunho'){cur=null;rotaHome=true;render();window.scrollTo(0,0);return}if(cur&&cur._agOrig&&!ET(cur).some(([k])=>cur.etapas[k]?.ok)){const o=cur._agOrig;saveRota0(o);ls.rm('rota-'+o.id)}rotaHome=true;cur=null;render();window.scrollTo(0,0);return}
 if(a==='rotaCont'){const r=rotas.find(x=>x.id===b.dataset.id);rotaHome=false;startForm=null;if(r){cur=JSON.parse(JSON.stringify(r));edit=null}render();return}
 if(a==='agVoltar'){const algo=ET(cur).some(([k])=>cur.etapas[k]?.ok);const go=()=>{const o=cur._agOrig;cur=null;saveRota0(o);ls.rm('rota-'+o.id);render()};if(algo)confirmar('Voltar para os agendados? O que você já registrou nesta rota será apagado.',go,'Voltar');else go();return}
 if(a==='agDel'){const id=b.dataset.id;confirmar('Excluir este agendamento?',()=>{del(rotaRef(id));rotas=rotas.filter(x=>x.id!==id);render()});return}
 if(a==='pgOpen'){const id=b.dataset.id;pgOpen.has(id)?pgOpen.delete(id):pgOpen.add(id);render();return}
 if(a==='pgEmp'){pgEmp=v;render();return}
 if(a==='xUtil'){E.soUtil=E.soUtil===false;render();return}
 if(a==='xDia'){E.diaSemana=v;render();return}

 if(a==='histTog'){histOpen=!histOpen;render();return}
 if(a==='anModo'){anModo=v;render();return}
 if(a==='anMais'){anMais=!anMais;render();return}
 if(a==='baixarJson'){baixarJson();return}
 if(a==='enviarJson'){envAbrir();return}
 if(a==='envOk'){$('#modal').innerHTML='';enviarJson();return}
 if(a==='envFechar'){$('#modal').innerHTML='';return}
 if(a==='excAbrir'){excAbrir();return}
 if(a==='excConfirmar'){excluirConta();return}
 if(a==='excFechar'){if(!excluindo)$('#modal').innerHTML='';return}
 if(a==='excFim'){location.replace(location.pathname);return}
 if(a==='privOk'){cfg={...cfg,privOk:Date.now()};ls.set('cfg',cfg);$('#modal').innerHTML='';if(base)write(base,{...cfg,tipo:'config'});return}
 if(a==='sair'){confirmar('Sair da conta neste aparelho?',()=>{ls.rm(bioKey());firebase.auth().signOut().then(()=>location.reload())},'Sair');return}
 if(a==='login'||a==='cadastro'||a==='esqueci'){authAct(a);return}
 if(a==='libRecheck'){location.reload();return}
 if(a==='libSair'){firebase.auth().signOut().then(()=>location.reload());return}
 if(a==='bioAtivar'){bioAtivar();return}
 if(a==='bioDesativar'){ls.rm(bioKey());bioNote='Digital desativada neste aparelho.';render();return}
 if(a==='bioUnlock'){bioUnlock();return}
 if(a==='bioSenha'){ls.rm(bioKey());firebase.auth().signOut().then(()=>location.reload());return}
 if(a==='jaConfirmei'||a==='reenviar'||a==='sairVerif'){verifAct(a);return}
 if(a==='authModo'){authModo=b.dataset.v;authMsg='';render();return}
 if(a==='hPer'){maisOpen='';hPer=v;hLim=50;render();return}
 if(a==='hMais'){hMais=true;render();return}
 if(a==='hEmp'){hEmp=v;hLim=50;render();return}
 if(a==='hMaisRotas'){hLim+=50;render();return}
 if(a==='abExp'){abExp=!abExp;render();return}
 if(a==='nfTog'){nfOpen=!nfOpen;render();return}
 if(a==='menu'){menuOpen=!menuOpen;render();return}
 if(a==='swap'){swap=!swap;cardOff=0;render();return}
 if(a==='cardHoje'){cardOff=0;render();return}
 if(a==='metaPer'){cfg={...cfg,metaPer:v};render();return}
 if(a==='salvarMeta'){const mm=$('#cfgMetaMes').value.trim(),ms=$('#cfgMetaSem').value.trim();if((mm&&!(dec(mm)>0))||(ms&&!(dec(ms)>0))){$('#metaMsg').textContent='Use números maiores que zero.';return}cfg={...cfg,metaMes:mm,metaSem:ms,meta:mm,metaPer:'mes'};ls.set('cfg',cfg);if(base)await write(base,{...cfg,tipo:'config'});$('#metaMsg').textContent='Metas salvas.';return}
 if(a==='maisTog'){maisOpen=maisOpen===v?'':v;render();return}
 if(a==='perSet'){maisOpen='';const o=PS[b.dataset.k];o.p=v;o.n=0;if(b.dataset.k==='pg')pgRecExp=false;render();return}
 if(a==='perMais'){PS[b.dataset.k].mais=true;render();return}
 if(a==='perNav'){const o=PS[b.dataset.k];o.n=Math.min(0,o.n+(+v));if(b.dataset.k==='pg')pgRecExp=false;render();return}
 if(a==='pgRecExp'){pgRecExp=!pgRecExp;render();return}
 if(a==='rvDados'){rvDados=!rvDados;edit=null;render();return}
 if(a==='anReg'){anRegOpen.has(v)?anRegOpen.delete(v):anRegOpen.add(v);render();return}
 if(a==='anMaisEmp'){anMaisEmp=!anMaisEmp;render();return}
 if(a==='anOpen'){anOpen.has(v)?anOpen.delete(v):anOpen.add(v);render();return}
 if(a==='pgNf'){setPag(b.dataset.id,{nfEnviada:true,nfData:hoje()});return}
 if(a==='dicaSem'){dicaSem=dicaSem==='esta'?null:'esta';render();return}
 if(a==='ofAbrir'){const e0=getEmp(startForm?.empresaId)||empresas.find(e=>e.forma==='bloco')||empresas[0];const px=v==='prox';OF={empId:e0?.id,step:1,dt:px?addDias(hoje(),1):hoje(),v:'',h:3.5,p:'',hr:'',vu:'',exp:false,err:''};uso('acoes','valeApena');ofSheet();return}
 if(a==='ofEmp'){if(OF.empId!==v){OF.vu='';OF.p='';OF.hr='';OF.v='';OF.fim=false}OF.empId=v;OF.err='';OF.step=OF.fim?5:2;ofSheet();return}
 if(a==='ofDt'){const d=v==='h'?hoje():v==='a'?addDias(hoje(),1):OF.dt;if(d!==OF.dt)OF.vu='';OF.dt=d;OF.outra=v==='o';ofSheet();return}
 if(a==='ofH'){OF.h=parseFloat(v);OF.step=OF.fim?5:4;ofSheet();return}
 if(a==='ofCont'){const er=ofValida();OF.err=er;if(!er){OF.step=OF.step>=4||OF.fim?5:OF.step+1;if(OF.step===5)OF.fim=true}ofSheet();return}
 if(a==='ofVolta'){OF.err='';OF.step=Math.max(1,OF.step-1);ofSheet();return}
 if(a==='ofStep'){OF.err='';OF.step=parseInt(v,10);ofSheet();return}
 if(a==='ofExp'){OF.exp=!OF.exp;ofSheet();return}
 if(a==='ofNr'){const G=metaGuia(OF.nr,OF.dt);if(G&&!G.batida){OF.nr=Math.max(1,Math.min(14,G.rest+parseInt(v,10)))}ofSheet();return}
 if(a==='ofFechar'){$('#modal').innerHTML='';OF=null;return}
 if(a==='pgAbrir'){pgAbrir(b.dataset.id);return}
 if(a==='pgDiaSet'){const i=$('#pgDia');if(i)i.value=v;const e=$('#pgErr');if(e)e.textContent='';return}
 if(a==='pgFechar'){$('#modal').innerHTML='';return}
 if(a==='fresTop'){const h=document.querySelector('.hdfix');const rb=h?h.firstElementChild.getBoundingClientRect().bottom:0;const fs=[...document.querySelectorAll('.filt')];const up=fs.filter(e=>e.getBoundingClientRect().top<rb);const t=up.length?up[up.length-1]:fs[0];if(t)window.scrollTo({top:Math.max(0,window.scrollY+t.getBoundingClientRect().top-rb-8),behavior:'smooth'});return}
 if(a==='auxSim'){auxAplicar();return}
 if(a==='auxNao'){AX=null;$('#modal').innerHTML='';return}
 if(a==='pgOk'){const d=($('#pgDia')||{}).value||'';const e=$('#pgErr');if(!/^\d{4}-\d\d-\d\d$/.test(d)){if(e)e.textContent='Escolha o dia em que o dinheiro caiu.';return}if(d>hoje()){if(e)e.textContent='Esse dia ainda não chegou. Escolha hoje ou um dia anterior.';return}const inp=$('#pgVal');const val=inp?inp.value:'';$('#modal').innerHTML='';setPag(b.dataset.id,{pago:true,nfEnviada:true,pagoEm:hoje(),pagoDia:d,recebido:val});uso('acoes','pagamentoRecebido');auxDif(b.dataset.id,val);setTimeout(catSync,800);return}
 if(a==='pgConf'){pgConf=pgConf===b.dataset.id?null:b.dataset.id;render();return}
 if(a==='pgDesfaz'){const g=ciclosPag().find(x=>x.id===b.dataset.id);if(!g||g.pagto.slice(0,7)!==hoje().slice(0,7))return;confirmar('Desfazer este pagamento? Ele volta para “A receber” e as rotas dele podem ser alteradas de novo.',()=>setPag(b.dataset.id,{pago:false,nfEnviada:false,recebido:''}),'Desfazer');return}
 if(a==='pgPago'){const inp=$('#pgVal');const val=pgConf===b.dataset.id&&inp?inp.value:'';pgConf=null;setPag(b.dataset.id,{pago:true,nfEnviada:true,pagoEm:hoje(),recebido:val});uso('acoes','pagamentoRecebido');auxDif(b.dataset.id,val);setTimeout(catSync,800);return}
 
 if(a==='veicSet'||a==='energiaSet'){const n={...cfg};if(a==='veicSet')n.veiculo=v;else n.energia=v==='eletrico'?'eletrico':'comb';const mudou=(n.veiculo||'carro')!==(cfg.veiculo||'carro')||(n.energia==='eletrico')!==(cfg.energia==='eletrico');if(!mudou)return;
  n.veicEm=hoje();if(n.energia==='eletrico'&&!dec(n.consumoE)>0&&VEIC_EX[n.veiculo||'carro'][1])n.consumoE=VEIC_EX[n.veiculo||'carro'][1];cfg=n;ls.set('cfg',cfg);if(base)await write(base,{...cfg,tipo:'config'});uso('acoes','veiculo');tabsUp();render();return}
 if(a==='salvarCfg'){const c=$('#cfgCons').value,p=$('#cfgPreco').value;if(!(dec(c)>0)||!(dec(p)>0)){$('#cfgMsg').textContent='Use números maiores que zero.';return}cfg=modoV().ele?{...cfg,consumoE:c,precoE:p,combEm:hoje()}:{...cfg,consumo:c,preco:p,combEm:hoje()};ls.set('cfg',cfg);if(base)await write(base,{...cfg,tipo:'config'});$('#cfgMsg').textContent='Salvo.';return}
});
function passRes(){const el=$('#passRes');if(el&&cur&&cur.passada)el.innerHTML=resumoHtml(calc(cur)).replace(/<button[\s\S]*?<\/button>/,'')}
function regSalvar(){const emp=getEmp(cur.empresaId);const rg=(cur.etapas.carregado?.regiao||'').trim();if(!rg||!emp)return;const e2=JSON.parse(JSON.stringify(emp));
 if(emp.regiaoTipo!=='fixa'&&!(emp.regioes||[]).some(x=>x.toLowerCase()===rg.toLowerCase())){e2.regioes=[...(e2.regioes||[]),rg];saveEmp(e2)}else if(emp.regiaoTipo==='fixa'&&!emp.regiaoFixa){e2.regiaoFixa=rg;saveEmp(e2)}}
function confirmar(msg,ok,lbl){if(SEG.modo==='ok'){ok();return}if(SEG.modo==='dica'){segDica(msg+' Para confirmar, segure o botão por 2 segundos.');return}
 $('#modal').innerHTML=`<div class="modal" role="dialog" aria-modal="true"><div class="sheet col"><p style="margin:0">${esc(msg)}</p><div class="grid2"><button class="btn2" data-m="0">Cancelar</button><button class="btn" style="background:var(--r)" data-m="1">${esc(lbl||'Excluir')}</button></div></div></div>`;
 $('#modal').onclick=e=>{const m=e.target.closest('[data-m]');if(!m&&e.target.classList.contains('modal')){$('#modal').innerHTML='';return}if(!m)return;$('#modal').innerHTML='';if(m.dataset.m==='1')ok()}}
async function colar(){const t=$('#colarTxt').value.trim();const msg=$('#colarMsg');if(!t){msg.textContent='Cole a mensagem primeiro.';return}
 if(!sample){msg.textContent='O preenchimento automático não está disponível aqui. Preencha os campos abaixo.';return}
 const btn=$('#colarBtn');btn.disabled=true;msg.textContent='Lendo a mensagem…';
 try{const r=await sample.json('Você extrai regras de pagamento de uma transportadora para um entregador no Brasil. Leia a mensagem e responda só com um objeto JSON com estas chaves (use null quando a mensagem não disser): '+
  '{"nome":string|null,"forma":"pacote"|"hora"|"bloco"|null,"valorSemana":string|null (valor de segunda a sábado, ex. "2,60"),"valorDomingo":string|null,"feriadoPagaDomingo":boolean|null,"ciclo":"diario"|"semanal"|"quinzenal"|"mensal"|null,"diasPagar":number|null (dias após fechar o ciclo),"nf":boolean|null (exige nota fiscal),"auxTipo":"fixo"|"km"|null,"auxValor":string|null}.\n\nMensagem:\n'+t.slice(0,6000),{modelTier:'quick'});
  const set=[];const put=(k,val)=>{if(val!=null&&val!==''){E[k]=val;set.push(k)}};
  put('nome',r.nome&&!E.nome?r.nome:null);if(['pacote','hora','bloco'].includes(r.forma))put('forma',r.forma);put('valorSemana',r.valorSemana);put('valorDomingo',r.valorDomingo);
  if(['diario','semanal','quinzenal','mensal'].includes(r.ciclo))put('ciclo',r.ciclo);if(isFinite(r.diasPagar))put('diasPagar',String(r.diasPagar));if(typeof r.nf==='boolean')put('nf',r.nf);
  if(r.feriadoPagaDomingo===true)put('feriadosAtivo',true);if(r.auxTipo==='km'||r.auxTipo==='fixo'){put('auxAtivo',true);put('auxTipo',r.auxTipo);put('auxValor',r.auxValor)}
  render();const m2=$('#colarMsg');if(m2)m2.textContent=set.length?'Preenchido: confira os campos abaixo antes de salvar.':'Não encontrei regras nessa mensagem.';if(r.feriadoPagaDomingo&&m2)m2.textContent+=' Marque no calendário quais feriados valem.'}
 catch(e){msg.textContent=e&&['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e.code)?'Preenchimento automático indisponível. Preencha os campos abaixo.':e&&e.code==='rate_limited'?'Muitas tentativas. Tente de novo daqui a pouco.':'Não consegui ler a mensagem. Tente de novo ou preencha à mão.'}
 finally{const b2=$('#colarBtn');if(b2)b2.disabled=false}}
// ---------- BOOT
const c0=ls.get('cfg');if(c0)cfg={...cfg,...c0};
route();
let restNote='',lockMsg='',hiddenAt=0,bioNote='';
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const rnd=()=>crypto.getRandomValues(new Uint8Array(32));
const bioKey=()=>'bio-'+uid;
try{if(window.PublicKeyCredential&&PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable)PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(v=>{bioOk=v;if(view==='conta'&&!authView&&!lockView)render()}).catch(()=>{})}catch(e){}
function vSplash(){return`<div class="col" style="gap:10px;padding-top:60px;align-items:center"><div style="font:600 24px 'Space Grotesk',sans-serif">Controle de Rotas</div><div class="small">Abrindo…</div></div>`}
function permRetry(){if(excluindo||dbErr!=='permission-denied')return;let r=null;try{r=sessionStorage.getItem('permRetry')}catch(e){}if(r)return;try{sessionStorage.setItem('permRetry','1')}catch(e){}const u=firebase.auth().currentUser;if(u)u.reload().then(()=>u.getIdToken(true)).then(()=>location.reload()).catch(()=>{})}
function vAguarda(){const T={esgotado:['Vagas preenchidas','O app está em teste com um número limitado de pessoas, e as vagas estão preenchidas no momento. Sua conta <b>'+esc(userEmail)+'</b> foi criada; fale com quem te passou o app.'],
 pendente:['Aguardando aprovação','Sua conta <b>'+esc(userEmail)+'</b> foi criada e está esperando a liberação do administrador. Avise quem te passou o app e toque em “Verificar de novo” depois.'],
 bloqueado:['Acesso suspenso','O acesso da conta <b>'+esc(userEmail)+'</b> foi suspenso pelo administrador. Fale com quem te passou o app.']}[libView]||['Vagas preenchidas',''];
 return`<div class="col" style="gap:14px;padding-top:40px"><div style="font:600 24px 'Space Grotesk',sans-serif">${T[0]}</div>
 <div class="card col"><div>${T[1]}</div>
 <button class="btn" data-act="libRecheck">Verificar de novo</button></div>
 <div class="col" style="align-items:center"><button class="link" data-act="libSair">Sair da conta</button></div></div>`}
const vagaSt=d=>(d&&d.status)||'ativo';
function guardaVagas(snaps,ids){window._vagas={};window._vagaDocs={};snaps.forEach((x,j)=>{if(x.exists){const d=x.data()||{};window._vagas[d.uid]=ids[j];window._vagaDocs[ids[j]]={...d,n:ids[j]}}})}
async function checkLib(fs,u){
 const fim=(n,d)=>{window._vagas={[u.uid]:n};window._vagaDocs={[n]:{...d,n}};const st=vagaSt(d);window._vagaStatus=st;window._admin=n==='1'&&st==='ativo';if(st==='ativo'){libView='';return true}libView=st==='bloqueado'?'bloqueado':'pendente';return false};
 try{let dn=null;try{dn=await fs.doc('donos/'+u.uid).get()}catch(e){}
  if(dn&&dn.exists){const n=String((dn.data()||{}).n||'');const v=n?await fs.doc('vagas/'+n).get():null;if(v&&v.exists&&(v.data()||{}).uid===u.uid)return fim(n,v.data()||{});
   try{await fs.doc('donos/'+u.uid).delete()}catch(e){}}
  const vq=await fs.collection('vagas').get();const vm={};vq.docs.forEach(d=>vm[d.id]=d);const snaps=VAGA_IDS.map(i=>vm[i]||{exists:false,data:()=>({})});const k=snaps.findIndex(x=>x.exists&&(x.data()||{}).uid===u.uid);
  if(k>=0){const n=VAGA_IDS[k];try{await fs.doc('donos/'+u.uid).set({n})}catch(e){}return fim(n,snaps[k].data()||{})}
  let max=3;try{const c=await fs.doc('config/vagas').get();if(c.exists&&Number.isInteger((c.data()||{}).max))max=c.data().max}catch(e){}
  for(let j=0;j<VAGA_IDS.length;j++){const n=VAGA_IDS[j];if(snaps[j].exists)continue;if(n!=='1'&&+n>max)break;
   const d={uid:u.uid,em:firebase.firestore.FieldValue.serverTimestamp(),status:n==='1'?'ativo':'pendente',email:u.email||''};
   try{const bt=fs.batch();bt.set(fs.doc('vagas/'+n),d);bt.set(fs.doc('donos/'+u.uid),{n});await bt.commit();return fim(n,d)}
   catch(e){if(e&&e.code!=='permission-denied'){window._vagaStatus='ativo';return true}}}
  libView='esgotado';return false}catch(e){if(e&&e.code==='permission-denied'){libView='esgotado';return false}window._vagaStatus='ativo';return true}}
function vLock(){return`<div class="col" style="gap:14px;padding-top:40px;align-items:center;text-align:center"><div style="font:600 24px 'Space Grotesk',sans-serif">Controle de Rotas</div>
 <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" style="color:var(--g)"><path d="M12 11v3m-4-3a4 4 0 0 1 8 0v2a8 8 0 0 1-1 4M6 13a6 6 0 0 1 12-2M8.5 18A9 9 0 0 0 10 14v-3a2 2 0 0 1 4 0"/></svg>
 <button class="btn" data-act="bioUnlock" style="max-width:320px">Entrar com a digital</button>
 <div class="small" role="status">${esc(lockMsg)}</div>
 <button class="link" data-act="bioSenha">Entrar com e-mail e senha</button></div>`}
async function bioAtivar(){try{const c=await navigator.credentials.create({publicKey:{challenge:rnd(),rp:{name:'Controle de Rotas'},user:{id:new TextEncoder().encode(uid),name:userEmail||'usuario',displayName:userEmail||'usuario'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000}});
 ls.set(bioKey(),b64(c.rawId));bioNote='Digital ativada neste aparelho. Na próxima vez que abrir o app, ele vai pedir a digital.'}catch(e){bioNote=e&&e.name==='NotAllowedError'?'Cancelado.':'Não foi possível ativar neste aparelho.'}render()}
async function bioUnlock(){const id=ls.get(bioKey());if(!id){lockView=false;render();return}
 try{await navigator.credentials.get({publicKey:{challenge:rnd(),allowCredentials:[{type:'public-key',id:unb64(id)}],userVerification:'required',timeout:60000}});lockView=false;lockMsg='';render()}
 catch(e){lockMsg=e&&e.name==='NotAllowedError'?'Não reconhecido ou cancelado. Toque para tentar de novo.':'A digital não funcionou. Entre com e-mail e senha.';render()}}
function bioLockIfNeeded(){if(uid&&ls.get(bioKey())&&bioOk!==null){lockView=true;render();setTimeout(bioUnlock,300)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now()}else if(hiddenAt&&Date.now()-hiddenAt>3*60*1000&&!authView){bioLockIfNeeded()}});
const AUTH_ERR={'auth/invalid-email':'E-mail inválido.','auth/missing-password':'Digite a senha.','auth/weak-password':'A senha precisa ter pelo menos 6 caracteres.','auth/email-already-in-use':'Já existe uma conta com esse e-mail. Use "Entrar".','auth/invalid-credential':'E-mail ou senha incorretos.','auth/wrong-password':'E-mail ou senha incorretos.','auth/user-not-found':'E-mail ou senha incorretos.','auth/too-many-requests':'Muitas tentativas. Espere alguns minutos e tente de novo.','auth/network-request-failed':'Sem internet. Conecte e tente de novo.'};
function vVerif(){return`<div class="col" style="gap:14px;padding-top:24px"><div><div style="font:600 24px 'Space Grotesk',sans-serif">Confirme seu e-mail</div></div>
 <div class="card col"><div class="row" style="gap:10px;align-items:flex-start;line-height:1.45"><span style="width:24px;height:24px;border-radius:50%;background:var(--gbg);color:var(--g2);font-size:13px;font-weight:600;display:flex;align-items:center;justify-content:center;flex:none">1</span><div>Abra o e-mail que enviamos para <b>${esc(userEmail)}</b>.</div></div><div class="small" style="background:var(--bg);border-radius:10px;padding:10px 12px">Remetente: <b>${esc('noreply@'+((window.FIREBASE_CONFIG||{}).authDomain||''))}</b><br>Pode levar até 5 minutos para chegar.</div><div class="row" style="gap:10px;align-items:flex-start;line-height:1.45"><span style="width:24px;height:24px;border-radius:50%;background:var(--gbg);color:var(--g2);font-size:13px;font-weight:600;display:flex;align-items:center;justify-content:center;flex:none">2</span><div>Toque no <b>link azul</b> dentro do e-mail. Vai abrir uma página dizendo que o e-mail foi confirmado.</div></div><div class="row" style="gap:10px;align-items:flex-start;line-height:1.45"><span style="width:24px;height:24px;border-radius:50%;background:var(--gbg);color:var(--g2);font-size:13px;font-weight:600;display:flex;align-items:center;justify-content:center;flex:none">3</span><div>Volte para cá e toque em <b>Já confirmei</b>.</div></div>
 <button class="btn" data-act="jaConfirmei" ${authBusy?'disabled':''}>Já confirmei</button>
 <div class="small" style="border-top:1px solid var(--line);padding-top:10px"><b>Não chegou?</b> Procure em <b>Spam</b>, <b>Lixo eletrônico</b> ou, no Gmail, na aba <b>Promoções</b>. Confira também se o e-mail acima está certo.</div>
 <button class="btn2" data-act="reenviar" ${authBusy?'disabled':''}>Enviar o e-mail de novo</button>
 <div class="small" id="auMsg" role="status">${esc(authMsg)}</div></div>
 <div class="col" style="align-items:center"><button class="link" data-act="sairVerif">Usar outro e-mail</button></div></div>`}
function vLogin(){if(authModo==='verificar')return vVerif();const m=authModo;const t={entrar:'Entrar',cadastro:'Criar conta',esqueci:'Recuperar senha'}[m];
 return`<div class="col" style="gap:14px;padding-top:24px"><div><div style="font:600 24px 'Space Grotesk',sans-serif">Controle de Rotas</div><div class="small">Lucro, rotas e pagamentos do entregador.</div></div>
 <div class="card col"><b>${t}</b>
 <label class="f">E-mail<input type="email" id="auEmail" autocomplete="email" inputmode="email"></label>
 ${m!=='esqueci'?`<label class="f">Senha<input type="password" id="auSenha" autocomplete="${m==='cadastro'?'new-password':'current-password'}"></label>`:''}
 ${m==='cadastro'?`<label class="f">Repita a senha<input type="password" id="auSenha2" autocomplete="new-password"></label><div class="small">Use uma senha só sua, com pelo menos 8 caracteres. Evite datas e números de documentos.</div>`:''}
 ${m!=='esqueci'?`<label class="row" style="gap:8px;font-size:14px;cursor:pointer"><input type="checkbox" id="auVer" style="width:20px;height:20px"> Mostrar senha</label>`:''}
 <button class="btn" data-act="${m==='entrar'?'login':m}" ${authBusy?'disabled':''}>${m==='entrar'?'Entrar':m==='cadastro'?'Criar conta':'Enviar link por e-mail'}</button>
 <div class="small" id="auMsg" role="status">${esc(authMsg)}</div></div>
 <div class="col" style="gap:4px;align-items:center">${m!=='entrar'?`<button class="link" data-act="authModo" data-v="entrar">Já tenho conta: entrar</button>`:''}${m!=='cadastro'?`<button class="link" data-act="authModo" data-v="cadastro">Criar conta nova</button>`:''}${m==='entrar'?`<button class="link" data-act="authModo" data-v="esqueci">Esqueci a senha</button>`:''}</div></div>`}
async function authAct(a){const em=($('#auEmail')||{}).value?.trim()||'',s=($('#auSenha')||{}).value||'',s2=($('#auSenha2')||{}).value||'';const au=firebase.auth();
 if(!em){authMsg='Digite seu e-mail.';render();return}
 if(a==='cadastro'){if(s.length<8){authMsg='A senha precisa ter pelo menos 8 caracteres.';render();$('#auEmail').value=em;return}if(s!==s2){authMsg='As senhas não são iguais.';render();$('#auEmail').value=em;return}}
 authBusy=true;authMsg='Aguarde…';render();$('#auEmail').value=em;
 try{if(a==='login'){await au.signInWithEmailAndPassword(em,s);authMsg=''}
  else if(a==='cadastro'){au.languageCode='pt-BR';const c=await au.createUserWithEmailAndPassword(em,s);try{await c.user.sendEmailVerification()}catch(e){}authMsg=''}
  else{au.languageCode='pt-BR';await au.sendPasswordResetEmail(em);authMsg='Se existir uma conta com esse e-mail, enviamos um link para criar uma senha nova. Veja também o spam.'}}
 catch(e){authMsg=AUTH_ERR[e&&e.code]||'Não deu certo. Tente de novo.'}
 authBusy=false;if(authView){render();const x=$('#auEmail');if(x)x.value=em}}
async function verifAct(a){const au=firebase.auth(),u=au.currentUser;if(!u){authModo='entrar';render();return}
 if(a==='sairVerif'){await au.signOut();authModo='entrar';authMsg='';render();return}
 authBusy=true;authMsg='Aguarde…';render();
 try{if(a==='reenviar'){au.languageCode='pt-BR';await u.sendEmailVerification();authMsg='E-mail enviado de novo. Veja também o spam.'}
  else{await u.reload();const u2=au.currentUser;if(u2&&u2.emailVerified){await u2.getIdToken(true);authBusy=false;authMsg='';entrar(u2);return}authMsg='Ainda não aparece como confirmado. Toque no link do e-mail e tente de novo.'}}
 catch(e){authMsg=e&&e.code==='auth/too-many-requests'?'Muitas tentativas. Espere alguns minutos.':'Não deu certo. Tente de novo.'}
 authBusy=false;render()}
function backupBlob(){const d={app:'controle-rotas',versao:1,exportado:new Date().toISOString(),config:cfg,empresas,rotas:[...rotas,...lixeira],abast,pagamentos:Object.values(pags)};return new Blob([JSON.stringify(d)],{type:'application/json'})}
function backupNota(){restNote='Backup com '+rotas.length+' rotas, '+empresas.length+' empresas, '+abast.length+' abastecimentos.';const m=$('#impMsg');if(m)m.textContent=restNote}
function envAbrir(){$('#modal').innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="Enviar backup"><div class="sheet col"><b style="font:600 18px 'Space Grotesk',sans-serif">Enviar backup</b><div class="row" style="gap:10px;align-items:flex-start"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--g)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:2px"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><div style="font-size:14px">Envie para o <b>seu e-mail</b>. Assim o backup fica guardado mesmo se você trocar de celular.</div></div><div class="row" style="gap:10px;align-items:flex-start"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--g)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:2px"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg><div style="font-size:14px">Guarde o arquivo <b>.txt do jeito que chegou</b>. Não precisa abrir: o conteúdo é feito para o app ler.</div></div><div class="row" style="gap:10px;align-items:flex-start"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--g)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:2px"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg><div style="font-size:14px">Para usar, baixe o arquivo e toque em Conta → Restaurar. Se ele for convertido em PDF ou documento, não vai funcionar.</div></div><button class="btn" data-act="envOk">Escolher onde enviar</button><button class="link" data-act="envFechar" style="align-self:center">Cancelar</button></div></div>`}
async function enviarJson(){let f;try{f=new File([backupBlob()],'rotas-backup-'+hoje()+'.txt',{type:'text/plain'})}catch(e){baixarJson();return}
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Backup do Controle de Rotas'});backupNota()}catch(e){if(e&&e.name!=='AbortError')baixarJson()}return}
 baixarJson();restNote='Este aparelho não abre o compartilhar. O backup foi baixado: '+restNote.replace('Arquivo baixado: ','');const m=$('#impMsg');if(m)m.textContent=restNote}
function baixarJson(){const b=backupBlob();const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='rotas-backup-'+hoje()+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);
 restNote='Arquivo baixado: '+rotas.length+' rotas, '+empresas.length+' empresas, '+abast.length+' abastecimentos.';const m=$('#impMsg');if(m)m.textContent=restNote}
async function restaurar(file){const m=$('#impMsg');const say=t=>{restNote=t;const x=$('#impMsg');if(x)x.textContent=t};
 let d;try{d=JSON.parse(await file.text())}catch(e){say('Arquivo inválido.');return}
 if(!d||!Array.isArray(d.rotas)||!Array.isArray(d.empresas)){say('Esse arquivo não é uma cópia do Controle de Rotas.');return}
 const clean=x=>JSON.parse(JSON.stringify(x));const jobs=[];
 d.empresas.filter(x=>x&&x.id).forEach(x=>jobs.push([empRef(x.id),x]));
 d.rotas.filter(x=>x&&x.id).forEach(x=>{if(x.criado==null)x.criado=x.atualizado||Date.parse((x.data||'2026-01-01')+'T12:00:00');jobs.push([rotaRef(x.id),x])});
 (d.abast||[]).filter(x=>x&&x.id).forEach(x=>jobs.push([base.collection('abast').doc(x.id),x]));
 (d.pagamentos||[]).filter(x=>x&&x.id).forEach(x=>jobs.push([base.collection('pagamentos').doc(x.id),x]));
 say('Restaurando '+jobs.length+' registros…');let n=0;
 try{for(let i=0;i<jobs.length;i+=400){const bt=db.batch();jobs.slice(i,i+400).forEach(([r,x])=>bt.set(r,clean(x)));await bt.commit();n+=Math.min(400,jobs.length-i);say('Restaurando… '+n+' de '+jobs.length)}
  if(d.config&&typeof d.config==='object'){const c=clean(d.config);cfg={...cfg,...c};ls.set('cfg',cfg);await base.set({...c,tipo:'config'},{merge:true})}
  say('Pronto: '+n+' registros restaurados.')}catch(e){say('Parou no meio ('+n+' salvos). Toque em Restaurar de novo com o mesmo arquivo.')}}
document.addEventListener('change',ev=>{if(ev.target.id==='auVer'){['auSenha','auSenha2'].forEach(i=>{const x=document.getElementById(i);if(x)x.type=ev.target.checked?'text':'password'});return}if(ev.target.id==='restFile'&&ev.target.files[0]){restaurar(ev.target.files[0]);ev.target.value=''}});
(function(){
 if(typeof firebase==='undefined'){$('#app').innerHTML='<div class="card col" style="margin-top:20px"><b>Sem conexão</b><div class="small">Conecte à internet e abra o app de novo.</div></div>';return}
 if(!window.FIREBASE_CONFIG||!FIREBASE_CONFIG.apiKey||/COLE/.test(FIREBASE_CONFIG.apiKey)){$('#app').innerHTML='<div class="card" style="margin-top:20px">App ainda não configurado: falta preencher o firebase-config.js.</div>';return}
 firebase.initializeApp(FIREBASE_CONFIG);
 const fs=firebase.firestore();try{fs.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(e){}
 let started=false;
 firebase.auth().onAuthStateChanged(u=>{authReady=true;if(!u){authView=true;render();return}
  userEmail=u.email||'';
  if(!u.emailVerified){authView=true;if(authModo!=='verificar'){authMsg='';authBusy=false}authModo='verificar';render();return}
  entrar(u)});
 window.entrar=async u=>{const was=authView;authView=false;authMsg='';authModo='entrar';
  if(!started){started=true;try{await u.getIdToken(true)}catch(e){}if(!(await checkLib(fs,u))){started=false;render();return}startData(fs,u.uid)}
  if(!was&&ls.get('bio-'+u.uid)){bioLockIfNeeded();return}
  if(was){location.hash='#inicio';render()}};
})();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

function startData(fs,id){db=fs;uid=id;
 base=db.doc('data/users/'+uid+'/app');
 USO.abertura=1;setTimeout(usoFlush,5000);const timer=setTimeout(()=>{if(!loaded.e||!loaded.r){offline=true;render()}},10000);setTimeout(()=>{if(!window._catOk)loadCatalogo()},4000);
 base.onSnapshot(s=>{if(s.exists){const d=s.data();cfg={...cfg,...d}}if(!cfg.privOk&&!privMostrado)setTimeout(privAviso,1500)},()=>{});
 base.collection('pagamentos').onSnapshot(s=>{pags={};s.docs.forEach(d=>{const x=d.data();if(x&&x.id)pags[x.id]=x});if(['inicio','pagamentos'].includes(view))render()},()=>{});
 base.collection('empresas').onSnapshot(s=>{empresas=s.docs.map(d=>d.data()).filter(e=>e&&e.id).sort((a,b)=>a.nome.localeCompare(b.nome));if(!catSemeado&&!window._catPed&&!s.metadata.fromCache){window._catPed=true;setTimeout(loadCatalogo,500)}loaded.e=true;if(!s.metadata.fromCache){offline=false}if(loaded.r)clearTimeout(timer);if(view!=='empresa'&&!(view==='rota'&&(cur||startForm)&&document.activeElement&&document.activeElement.tagName==='INPUT'))render()},e=>{dbErr=e&&e.code;offline=true;permRetry();render()});
 base.collection('abast').onSnapshot(s=>{abast=s.docs.map(d=>d.data()).filter(x=>x&&x.id);if(view!=='abastecimento'||!document.activeElement||document.activeElement.tagName!=='INPUT')render()},()=>{});
 base.collection('rotas').orderBy('criado','desc').limit(500).onSnapshot(s=>{const todas=s.docs.map(d=>d.data()).filter(r=>r&&r.id);rotas=todas.filter(r=>!r.excluida);lixeira=todas.filter(r=>r.excluida);if(!s.metadata.fromCache)lixPurga();loaded.r=true;if(!s.metadata.fromCache){offline=false}if(loaded.e)clearTimeout(timer);
  // recover local drafts newer than server
  try{Object.keys(localStorage).filter(k=>k.startsWith('rota-')).forEach(k=>{const l=ls.get(k);if(!l)return;const sv=rotas.find(r=>r.id===l.id);if(!sv||(l.atualizado||0)>(sv.atualizado||0)){write(rotaRef(l.id),l);if(!sv)rotas.unshift(l)}})}catch(e){}
  rotas.sort((a,b)=>(b.data+String(b.criado)).localeCompare(a.data+String(a.criado)));if(!s.metadata.fromCache){migrarBlocos();if(window._catOk&&!catSemeado&&loaded.e){catSemeado=true;setTimeout(catSync,300)}}
  if(view==='rota'&&cur)return;render()},e=>{dbErr=e&&e.code;offline=true;permRetry();render()});
}
// Arrastar o cartão do lucro para ver períodos anteriores
(function(){let x0=null,y0=0,el=null;document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('#lucCard');if(!c||view!=='inicio')return;el=c;x0=e.clientX;y0=e.clientY},{passive:true});
 document.addEventListener('pointermove',e=>{if(x0===null||!el)return;const dx=e.clientX-x0;if(Math.abs(dx)>Math.abs(e.clientY-y0))el.style.transform='translateX('+Math.max(-50,Math.min(50,dx/2))+'px)'},{passive:true});
 const fim=e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(el)el.style.transform='';el=null;if(Math.abs(dx)<40||Math.abs(dx)<Math.abs(dy)*1.5)return;const p0='mes';const pM=swap?(p0==='semana'?'mes':'semana'):p0;const mx=maxOff(pM);const n=dx>0?Math.min(mx,cardOff+1):Math.max(0,cardOff-1);if(n!==cardOff){cardOff=n;uso('acoes','cartaoPeriodo');render()}};
 document.addEventListener('pointerup',fim);document.addEventListener('pointercancel',e=>{x0=null;if(el)el.style.transform='';el=null})})();
}
