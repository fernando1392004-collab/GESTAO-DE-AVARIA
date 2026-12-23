/* actions */
document.addEventListener('click',async ev=>{
const b=ev.target.closest('[data-a]');if(!b){if(ev.target.id==='sheet'&&!(sheet&&(sheet.pf===2||sheet.pp!==undefined||sheet.nw!==undefined||sheet.rb!==undefined||sheet.up!==undefined||sheet.sy!==undefined)))closeSheet();return}
const a=b.dataset.a,k=view;
if(a==='open'){view=b.dataset.k;mgr=false;armed=false;render();scrollTo(0,0)}
else if(a==='home'){view='home';mgr=false;render()}
else if(a==='reg')regSheet(+b.dataset.i);
else if(a==='th'){const m=b.dataset.m;try{if(m==='auto')localStorage.removeItem('dsc-theme');else localStorage.setItem('dsc-theme',m)}catch(x){}if(m==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',m);render()}
else if(a==='tk'){S.done=S.done||{};if(isDone(b.dataset.k))delete S.done[b.dataset.k];else S.done[b.dataset.k]=dt();save();render()}
else if(a==='fab'){if(view==='tarefas'){if(tsub==='forn')fornSheet();else{const i=$('#ntk');if(i){scrollTo(0,0);i.focus()}}}else if(view==='busca'){const i=$('#q');i&&i.focus()}else if(isSec()){if(mgr)newSheet();else quickSheet(view)}else need(kk=>{view=kk;mgr=false;render();quickSheet(kk)})}
else if(a==='qr'){closeSheet();regSheet(+b.dataset.i)}
else if(a==='sr'){view=b.dataset.k;mgr=false;render();regSheet(+b.dataset.i)}
else if(a==='gor'){const r=$('#regs');r&&r.scrollIntoView({behavior:'smooth'})}
else if(a==='ta')addTask();
else if(a==='tt'){const t=S.tasks.find(x=>String(x.id)===b.dataset.id);if(t){if(isRec(t))t.dd=t.dd===dt()?'':dt();else t.done=!t.done;save();render()}}
else if(a==='td'){const tk=S.tasks.find(x=>String(x.id)===b.dataset.id);if(tk&&isRec(tk)&&!sheet&&!b.dataset.arm){b.dataset.arm=1;b.textContent='Excluir?';b.style.fontSize='13px';return}S.tasks=S.tasks.filter(x=>String(x.id)!==b.dataset.id);save();closeSheet();render()}
else if(a==='te')taskSheet(b.dataset.id);
else if(a==='tsv'){const t=S.tasks.find(x=>String(x.id)===String(sheet.t)),v=$('#etk').value.trim();if(!v){toast('Digite a tarefa');return}if(t){const was=isRec(t);t.t=v;t.r=ORD.filter(d=>rsel.includes(d));if(was&&!t.r.length)t.done=t.dd===dt()}save();closeSheet();render()}
else if(a==='tclr'){S.tasks=S.tasks.filter(x=>tArea(x)!==curArea()||isRec(x)||!x.done);save();render()}
else if(a==='nav'){const n=b.dataset.n;
if(n==='home'){view='home';mgr=false;render();scrollTo(0,0)}
else if(n==='tarefas'){view='tarefas';mgr=false;render();scrollTo(0,0)}
else if(n==='busca'){view='busca';mgr=false;render();scrollTo(0,0);const i=$('#q');i&&i.focus()}
else if(n==='bk')bkSheet();
else if(n==='pdf')pdfsSheet();
else if(n==='itens'){if(isSec()){mgr=!mgr;render();scrollTo(0,0)}else need(kk=>{view=kk;mgr=true;render();scrollTo(0,0)})}
else if(n==='regs')need(kk=>{view=kk;mgr=false;render();setTimeout(()=>{const r=$('#regs');r&&r.scrollIntoView({behavior:'smooth'})},60)})}
else if(a==='ps'){const f=pend;closeSheet();f&&f(b.dataset.k)}
else if(a==='done'){mgr=false;render();scrollTo(0,0)}
else if(a==='edit')editSheet(+b.dataset.i);
else if(a==='rph')await viewPhoto(b.dataset.id);
else if(a==='vrep'){closeSheet();repl=b.dataset.id;$('#pf').click()}
else if(a==='pfo'){fotoSheetA();$('#pf').click()}
else if(a==='ptake'){repl=null;$('#pf').click()}
else if(a==='fpick'){sheet.sel=+b.dataset.i;document.querySelectorAll('#fl .item').forEach(x=>x.classList.toggle('sel',+x.dataset.i===sheet.sel));const it=S.items[k][sheet.sel];$('#fql').textContent=it.u==='kg'?'Peso de '+it.n+' (kg)':'Quantidade de '+it.n+' ('+UL[it.u]+')';const q=$('#fqty');q&&q.focus()}
else if(a==='fsv'){if(saveFirst()){closeSheet();render();toast('Registro adicionado')}}
else if(a==='fsn'){if(saveFirst()){render();fotoSheetA();$('#pf').click();toast('Registro salvo. Tire a próxima foto.')}}
else if(a==='tsub'){tsub=b.dataset.s;render()}
else if(a==='fa')addForn();
else if(a==='fr'){const f=S.forn.find(x=>String(x.id)===b.dataset.id);if(f){f.rec=f.rec===wk()?'':wk();save();render()}}
else if(a==='fe')fornSheet(b.dataset.id);
else if(a==='fd'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Excluir?';b.style.fontSize='13px';return}S.forn=S.forn.filter(x=>String(x.id)!==b.dataset.id);save();render()}
else if(a==='fnsv'){const n=$('#fnm').value.trim();if(!n){toast('Informe o fornecedor');return}const d=$('#fdy').value,o=$('#fob').value.trim(),f=sheet.f?S.forn.find(x=>String(x.id)===String(sheet.f)):null;if(f){f.n=n;f.d=d;f.o=o}else S.forn.push({id:Date.now()+Math.random(),n,d,o,rec:''});save();closeSheet();render()}
else if(a==='fnde'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Toque de novo para excluir';return}S.forn=S.forn.filter(x=>String(x.id)!==String(sheet.f));save();closeSheet();render();toast('Fornecedor excluído')}
else if(a==='se'){const L=S.items[k],it=L[sheet.e],n=$('#nn').value.trim();if(!n){toast('Informe o nome');return}
if(L.some((x,j)=>j!==sheet.e&&x.n.toLowerCase()===n.toLowerCase())){toast('Já existe um item com esse nome');return}
const old=it.n;it.n=n;it.c=$('#cod').value.trim();if(k==='pele'){it.g=$('#ng').dataset.v;if($('#ncs'))it.cs=$('#ncs').dataset.v==='1'}else it.u=$('#nu').dataset.v;
S.entries[k].forEach(e=>{if(e.item===old)e.item=n});save();closeSheet();render();toast('Item atualizado')}
else if(a==='de'){const L=S.items[k],it=L[sheet.e];
if(S.entries[k].some(e=>e.item===it.n)){toast('Remova antes os registros deste item');return}
if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Toque de novo para excluir';return}
L.splice(sheet.e,1);save();closeSheet();render();toast('Item excluído')}
else if(a==='new')newSheet();
else if(a==='cl')closeSheet();
else if(a==='ph'){repl=null;$('#pf').click()}
else if(a==='add'||a==='more'){const it=S.items[k][sheet.i],q=num($('#qty').value);if(q<=0){toast('Informe a quantidade');return}
it.c=$('#cod').value.trim();{const id=Date.now()+Math.random();S.entries[k].push({id,item:it.n,qty:q,thumb:photo?photo.thumb:null,ph:photo?1:0});if(photo)phPut(id,photo.full)}save();if(a==='more'){const i=sheet.i;render();regSheet(i);toast('Pesagem salva. Registre a próxima.')}else{closeSheet();render();toast('Registro adicionado')}}
else if(a==='sn'){const n=$('#nn').value.trim();if(!n){toast('Informe o nome');return}
if(S.items[k].some(x=>x.n.toLowerCase()===n.toLowerCase())){toast('Já existe um item com esse nome');return}
S.items[k].push(k==='pele'?{n,u:'kg',c:$('#cod').value.trim(),g:$('#ng').dataset.v,cs:!!$('#ncs')&&$('#ncs').dataset.v==='1'}:{n,u:$('#nu').dataset.v,c:$('#cod').value.trim()});save();closeSheet();render()}
else if(a==='del'){const en=S.entries[k].find(e=>String(e.id)===b.dataset.id);if(en)phDel(en.id);S.entries[k]=S.entries[k].filter(e=>String(e.id)!==b.dataset.id);save();render()}
else if(a==='clr'){if(!armed){armed=true;render();setTimeout(()=>{armed=false;if(view===k)render()},4000)}else{S.entries[k].forEach(e=>phDel(e.id));S.entries[k]=[];(S.nw[k]||[]).forEach(e=>phDel(e.id));S.nw[k]=[];armed=false;save();render()}}
else if(a==='pdf')await makePdf(k);
else if(a==='inst'&&dip){dip.prompt();dip=null;render()}
else if(a==='menu'){view='menu';mgr=false;armed=false;render();scrollTo(0,0)}
else if(a==='gomenu'){view=b.dataset.k==='prod'?'prod':b.dataset.k==='uc'?'uc':'home';if(b.dataset.k==='uc')usub='home';mgr=false;armed=false;render();scrollTo(0,0)}
else if(a==='rd'){const ar=(sheet&&sheet.t!=null)?rsel:ntr,d=b.dataset.d;if(d==='all'){const full=ar.length===7;ar.length=0;if(!full)ORD.forEach(x=>ar.push(x))}else{const n=+d,i=ar.indexOf(n);if(i>-1)ar.splice(i,1);else ar.push(n)}b.closest('.chips').outerHTML=chipsHtml(ar)}
else if(a==='psub'){psub=b.dataset.s;render()}
else if(a==='pn'){prodPhotoA();$('#pf').click()}
else if(a==='pskip')prodSheet(null,ppre)
else if(a==='dot'){const w=b.closest('.dots');w.dataset.v=b.dataset.v;w.querySelectorAll('.dot').forEach(x=>x.classList.toggle('on',x===b));if(w.id==='pu'&&sheet&&sheet.pp!==undefined){sheet.u=b.dataset.v;pRefresh()}if(w.id==='ucs'){const o=$('#ucso');if(o){o.style.display=b.dataset.v==='__outro'?'':'none';if(b.dataset.v==='__outro')o.focus()}}}
else if(a==='pwadd')addW();
else if(a==='pwdel'){if(sheet&&sheet.ws){sheet.ws.splice(+b.dataset.i,1);pRefresh()}}
else if(a==='pwu'){S.pwu=b.dataset.v;save();pRefresh()}
else if(a==='pe')prodSheet(b.dataset.id);
else if(a==='pph')await viewProd(b.dataset.id);
else if(a==='pch'){const i=$('#pnm');if(i){i.value=b.dataset.v;autoCode(i.value);i.focus()}}
else if(a==='psv'){if(saveProd()){closeSheet();render();toast('Produção salva')}}
else if(a==='psm'){if(saveProd()){render();prodPhotoA();$('#pf').click();toast('Item salvo. Tire a foto do próximo.')}}
else if(a==='pdel'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Toque de novo para excluir';return}const r=S.prod.find(x=>String(x.id)===String(sheet.pp));if(r)phDelP(r.id);S.prod=S.prod.filter(x=>String(x.id)!==String(sheet.pp));save();closeSheet();render();toast('Registro excluído')}
else if(a==='pd'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Excluir?';b.style.fontSize='13px';return}const r=S.prod.find(x=>String(x.id)===b.dataset.id);if(r)phDelP(r.id);S.prod=S.prod.filter(x=>String(x.id)!==b.dataset.id);save();render()}
else if(a==='pclr'){if(!armed){armed=true;render();setTimeout(()=>{armed=false;if(view==='prod')render()},4000)}else{archiveCur();S.prod=[];S.pbid=null;armed=false;save();render();toast('Produção salva no histórico')}}
else if(a==='pdf2')pdfSheetP();
else if(a==='ptc'){const i=$('#ptt');if(i){i.value=b.dataset.v;i.focus()}}
else if(a==='ppdf'){const t=$('#ptt').value.trim();if(!t){toast('Informe o título');return}S.ptl=[t,...(S.ptl||[]).filter(x=>x!==t)].slice(0,5);const hid=sheet&&sheet.h;closeSheet();if(hid){const hb=S.phist.find(x=>String(x.id)===String(hid));if(hb){hb.title=t;save();await makeProdPdf(t,hb.recs)}}else{archiveCur(t);save();await makeProdPdf(t)}}
else if(a==='hsub'){hsub=b.dataset.s;render()}
else if(a==='hopen')histSheet(b.dataset.id);
else if(a==='hph')await viewProd(b.dataset.id,sheet&&sheet.hb);
else if(a==='hitem'){const o=catItems()[+b.dataset.i];if(o){psub='prod';render();prodPhotoA({n:o.n,c:o.c,u:o.u});$('#pf').click()}}
else if(a==='hpdf'){const h=sheet&&sheet.hb;closeSheet();pdfSheetP(h)}
else if(a==='hre'){const bt=S.phist.find(x=>String(x.id)===String(sheet.hb));if(!bt)return;if(String(S.pbid)===String(bt.id)){closeSheet();psub='prod';render();toast('Essa produção já está aberta');return}archiveCur();S.prod=bt.recs.map(r=>({...r}));S.pbid=bt.id;save();closeSheet();psub='prod';render();toast('Produção reaberta para edição')}
else if(a==='hdel'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Toque de novo';return}const bt=S.phist.find(x=>String(x.id)===String(sheet.hb));if(bt){S.phist=S.phist.filter(x=>x!==bt);if(String(S.pbid)===String(bt.id))S.pbid=null;bt.recs.forEach(r=>{if(!S.prod.some(x=>String(x.id)===String(r.id))&&!inHist(r.id))phDel(r.id)})}save();closeSheet();render();toast('Produção excluída do histórico')}
else if(a==='nwn'){nwSheet();$('#pf').click()}
else if(a==='nwe')nwSheet(b.dataset.id);
else if(a==='nwph')await viewNw(b.dataset.id);
else if(a==='nwsv'){if(saveNw()){closeSheet();render();toast('Descarte avulso salvo')}}
else if(a==='nwd'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Excluir?';b.style.fontSize='13px';return}const r=S.nw[k].find(x=>String(x.id)===b.dataset.id);if(r)phDel(r.id);S.nw[k]=S.nw[k].filter(x=>String(x.id)!==b.dataset.id);save();render()}
else if(a==='nwde'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Toque de novo para excluir';return}const r=S.nw[k].find(x=>String(x.id)===String(sheet.nw));if(r)phDel(r.id);S.nw[k]=S.nw[k].filter(x=>String(x.id)!==String(sheet.nw));save();closeSheet();render();toast('Descarte excluído')}
else if(a==='swp')swapSheet(b.dataset.id);
else if(a==='swpick'){const en=S.entries[k].find(x=>String(x.id)===String(sheet&&sheet.sw)),it=S.items[k][+b.dataset.i];if(!en||!it){closeSheet();return}const old=en.item,ou=uOf(k,old);en.item=it.n;save();closeSheet();render();toast(ou!==it.u?'Trocado para '+it.n+'. Confira o valor: era em '+ou+', agora é '+it.u+'.':'Trocado de '+old+' para '+it.n)}
else if(a==='usub'){usub=b.dataset.s;render();scrollTo(0,0)}
else if(a==='unew')rBuild(b.dataset.k)
else if(a==='ufab')ufabSheet()
else if(a==='ufa')ufaDo(b.dataset.w);
else if(a==='pdfsh')pdfShare();
else if(a==='pdfdl'){if(PDFR){dl(PDFR.name,PDFR.blob);toast('Veja na pasta Downloads')}}
else if(a==='updf')reqPdf(b.dataset.k,b.dataset.id);
else if(a==='uopen')uOpen(b.dataset.k,b.dataset.id);
else if(a==='utog'){const r=S.uc[sheet.ro].find(x=>String(x.id)===String(sheet.rid)),i=r&&r.items.find(x=>String(x.id)===b.dataset.iid);if(i){i.ok=!i.ok;b.classList.toggle('on',i.ok);rProg(r);save();render()}}
else if(a==='uall'){const r=S.uc[sheet.ro].find(x=>String(x.id)===String(sheet.rid));if(r){const all=r.items.every(i=>i.ok);r.items.forEach(i=>{i.ok=!all});$('#rcl').innerHTML=sortN(r.items).map(ckRow).join('');rProg(r);save();render()}}
else if(a==='uadd'){const kk=sheet.ro,id=sheet.rid;closeSheet();rBuild(kk,id)}
else if(a==='udel'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Toque de novo';return}S.uc[sheet.ro]=S.uc[sheet.ro].filter(x=>String(x.id)!==String(sheet.rid));save();closeSheet();render();toast('Solicitação excluída')}
else if(a==='ubadd')ubAdd();
else if(a==='ubdel'){if(sheet&&sheet.items){sheet.items.splice(+b.dataset.i,1);rbRefresh()}}
else if(a==='usug'){const o=gCat()[+b.dataset.i];if(o){$('#rin').value=o.n;$('#ric').value=o.c||'';if(o.u&&$('#riu'))$('#riu').value=o.u;if(o.q&&!$('#riq').value)$('#riq').value=fmt(o.q);rbSug('');$('#riq').focus()}}
else if(a==='ubsv'){const kk=sheet.rb,r=ubSave();if(r){closeSheet();render();toast(sheet===null?'Solicitação salva':'Solicitação salva')}}
else if(a==='upn'){pendSheet()}
else if(a==='upe')pendSheet(b.dataset.id);
else if(a==='uph')await viewUp(b.dataset.id);
else if(a==='upsv'){if(savePend()){closeSheet();render();toast('Pendência salva')}}
else if(a==='upx'){const r=S.uc.pend.find(x=>String(x.id)===b.dataset.id);if(r){r.done=!r.done;save();render()}}
else if(a==='upd'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Excluir?';b.style.fontSize='13px';return}const r=S.uc.pend.find(x=>String(x.id)===b.dataset.id);if(r)phDel(r.id);S.uc.pend=S.uc.pend.filter(x=>String(x.id)!==b.dataset.id);save();render()}
else if(a==='upde'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Toque de novo para excluir';return}const r=S.uc.pend.find(x=>String(x.id)===String(sheet.up));if(r)phDel(r.id);S.uc.pend=S.uc.pend.filter(x=>String(x.id)!==String(sheet.up));save();closeSheet();render();toast('Pendência excluída')}
else if(a==='uclr'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Toque de novo para limpar';return}S.uc.pend.filter(x=>x.done).forEach(x=>phDel(x.id));S.uc.pend=S.uc.pend.filter(x=>!x.done);save();render()}
else if(a==='syncopen')syncSheet();
else if(a==='sysave')await sySave();
else if(a==='synow')await ghSync();
else if(a==='syoff'){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Toque de novo para desconectar';return}syncSet(null);closeSheet();render();toast('Desconectado. O token foi apagado deste aparelho.')}
else if(a==='kbtog'){kbSetOn(S.kb===false);render()}
else if(a==='bk'){await backup();closeSheet()}
else if(a==='rs'){closeSheet();$('#rf').click()}
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.a==='q'){const en=S.entries[view].find(x=>String(x.id)===t.dataset.id);const q=num(t.value);if(en&&q>0){en.qty=q;save()}else toast('Informe um valor maior que zero');render()}});
document.addEventListener('input',e=>{const t=e.target;if(t.classList&&t.classList.contains('nin')){let v=t.value.replace(/[^\d.,]/g,'').replace(/\./g,',');const i=v.indexOf(',');if(i>-1)v=v.slice(0,i+1)+v.slice(i+1).replace(/,/g,'');if(v!==t.value)t.value=v}});
document.addEventListener('focusin',e=>{const t=e.target;if(t.classList&&t.classList.contains('nin'))setTimeout(()=>{try{if(document.activeElement===t)t.select()}catch(x){}},30)});
