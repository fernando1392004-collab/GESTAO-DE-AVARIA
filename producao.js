/* produção */
const qU=r=>r.u==='cx'?'cx':'un';
const pMeta=r=>[r.c?'Cód. '+esc(r.c):'',r.q?fmt(r.q)+' '+qU(r):'',r.p?fmtU(r.p,'kg')+' kg':''].filter(Boolean).join(' | ');
function prodRow(r){return '<div class="ent" data-nm="'+esc(norm(r.n+' '+(r.c||'')))+'">'+(r.thumb?'<img data-a="pph" data-id="'+r.id+'" src="'+r.thumb+'" alt="" decoding="async">':'<div class="ph" data-a="pph" data-id="'+r.id+'"></div>')+'<div class="nm" data-a="pe" data-id="'+r.id+'">'+esc(r.n)+'<small style="display:block;color:var(--mut);font-weight:400">'+(pMeta(r)||'sem dados')+'</small></div><button class="x ed" data-a="pe" data-id="'+r.id+'" aria-label="Editar">✎</button><button class="x" data-a="pd" data-id="'+r.id+'" aria-label="Remover">×</button></div>'}
function prodBody(){const E=S.prod;let tq=0,tc=0,tp=0;E.forEach(r=>{if(r.u==='cx')tc+=r.q||0;else tq+=r.q||0;tp+=r.p||0});
return (E.length?'<div class="sum"><div><span>Registros</span><b>'+E.length+'</b></div>'+(tq?'<div><span>Quantidade total</span><b>'+fmt(tq)+' un</b></div>':'')+(tc?'<div><span>Caixas</span><b>'+fmt(tc)+' cx</b></div>':'')+(tp?'<div><span>Peso total</span><b>'+fmtU(tp,'kg')+' kg</b></div>':'')+'</div>':'')+
'<h2>Registros</h2>'+(E.length?(E.length>3?'<input id="pq" type="search" placeholder="Buscar produto ou código..." autocomplete="off" style="margin-bottom:8px">':'')+'<p style="color:var(--mut);font-size:13px;margin:-2px 0 8px">Toque na foto para ampliar ou no nome para editar. Cada foto vira uma página do PDF.</p>'+E.map(prodRow).join(''):'<p style="color:var(--mut)">Nenhuma produção registrada. Toque em "+ Registrar" para tirar a foto e informar produto, quantidade, peso e código.</p>')+
(E.length?'<button class="btn dg" data-a="pclr" style="margin-top:16px">'+(armed?'Toque de novo para salvar e limpar':'Concluir e iniciar nova produção')+'</button>':'')+
'<div class="bar"><div class="row"><button class="btn sec" data-a="pdf2">Gerar PDF</button><button class="btn" data-a="pn">+ Registrar</button></div></div>'}
function prodView(){const np=pendTasks('prod'),n=S.prod.length,tb=(k,l,c)=>'<button class="btn'+(psub===k?'':' sec')+'" data-a="psub" data-s="'+k+'" style="padding:12px 4px;font-size:13px">'+l+(c?' ('+c+')':'')+'</button>';
return '<div class="phd"><div><button class="back" data-a="menu">‹ Menu</button><h1>Produção</h1><p class="phs">'+esc(dtLong().replace(/^./,c=>c.toUpperCase()))+'</p></div><img class="plogo" src="'+LOGO+'" alt="Paulista"></div><div class="row" style="margin-bottom:12px">'+tb('tarefas','Tarefas',np)+tb('prod','Produção',n)+tb('hist','Histórico',0)+'</div>'+(psub==='tarefas'?tarefasBody(true):psub==='hist'?histBody():prodBody())}
/* histórico de produções */
let hsub='batches';
const inHist=(id,ex)=>S.phist.some(b=>b!==ex&&b.recs.some(r=>String(r.id)===String(id)));
function phDelP(id){if(!S.phist.some(b=>b.recs.some(r=>String(r.id)===String(id))))phDel(id)}
function archiveCur(title){if(!S.prod.length)return;if(!S.pbid)S.pbid=Date.now()+Math.random();
let b=S.phist.find(x=>String(x.id)===String(S.pbid));const recs=S.prod.map(r=>({...r}));
if(!b){b={id:S.pbid,title:title||'Produção '+dt(),d:dt(),ts:Date.now(),recs:[]};S.phist.push(b)}
else{const keep=new Set(recs.map(r=>String(r.id)));b.recs.forEach(r=>{if(!keep.has(String(r.id))&&!inHist(r.id,b))phDel(r.id)});if(title)b.title=title;b.ts=Date.now()}
b.recs=recs}
const bTot=recs=>{let q=0,p=0,c=0;recs.forEach(r=>{if(r.u==='cx')c+=r.q||0;else q+=r.q||0;p+=r.p||0});return[q,p,c]};
const bMeta=b=>{const t=bTot(b.recs);return [b.d,pl(b.recs.length,'registro','registros'),t[1]?fmtU(t[1],'kg')+' kg':'',t[0]?fmt(t[0])+' un':'',t[2]?fmt(t[2])+' cx':''].filter(Boolean).join(' | ')};
function catItems(){const seen=new Set(),m=new Map(),add=(r,ts)=>{const id=String(r.id);if(seen.has(id))return;seen.add(id);const k=norm(r.n);let o=m.get(k);if(!o){o={n:r.n,c:'',cnt:0,q:0,p:0,last:0};m.set(k,o)}o.cnt++;o.q+=r.q||0;o.p+=r.p||0;const t=r.t||ts||0;if(t>=o.last){o.last=t;o.n=r.n;if(r.c)o.c=r.c;if(r.u)o.u=r.u}else if(!o.c&&r.c)o.c=r.c};
S.prod.forEach(r=>add(r,0));S.phist.forEach(b=>b.recs.forEach(r=>add(r,b.ts)));return [...m.values()].sort((a,b)=>a.n.localeCompare(b.n,'pt-BR'))}
function histRow(b){const th=b.recs.find(r=>r.thumb),cur=String(S.pbid)===String(b.id);
return '<div class="ent" data-nm="'+esc(norm(b.title+' '+b.recs.map(r=>r.n+' '+(r.c||'')).join(' ')))+'">'+(th?'<img data-a="hopen" data-id="'+b.id+'" src="'+th.thumb+'" alt="" decoding="async">':'<div class="ph" data-a="hopen" data-id="'+b.id+'"></div>')+'<div class="nm" data-a="hopen" data-id="'+b.id+'">'+esc(b.title)+'<small style="display:block;color:var(--mut);font-weight:400">'+bMeta(b)+(cur?' | em andamento':'')+'</small></div><button class="x ed" data-a="hopen" data-id="'+b.id+'" aria-label="Abrir">›</button></div>'}
function itemRow(o,i){return '<div class="ent" data-nm="'+esc(norm(o.n+' '+o.c))+'"><div class="ph" data-a="hitem" data-i="'+i+'" style="display:grid;place-items:center;font-weight:700;color:var(--ac)">'+esc(o.n.charAt(0).toUpperCase())+'</div><div class="nm" data-a="hitem" data-i="'+i+'">'+esc(o.n)+'<small style="display:block;color:var(--mut);font-weight:400">'+[o.c?'Cód. '+esc(o.c):'',pl(o.cnt,'registro','registros'),o.p?fmtU(o.p,'kg')+' kg':''].filter(Boolean).join(' | ')+'</small></div><button class="x ed" data-a="hitem" data-i="'+i+'" aria-label="Registrar de novo">+</button></div>'}
function histBody(){const seg='<div class="chips" style="margin-top:0"><button type="button" class="chip'+(hsub==='batches'?' on':'')+'" data-a="hsub" data-s="batches">Produções</button><button type="button" class="chip'+(hsub==='itens'?' on':'')+'" data-a="hsub" data-s="itens">Itens cadastrados</button></div>',sq=(n,id)=>n>5?'<input id="'+id+'" type="search" placeholder="Buscar..." autocomplete="off" style="margin-bottom:8px">':'';
if(hsub==='itens'){const C=catItems();return seg+(C.length?sq(C.length,'hq')+'<p style="color:var(--mut);font-size:13px;margin:0 0 8px">Toque em um item para registrar de novo, com o código já preenchido.</p>'+C.map(itemRow).join(''):'<p style="color:var(--mut)">Nenhum item cadastrado ainda.</p>')}
const B=[...S.phist].sort((a,b)=>b.ts-a.ts);return seg+(B.length?sq(B.length,'hq')+B.map(histRow).join(''):'<p style="color:var(--mut)">Nenhuma produção salva ainda. Ao gerar o PDF ou concluir uma produção, ela fica guardada aqui, com as fotos.</p>')}
function histSheet(id){const b=S.phist.find(x=>String(x.id)===String(id));if(!b)return;sheet={hb:b.id};const cur=String(S.pbid)===String(b.id);
openSheet('<h1 style="margin:0">'+esc(b.title)+'</h1><p style="color:var(--mut);margin:4px 0 10px">'+bMeta(b)+(cur?' | em andamento':'')+'</p>'+b.recs.map(r=>'<div class="ent">'+(r.thumb?'<img data-a="hph" data-id="'+r.id+'" src="'+r.thumb+'" alt="" decoding="async">':'<div class="ph"></div>')+'<div class="nm">'+esc(r.n)+'<small style="display:block;color:var(--mut);font-weight:400">'+(pMeta(r)||'sem dados')+'</small></div></div>').join('')+
'<button class="btn" data-a="hpdf" style="margin-top:12px">Gerar PDF</button><button class="btn sec" data-a="hre" style="margin-top:8px">'+(cur?'Em edição agora':'Reabrir para editar')+'</button><div class="row" style="margin-top:8px"><button class="btn sec" data-a="cl">Fechar</button><button class="btn dg" data-a="hdel">Excluir</button></div>')}
function pfilt(t){t=norm(t);document.querySelectorAll('#app .ent[data-nm]').forEach(e=>{e.style.display=(!t||e.dataset.nm.includes(t))?'':'none'})}
function autoCode(v){const key=String(v).trim().toLowerCase();if(!key||!sheet||sheet.pp===undefined)return;const r=[...S.phist.flatMap(b=>b.recs),...S.prod].reverse().find(x=>x.n.toLowerCase()===key);if(!r)return;const c=$('#pcd');if(c&&!c.value.trim()&&r.c)c.value=r.c;if(r.u&&!sheet.pp&&!sheet.ws.length&&r.u!==sheet.u){sheet.u=r.u;setDots('pu',r.u);pRefresh()}}
const UNIT3=[['kg','Peso','kg'],['un','Unidade','un'],['cx','Caixa','cx']];
function dotsHtml(id,opts,val,none,cls){const v=opts.some(o=>o[0]===val)?val:(none?'':opts[0][0]);return '<div class="dots'+(cls?' '+cls:'')+'" id="'+id+'" data-v="'+esc(v)+'">'+opts.map(o=>'<button type="button" class="dot'+(o[0]===v?' on':'')+'" data-a="dot" data-v="'+esc(o[0])+'"><i></i><span>'+esc(o[1])+(o[2]?'<small>'+esc(o[2])+'</small>':'')+'</span></button>').join('')+'</div>'}
function setDots(id,v){const w=$('#'+id);if(!w)return;w.dataset.v=v;w.querySelectorAll('.dot').forEach(x=>x.classList.toggle('on',x.dataset.v===v))}
let ppre=null;
function prodPhotoA(pre){ppre=pre||null;sheet={pf:3};pfm='prod';photo=null;repl=null;openSheet('<h1 style="margin:0">Foto do item</h1><p style="color:var(--mut)">Tire a foto do item primeiro. Em seguida você informa o produto e registra os pesos, um por um.</p><button class="btn" data-a="ptake" style="margin-top:8px">Tirar foto</button><button class="btn sec" data-a="pskip" style="margin-top:8px">Continuar sem foto</button><button class="back" data-a="cl" style="display:block;margin:10px auto 0">Cancelar</button>')}
function prodSheet(id,pre){const r=id?S.prod.find(x=>String(x.id)===String(id)):null;pre=pre||{};const leg=!!r&&!r.ws;
sheet={pp:r?r.id:0,ws:r&&r.ws?r.ws.slice():[],u:r?(r.u||'kg'):(pre.u||'kg'),bq:r?(leg?r.q||0:r.bq||0):0,bp:r?(leg?r.p||0:r.bp||0):0};
if(r)photo=null;repl=null;
const rc=[...new Set(S.prod.map(x=>x.n))].slice(-6).reverse(),hasPh=!!(photo||(r&&r.ph));
openSheet('<h1 style="margin:0">'+(r?'Item da produção':'Novo item')+'</h1><img id="prev" alt="" style="height:120px"><button class="'+(hasPh?'back':'btn sec')+'" data-a="ph" style="'+(hasPh?'padding:8px 0':'margin-top:8px')+'">'+(hasPh?'Trocar foto':'Tirar / escolher foto')+'</button>'+
'<label>Produto</label><input id="pnm" value="'+esc(r?r.n:(pre.n||''))+'" placeholder="Ex.: Charque" autocomplete="off">'+(rc.length?'<div class="chips">'+rc.map(n=>'<button type="button" class="chip" data-a="pch" data-v="'+esc(n)+'">'+esc(n)+'</button>').join('')+'</div>':'')+
'<label>Código</label><input id="pcd" value="'+esc(r?r.c||'':(pre.c||''))+'" placeholder="Código do produto" autocomplete="off"><label>Medida</label>'+dotsHtml('pu',UNIT3,sheet.u)+
(sheet.bq||sheet.bp?'<p style="color:var(--mut);font-size:13px;margin:8px 0 0">Registro anterior: '+[sheet.bq?fmt(sheet.bq):'',sheet.bp?fmtU(sheet.bp,'kg')+' kg':''].filter(Boolean).join(' | ')+' (soma com os novos)</p>':'')+
'<div class="wbox"><label id="pwl2" style="margin:0 0 6px"></label><div class="chips" id="pwu" style="margin:0 0 8px;align-items:center"></div><div class="row"><input id="pw" class="nin" inputmode="decimal" autocomplete="off" enterkeyhint="done" style="font-size:22px;font-weight:700"><button class="btn" data-a="pwadd" style="flex:none;width:auto;padding:12px 18px">Confirmar</button></div><div class="wl" id="pwl"></div><div class="wsum" id="pws"></div></div>'+
'<button class="btn" data-a="psv" style="margin-top:16px">'+(r?'Salvar alterações':'Salvar item')+'</button>'+(r?'<div class="row" style="margin-top:8px"><button class="btn sec" data-a="cl">Cancelar</button><button class="btn dg" data-a="pdel">Excluir</button></div>':'<button class="btn sec" data-a="psm" style="margin-top:8px">+ Salvar e próximo item</button><button class="back" data-a="cl" style="display:block;margin:10px auto 0">Cancelar</button>'));
const pv=$('#prev');if(photo){pv.src=photo.full;pv.style.display='block'}else if(r&&r.ph)phGet(r.id).then(f=>{const p=$('#prev');if(p&&f&&sheet&&sheet.pp===r.id&&!photo){p.src=f;p.style.display='block'}});
pRefresh();setTimeout(()=>{const ac=document.activeElement,t=$('#pnm'),f=t&&!t.value?t:$('#pw');if(f&&(!ac||ac===document.body||ac.tagName==='BUTTON'))f.focus()},150)}
function pRefresh(){const sh=sheet;if(!sh||sh.pp===undefined)return;const u=sh.u,kg=u==='kg',g=(S.pwu||'g')==='g',vs=sh.ws;
const lb=$('#pwl2');if(lb)lb.textContent=kg?'Peso de cada saquinho':u==='un'?'Quantidade (un)':'Quantidade (caixas)';
const tg=$('#pwu');if(tg){tg.style.display=kg?'flex':'none';tg.innerHTML='<span style="font-size:12px;color:var(--mut);margin-right:2px">Digitar em</span><button type="button" class="chip'+(g?' on':'')+'" data-a="pwu" data-v="g">gramas</button><button type="button" class="chip'+(g?'':' on')+'" data-a="pwu" data-v="kg">kg</button>'}
const inp=$('#pw');if(inp)inp.placeholder=kg?(g?'Ex.: 350':'Ex.: 0,350'):'Ex.: 12';
const l=$('#pwl');if(l)l.innerHTML=vs.length?vs.map((w,i)=>'<button type="button" class="wchip" data-a="pwdel" data-i="'+i+'"><b>'+(i+1)+'</b>'+(kg?fmtU(w,'kg')+' kg':fmt(w)+' '+u)+'<em>×</em></button>').join(''):'<span style="color:var(--mut);font-size:13px">Nenhum peso confirmado ainda.</span>';
const sm=Math.round(vs.reduce((a,b)=>a+b,0)*1000)/1000,s=$('#pws');if(s)s.textContent=vs.length?(kg?pl(vs.length,'saquinho','saquinhos')+' | '+fmtU(sm,'kg')+' kg':pl(vs.length,'lançamento','lançamentos')+' | '+fmt(sm)+' '+u):''}
function addW(){const i=$('#pw');if(!i||!sheet||!sheet.ws)return false;let v=num(i.value);if(!(v>0)){toast('Informe o peso');return false}const kg=sheet.u==='kg';if(kg&&(S.pwu||'g')==='g')v=v/1000;v=Math.round(v*1000)/1000;if(!(v>0)){toast('Valor muito pequeno. Confira se está em gramas ou kg.');return false}
if(kg&&v>50&&sheet.hv!==v){sheet.hv=v;toast('Confirma '+fmtU(v,'kg')+' kg? Toque em Confirmar de novo.');return false}
sheet.ws.push(v);i.value='';pRefresh();const l=$('#pwl');if(l)l.scrollTop=l.scrollHeight;i.focus();return true}
function saveProd(){const sh=sheet,n=$('#pnm').value.trim(),c=$('#pcd').value.trim();if(!n){toast('Informe o produto');return false}
const pw=$('#pw');if(pw&&pw.value.trim()&&!addW())return false;
const ws=sh.ws,u=sh.u,bq=sh.bq||0,bp=sh.bp||0;if(!ws.length&&!bq&&!bp){toast('Confirme ao menos um peso');return false}
const sum=Math.round(ws.reduce((a,b)=>a+b,0)*1000)/1000;let q,pp;if(u==='kg'){q=bq+ws.length;pp=Math.round((bp+sum)*1000)/1000}else{q=Math.round((bq+sum)*1000)/1000;pp=bp}
let r=sh.pp?S.prod.find(x=>String(x.id)===String(sh.pp)):null;
if(r){Object.assign(r,{n,c,u,ws:ws.slice(),q,p:pp,bq,bp})}else{r={id:Date.now()+Math.random(),n,c,u,ws:ws.slice(),q,p:pp,bq,bp,thumb:null,ph:0,t:Date.now()};S.prod.push(r)}
if(photo){r.thumb=photo.thumb;r.ph=1;phPut(r.id,photo.full)}save();return true}
async function viewProd(id,hid){const hb=hid?S.phist.find(x=>String(x.id)===String(hid)):null,r=(hb?hb.recs:S.prod).find(x=>String(x.id)===String(id));if(!r)return;const f=r.ph?await phGet(r.id):null,src=f||r.thumb;sheet={vp:id};
openSheet('<h1 style="margin:0">'+esc(r.n)+'</h1><p style="color:var(--mut);margin:4px 0 10px">'+(pMeta(r)||'sem dados')+'</p>'+(src?'<img src="'+src+'" alt="" style="width:100%;max-height:62vh;object-fit:contain;border-radius:12px;background:var(--bd);display:block">':'<p style="color:var(--mut)">Este registro está sem foto.</p>')+(hb?'':'<button class="btn sec" data-a="vrep" data-id="'+r.id+'" style="margin-top:12px">'+(src?'Trocar foto':'Adicionar foto')+'</button>')+'<button class="back" data-a="'+(hb?'hopen':'cl')+'" data-id="'+(hb?hb.id:'')+'" style="display:block;margin:10px auto 0">'+(hb?'‹ Voltar':'Fechar')+'</button>')}
function pdfSheetP(hid){const hb=hid?S.phist.find(x=>String(x.id)===String(hid)):null;if(!hb&&!S.prod.length){toast('Registre ao menos uma produção');return}sheet={pt:1,h:hb?hb.id:0};const ch=[...new Set([...(S.ptl||[]),'Nova produção','Charque'])].slice(0,6);
openSheet('<h1 style="margin:0">Título do PDF</h1><p style="color:var(--mut)">Esse título aparece no cabeçalho de todas as páginas.</p><label>Título</label><input id="ptt" value="'+esc(hb?hb.title:'Nova produção')+'" autocomplete="off" enterkeyhint="done"><div class="chips">'+ch.map(t=>'<button type="button" class="chip" data-a="ptc" data-v="'+esc(t)+'">'+esc(t)+'</button>').join('')+'</div><button class="btn" data-a="ppdf" style="margin-top:14px">Gerar PDF</button><button class="back" data-a="cl" style="display:block;margin:10px auto 0">Cancelar</button>');
setTimeout(()=>{const i=$('#ptt');if(i){i.focus();i.select()}},80)}
async function makeProdPdf(title,list){
const E=list||S.prod;if(!E.length){toast('Registre ao menos uma produção');return}
if(!window.jspdf){toast('PDF indisponível (sem internet?)');return}
const {jsPDF}=window.jspdf,doc=new jsPDF({unit:'mm',format:'a4'}),d=dt();
const GN=[46,11,7],AC=[232,84,28],TX=[34,26,24],MU=[130,112,106],LN=[234,224,219],SF=[252,247,244];
const li=s=>new Promise(r=>{if(!s)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
const PW=210,M=14,CW=182,N=E.length,TT=title.toUpperCase(),PF=new Map(),IM=new Map();
for(const e of E){const f=e.ph?await phGet(e.id):null;PF.set(e.id,f);IM.set(e.id,await li(f))}
const band=()=>{doc.setFillColor(...GN);doc.rect(0,0,PW,20,'F');doc.setFont('helvetica','bold');let fs=13;doc.setFontSize(fs);while(fs>8&&doc.getTextWidth(TT)>CW-64){fs--;doc.setFontSize(fs)}doc.setTextColor(255,255,255);doc.text(TT,M,12.8);doc.setFontSize(10);doc.text('REF. '+d,PW-M-17,12.8,{align:'right'});try{doc.addImage(LOGO,'PNG',PW-M-13,3.5,13,13)}catch(z){}doc.setFillColor(...AC);doc.rect(0,20,PW,.9,'F')};
const AY=33;
E.forEach((e,i)=>{if(i)doc.addPage();band();
let lines=[];if(e.ws&&e.ws.length>1){const vs=e.ws.map(w=>(e.u||'kg')==='kg'?fmtU(w,'kg'):fmt(w));doc.setFont('helvetica','normal');doc.setFontSize(9);let cur='';vs.forEach(v=>{const t=cur?cur+'  |  '+v:v;if(cur&&doc.getTextWidth(t)>CW-16){lines.push(cur);cur=v}else cur=t});if(cur)lines.push(cur);if(lines.length>8){lines=lines.slice(0,8);lines[7]+='  ...'}}
const FH=lines.length?Math.ceil(71.8+4.6*lines.length):64,FY=284-FH,MH=FY-AY-8;
doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(...MU);doc.text('REGISTRO '+(i+1)+' DE '+N,M,28);
const im=IM.get(e.id);let w=CW,h=70;if(im){h=CW*im.height/im.width;if(h>MH){w=MH*im.width/im.height;h=MH}}
const cx=M+(CW-w)/2;
if(im){try{doc.addImage(PF.get(e.id),'JPEG',cx,AY,w,h,undefined,'FAST')}catch(z){}doc.setDrawColor(...LN);doc.setLineWidth(.3);doc.roundedRect(cx,AY,w,h,1.5,1.5,'S')}
else{doc.setFillColor(...SF);doc.roundedRect(cx,AY,w,h,1.5,1.5,'F');doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(...MU);doc.text('Sem foto',cx+w/2,AY+h/2,{align:'center'})}
doc.setFillColor(...SF);doc.setDrawColor(...GN);doc.setLineWidth(.6);doc.roundedRect(M,FY,CW,FH,3,3,'FD');
doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...AC);doc.text('PRODUTO',M+8,FY+9);
let fs=24;doc.setFontSize(fs);while(fs>12&&doc.getTextWidth(e.n)>CW-16){fs-=2;doc.setFontSize(fs)}
doc.setTextColor(...TX);
if(doc.getTextWidth(e.n)<=CW-16)doc.text(e.n,M+8,FY+20);
else{const wd=e.n.split(' ');let l1='',i2=0;for(;i2<wd.length;i2++){const t=(l1?l1+' ':'')+wd[i2];if(l1&&doc.getTextWidth(t)>CW-16)break;l1=t}
const rest=wd.slice(i2).join(' ');let l2=rest;while(l1.length>3&&doc.getTextWidth(l1)>CW-16)l1=l1.slice(0,-2);
while(l2.length>3&&doc.getTextWidth(l2)>CW-16)l2=l2.slice(0,-2);if(l2!==rest)l2=l2.trim()+'...';
doc.text(l1,M+8,FY+16);if(l2)doc.text(l2,M+8,FY+22.5)}
doc.setDrawColor(...LN);doc.setLineWidth(.3);doc.line(M+8,FY+26,M+CW-8,FY+26);
const cw=(CW-16)/3,vals=[['QUANTIDADE',e.q?fmt(e.q)+' '+(e.u==='cx'?'cx':'un'):'-'],['PESO',e.p?fmtU(e.p,'kg')+' kg':'-'],['CÓDIGO',e.c||'-']];
vals.forEach((v,j)=>{const x=M+8+cw*j;if(j){doc.setDrawColor(...LN);doc.line(x-4,FY+32,x-4,FY+56)}
doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...MU);doc.text(v[0],x,FY+36);
let f2=20;doc.setFontSize(f2);while(f2>10&&doc.getTextWidth(v[1])>cw-8){f2--;doc.setFontSize(f2)}doc.setTextColor(...TX);doc.text(v[1],x,FY+50)});
if(lines.length){doc.setDrawColor(...LN);doc.setLineWidth(.3);doc.line(M+8,FY+61,M+CW-8,FY+61);doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...MU);doc.text((e.u||'kg')==='kg'?'PESAGENS (KG)':'LANÇAMENTOS ('+(e.u==='cx'?'CX':'UN')+')',M+8,FY+66.5);doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(...TX);lines.forEach((ln,q2)=>doc.text(ln,M+8,FY+72+4.6*q2))}});
let tq=0,tc=0,tp=0;E.forEach(e=>{if(e.u==='cx')tc+=e.q||0;else tq+=e.q||0;tp+=e.p||0});
doc.addPage();band();let y=36;
doc.setFont('helvetica','bold');doc.setFontSize(24);doc.setTextColor(...TX);doc.text('Resumo',M,y);
doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.setTextColor(...MU);doc.text(N+(N===1?' registro':' registros'),M,y+7);y+=17;
const RH=7.8,th=()=>{doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...MU);doc.text('PRODUTO',M,y+3.5);doc.text('QUANTIDADE',M+112,y+3.5,{align:'right'});doc.text('PESO',M+146,y+3.5,{align:'right'});doc.text('CÓDIGO',M+CW,y+3.5,{align:'right'});doc.setDrawColor(...GN);doc.setLineWidth(.5);doc.line(M,y+5.5,M+CW,y+5.5);y+=8};
th();
E.forEach(e=>{if(y+RH>278){doc.addPage();band();y=32;th()}
let nm=e.n;doc.setFont('helvetica','normal');doc.setFontSize(10.5);while(nm.length>3&&doc.getTextWidth(nm)>78)nm=nm.slice(0,-2);if(nm!==e.n)nm=nm.trim()+'...';
doc.setTextColor(...TX);doc.text(nm,M,y+5.2);
doc.setFont('helvetica','bold');doc.text(e.q?fmt(e.q)+' '+(e.u==='cx'?'cx':'un'):'-',M+112,y+5.2,{align:'right'});doc.text(e.p?fmtU(e.p,'kg')+' kg':'-',M+146,y+5.2,{align:'right'});
doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(...MU);doc.text(e.c||'-',M+CW,y+5.2,{align:'right'});
doc.setDrawColor(...LN);doc.setLineWidth(.2);doc.line(M,y+RH-.4,M+CW,y+RH-.4);y+=RH});
if(y+RH>278){doc.addPage();band();y=32}
doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.setTextColor(...GN);doc.text('TOTAL',M,y+6);doc.text((tq||tc)?[tq?fmt(tq)+' un':'',tc?fmt(tc)+' cx':''].filter(Boolean).join(' + '):'-',M+112,y+6,{align:'right'});doc.text(tp?fmtU(tp,'kg')+' kg':'-',M+146,y+6,{align:'right'});
const PN=doc.getNumberOfPages();for(let q=1;q<=PN;q++){doc.setPage(q);doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(...MU);doc.text(title+'  |  REF. '+d,M,291);doc.text(q+' / '+PN,PW-M,291,{align:'right'})}
const _b=doc.output('blob'),_n=title.replace(/[\\/:*?"<>|]/g,'')+' REF. '+d+'.pdf';await pdfSave(k,_n,_b);if(await dl(_n,_b))toast('PDF salvo')}
