/* foto: câmera ou galeria, para todo o app */
(()=>{const pf=$('#pf'),abrir=HTMLInputElement.prototype.click,cx=document.createElement('div');
cx.id='fsrc';cx.hidden=true;cx.innerHTML='<div role="dialog" aria-label="Adicionar foto"><button type="button" class="btn" data-f="cam">Tirar foto</button><button type="button" class="btn sec" data-f="gal">Escolher da galeria</button><button type="button" class="btn sec" data-f="x">Cancelar</button></div>';
document.body.appendChild(cx);
pf.click=()=>{cx.hidden=false};
cx.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-f]');if(!b&&e.target!==cx)return;cx.hidden=true;const f=b&&b.dataset.f;if(f!=='cam'&&f!=='gal')return;
if(f==='cam')pf.setAttribute('capture','environment');else pf.removeAttribute('capture');abrir.call(pf)})})();
$('#pf').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const prevPh=photo;photo=await compress(f);if(!photo&&sheet&&sheet.pf===2)photo=prevPh;if(repl){const en=(view==='prod'?S.prod:S.entries[view]).find(x=>String(x.id)===repl);repl=null;if(en&&photo){en.thumb=photo.thumb;en.ph=1;phPut(en.id,photo.full);save();render();toast('Foto trocada')}photo=null;return}if(pfm==='prod'&&sheet&&sheet.pf===3){if(!photo){toast('Não foi possível ler a foto');return}prodSheet(null,ppre);return}if(pfm==='first'&&sheet&&sheet.pf){if(!photo){toast('Não foi possível ler a foto');return}if(sheet.pf===2){const pv=$('#fpv');pv&&(pv.src=photo.full);toast('Foto trocada');return}fotoSheetB();return}const p=$('#prev');if(p&&photo){p.src=photo.full;p.style.display='block'}});
$('#rf').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r=new FileReader();r.onload=async()=>{try{const v=JSON.parse(r.result);if(!v.items||!v.entries)throw 0;const ph=v.photos||{};delete v.photos;S=v;migrate();for(const k of Object.keys(S.entries))for(const e of S.entries[k])if(ph[String(e.id)]){phPut(e.id,ph[String(e.id)]);if(!e.thumb)e.thumb=await thumbOf(ph[String(e.id)]);e.ph=1}for(const e of S.prod||[])if(ph[String(e.id)]){phPut(e.id,ph[String(e.id)]);if(!e.thumb)e.thumb=await thumbOf(ph[String(e.id)]);e.ph=1}for(const b of S.phist||[])for(const e of b.recs)if(ph[String(e.id)]){phPut(e.id,ph[String(e.id)]);e.ph=1}for(const k of Object.keys(S.nw||{}))for(const e of S.nw[k])if(ph[String(e.id)]){phPut(e.id,ph[String(e.id)]);if(!e.thumb)e.thumb=await thumbOf(ph[String(e.id)]);e.ph=1}for(const e of (S.uc&&S.uc.pend)||[])if(ph[String(e.id)]){phPut(e.id,ph[String(e.id)]);if(!e.thumb)e.thumb=await thumbOf(ph[String(e.id)]);e.ph=1}await migratePh();save();view='home';render();toast('Backup restaurado')}catch(x){toast('Arquivo de backup inválido')}};r.readAsText(f)});
async function dl(name,data){const blob=data instanceof Blob?data:new Blob([data],{type:'application/json'});
try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),8000);return true}catch(e){toast('Não foi possível salvar');return false}}
async function backup(){const ph={};for(const k of Object.keys(S.entries))for(const e of S.entries[k])if(e.ph){const f=await phGet(e.id);if(f)ph[String(e.id)]=f}
for(const e of S.prod||[])if(e.ph){const f=await phGet(e.id);if(f)ph[String(e.id)]=f}
for(const b of S.phist||[])for(const e of b.recs)if(e.ph&&!ph[String(e.id)]){const f=await phGet(e.id);if(f)ph[String(e.id)]=f}
for(const k of Object.keys(S.nw||{}))for(const e of S.nw[k])if(e.ph){const f=await phGet(e.id);if(f)ph[String(e.id)]=f}
for(const e of (S.uc&&S.uc.pend)||[])if(e.ph&&!ph[String(e.id)]){const f=await phGet(e.id);if(f)ph[String(e.id)]=f}
await dl('backup-descarte '+dt()+'.json',JSON.stringify({...S,photos:ph}))}
async function makePdf(k){
const E=S.entries[k],NW=(S.nw&&S.nw[k])||[];if(!E.length&&!NW.length){toast('Adicione ao menos um registro');return}
if(!window.jspdf){toast('PDF indisponível (sem internet?)');return}
const {jsPDF}=window.jspdf,doc=new jsPDF({unit:'mm',format:'a4'}),d=dt();
const title=k==='folhagem'?'Resumo de Folhagem Fornecedor 1651: Wictor REF. '+d:'Relatório Descarte '+SECS[k].nome+' REF. '+d;
const GN=[10,58,44],AC=[15,157,104],TX=[28,32,30],MU=[118,122,118],LN=[225,228,224],SF=[244,246,244];
const li=s=>new Promise(r=>{if(!s)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
const IM=new Map(),PF=new Map();for(const e of E.concat(NW)){const f=e.ph?await phGet(e.id):null;PF.set(e.id,f);IM.set(e.id,await li(f))}
let T=totals(k).sort((a,b)=>{const ga=k==='pele'?GR.indexOf(a.g):0,gb=k==='pele'?GR.indexOf(b.g):0;return ga-gb||NC(a.n,b.n)});
if(k==='pele'){const T0=T;T=T0.filter(t=>!GR.includes(t.g));GR.forEach(g=>{T=T.concat(pairSort(T0.filter(t=>t.g===g),t=>t.n))})}
const fol=k==='folhagem',PW=210,M=14,CW=182,COLW=89,XS=[M,M+COLW+4],U=fmtU;
const band=()=>{doc.setFillColor(...GN);doc.rect(0,0,PW,20,'F');doc.setFont('helvetica','bold');doc.setFontSize(9);doc.setTextColor(255,255,255);doc.text(fol?'RESUMO DE FOLHAGEM  |  FORNECEDOR 1651: WICTOR':'RELATÓRIO DE DESCARTE  |  '+SECS[k].nome.toUpperCase(),M,12.5);doc.setFontSize(11);doc.text('REF. '+d,PW-M,12.5,{align:'right'})};
const fit=(im,w,mh)=>{if(!im)return[w,Math.min(mh,40)];const h=w*im.height/im.width;return h>mh?[mh*im.width/im.height,mh]:[w,h]};
const cont=t=>{doc.addPage();band();doc.setFont('helvetica','bold');doc.setFontSize(16);doc.setTextColor(...TX);doc.text(t.n+'  (cont.)',M,32);return 42};
let first=true,y=0;
for(const t of T){
const L=E.filter(e=>e.item===t.n),n=L.length;
if(!first)doc.addPage();first=false;
band();y=32;
if(k==='pele'){doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(...AC);doc.text(String(t.g).toUpperCase(),M,y);y+=4}
let fs=30;doc.setFont('helvetica','bold');doc.setFontSize(fs);while(fs>16&&doc.getTextWidth(t.n)>CW){fs-=2;doc.setFontSize(fs)}
doc.setTextColor(...TX);doc.text(t.n,M,y+10);y+=17;
const ct=t.c?'CÓD. '+t.c:'SEM CÓDIGO';doc.setFont('helvetica','bold');doc.setFontSize(12);const pw=doc.getTextWidth(ct)+10;
doc.setDrawColor(...(t.c?AC:LN));doc.setLineWidth(.5);doc.roundedRect(M,y,pw,9,4.5,4.5,'S');doc.setTextColor(...(t.c?AC:MU));doc.text(ct,M+5,y+6.3);if(t.cs){const bt='PESADO COM O SACO';doc.setFontSize(9);const bw=doc.getTextWidth(bt)+10;doc.setFillColor(...SF);doc.setDrawColor(...AC);doc.setLineWidth(.5);doc.roundedRect(M+pw+4,y,bw,9,4.5,4.5,'FD');doc.setTextColor(...AC);doc.text(bt,M+pw+9,y+6.1)}y+=15;
doc.setFillColor(...GN);doc.roundedRect(M,y,CW,42,3,3,'F');
doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(170,205,184);doc.text('TOTAL',M+8,y+9);
const tv=U(t.q,t.u);doc.setFont('helvetica','bold');doc.setFontSize(46);doc.setTextColor(255,255,255);doc.text(tv,M+8,y+31);
const tw=doc.getTextWidth(tv);doc.setFontSize(20);doc.text(t.u,M+8+tw+3,y+31);
doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(170,205,184);doc.text(n+(n===1?' pesagem':' pesagens'),PW-M-8,y+9,{align:'right'});
if(n>1){const pr=t.p.map(x=>U(x,t.u)).join(' + '),room=CW-16-tw-34;let pf=13;doc.setFont('helvetica','bold');doc.setFontSize(pf);while(pf>7&&doc.getTextWidth(pr)>room){pf--;doc.setFontSize(pf)}doc.setTextColor(255,255,255);doc.text(pr,PW-M-8,y+31,{align:'right'})}
y+=50;
let i=0;
while(i<n){
if(284-y<76)y=cont(t);
const single=n===1,per=single?1:2,grp=L.slice(i,i+per),mh=Math.min(single?150:125,284-y-16);
const dims=grp.map(e=>single?fit(IM.get(e.id),CW,mh):fit(IM.get(e.id),COLW,mh));
const rh=Math.max(...dims.map(x=>x[1]));
grp.forEach((e,j)=>{const w=dims[j][0],h=dims[j][1],cx=single?(PW-w)/2:XS[j]+(COLW-w)/2;
if(IM.get(e.id)){try{doc.addImage(PF.get(e.id),'JPEG',cx,y,w,h,undefined,'FAST')}catch(z){}doc.setDrawColor(...LN);doc.setLineWidth(.3);doc.roundedRect(cx,y,w,h,1.5,1.5,'S')}
else{doc.setFillColor(...SF);doc.roundedRect(cx,y,w,h,1.5,1.5,'F');doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(...MU);doc.text('Sem foto',cx+w/2,y+h/2,{align:'center'})}
const pp=pes(k,e);
doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(...MU);doc.text(pp[1]>1?'PESAGEM '+pp[0]+' DE '+pp[1]:'PESAGEM ÚNICA',cx,y+h+7);
doc.setFont('helvetica','bold');doc.setFontSize(15);doc.setTextColor(...TX);doc.text(U(e.qty,t.u)+' '+t.u,cx+w,y+h+7.5,{align:'right'})});
y+=rh+16;i+=per}
}
const wrapT=(t,w,fs,mx)=>{doc.setFont('helvetica','normal');doc.setFontSize(fs);const out=[];String(t||'').split('\n').forEach(par=>{let cur='';par.split(/\s+/).filter(Boolean).forEach(wd=>{while(doc.getTextWidth(wd)>w&&wd.length>3)wd=wd.slice(0,-1);const tt=cur?cur+' '+wd:wd;if(cur&&doc.getTextWidth(tt)>w){out.push(cur);cur=wd}else cur=tt});if(cur)out.push(cur)});if(out.length>mx){out.length=mx;out[mx-1]+=' ...'}return out};
NW.forEach((e,qi)=>{if(!first)doc.addPage();first=false;band();
doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(...AC);doc.text('DESCARTE AVULSO  |  SEM PESAGEM',M,32);
doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(...MU);doc.text('REGISTRO '+(qi+1)+' DE '+NW.length,M,38);
const ln=wrapT(e.obs,CW-16,11,14),fh=ln.length?Math.ceil(18+ln.length*5.4):0,AY=42,mh=284-AY-(fh?fh+8:0),im=IM.get(e.id),[w,h]=im?fit(im,CW,mh):[CW,Math.min(mh,60)],cx=(PW-w)/2;
if(im){try{doc.addImage(PF.get(e.id),'JPEG',cx,AY,w,h,undefined,'FAST')}catch(z){}doc.setDrawColor(...LN);doc.setLineWidth(.3);doc.roundedRect(cx,AY,w,h,1.5,1.5,'S')}
else{doc.setFillColor(...SF);doc.roundedRect(cx,AY,w,h,1.5,1.5,'F');doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(...MU);doc.text('Sem foto',cx+w/2,AY+h/2,{align:'center'})}
if(fh){const fy=284-fh;doc.setFillColor(...SF);doc.setDrawColor(...GN);doc.setLineWidth(.6);doc.roundedRect(M,fy,CW,fh,3,3,'FD');doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...AC);doc.text('OBSERVAÇÃO',M+8,fy+9);doc.setFont('helvetica','normal');doc.setFontSize(11);doc.setTextColor(...TX);ln.forEach((l2,q2)=>doc.text(l2,M+8,fy+16+5.4*q2))}});
doc.addPage();band();y=36;
doc.setFont('helvetica','bold');doc.setFontSize(24);doc.setTextColor(...TX);doc.text('Resumo',M,y);
doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.setTextColor(...MU);doc.text(T.length+(T.length===1?' item':' itens')+'  |  '+E.length+(E.length===1?' registro':' registros')+(NW.length?'  |  '+NW.length+(NW.length===1?' descarte avulso':' descartes avulsos'):''),M,y+7);y+=17;
const RH=7.8,rows=[];
if(k==='pele')GR.forEach(g=>{const r=T.filter(t=>t.g===g);if(r.length){rows.push({hdr:g});pairRows(r).forEach(t=>rows.push(t))}});else T.forEach(t=>rows.push(t));
const th=()=>{doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...MU);doc.text('ITEM',M,y+3.5);doc.text('PESAGENS',M+120,y+3.5,{align:'right'});doc.text('QUANTIDADE',M+154,y+3.5,{align:'right'});doc.text('CÓDIGO',M+CW,y+3.5,{align:'right'});doc.setDrawColor(...GN);doc.setLineWidth(.5);doc.line(M,y+5.5,M+CW,y+5.5);y+=8};
th();
rows.forEach(r=>{if(y+RH>284){doc.addPage();band();y=32;th()}
if(r.hdr){doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...AC);doc.text(r.hdr.toUpperCase(),M,y+5.2);y+=RH;return}
if(r.sum){doc.setFillColor(...SF);doc.rect(M,y,CW,RH-.4,'F');doc.setFont('helvetica','bold');doc.setFontSize(9.5);doc.setTextColor(...AC);doc.text('Pele + Saco ('+r.n+')',M+2,y+5.2);let ps=r.parts.map(x=>U(x,r.u)).join(' + ');doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(...MU);if(doc.getTextWidth(ps)>44)ps='';doc.text(ps,M+120,y+5.2,{align:'right'});doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.setTextColor(...AC);doc.text(U(r.q,r.u)+' '+r.u,M+154,y+5.2,{align:'right'});doc.setDrawColor(...LN);doc.setLineWidth(.2);doc.line(M,y+RH-.4,M+CW,y+RH-.4);y+=RH;return}
doc.setFont('helvetica','normal');doc.setFontSize(10.5);doc.setTextColor(...TX);doc.text(r.n,M,y+5.2);if(r.cs){const nw0=doc.getTextWidth(r.n);doc.setFont('helvetica','bold');doc.setFontSize(7);doc.setTextColor(...AC);doc.text('COM SACO',M+nw0+2,y+5.2);doc.setFont('helvetica','normal');doc.setFontSize(10.5)}
let pt=r.p.length>1?r.p.map(x=>U(x,r.u)).join(' + '):'-';doc.setFontSize(8);doc.setTextColor(...MU);if(doc.getTextWidth(pt)>44)pt=r.p.length+' pesagens';doc.text(pt,M+120,y+5.2,{align:'right'});
doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.setTextColor(...TX);doc.text(U(r.q,r.u)+' '+r.u,M+154,y+5.2,{align:'right'});
doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(...MU);doc.text(r.c||'-',M+CW,y+5.2,{align:'right'});
doc.setDrawColor(...LN);doc.setLineWidth(.2);doc.line(M,y+RH-.4,M+CW,y+RH-.4);y+=RH});
if(NW.length){if(y+RH*2>284){doc.addPage();band();y=32}doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...AC);doc.text('DESCARTES AVULSOS (SEM PESAGEM)',M,y+5.2);y+=RH;
NW.forEach((e,qi)=>{if(y+RH>284){doc.addPage();band();y=32}let tx=(qi+1)+'. '+(e.obs?e.obs.replace(/\s+/g,' '):'(sem observação)'),cut=false;doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(...TX);while(tx.length>3&&doc.getTextWidth(tx)>CW-6){tx=tx.slice(0,-2);cut=true}doc.text(cut?tx.trim()+'...':tx,M,y+5.2);doc.setDrawColor(...LN);doc.setLineWidth(.2);doc.line(M,y+RH-.4,M+CW,y+RH-.4);y+=RH})}
const N=doc.getNumberOfPages();for(let q=1;q<=N;q++){doc.setPage(q);doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(...MU);doc.text(SECS[k].nome+'  |  REF. '+d,M,291);doc.text(q+' / '+N,PW-M,291,{align:'right'})}
const name=title.replace(/[:\/\\]/g,'')+'.pdf';
const _b=doc.output('blob');await pdfSave(k,name,_b);if(await dl(name,_b))toast('PDF salvo')}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
(async()=>{await load();try{LASTK=curKeys();const lb=+localStorage.getItem('dsc-lastbk')||0,sn=snapCols();if(Date.now()-lb>864e5&&Object.values(sn).some(a=>a.length)){backupPut(sn);localStorage.setItem('dsc-lastbk',Date.now())}}catch(e){}render();const sc=syncCfg();if(sc&&sc.auto&&navigator.onLine)ghSync(true)})();
