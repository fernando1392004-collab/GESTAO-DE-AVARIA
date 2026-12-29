/* caixa de escolha própria (no lugar da padrão do Android) */
function enhanceSelects(root){(root||document).querySelectorAll('select:not([data-cs])').forEach(sel=>{sel.dataset.cs=1;const b=document.createElement('button');b.type='button';b.className='csel';b.style.cssText=sel.style.cssText;b.innerHTML='<span></span><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';const lab=()=>{const o=sel.options[sel.selectedIndex];b.firstChild.textContent=o?o.text:''};lab();sel.style.display='none';sel.after(b);b.onclick=()=>openPick(sel,lab)})}
function openPick(sel,lab){let p=$('#pick');if(!p){p=document.createElement('div');p.id='pick';p.innerHTML='<div class="pin"></div>';document.body.appendChild(p);p.addEventListener('click',e=>{if(e.target===p)p.classList.remove('on')})}
const pv=sel.previousElementSibling,ttl=pv&&pv.tagName==='LABEL'?pv.textContent:(sel.getAttribute('aria-label')||''),inn=p.firstChild;
inn.innerHTML=(ttl?'<h3>'+esc(ttl)+'</h3>':'')+[...sel.options].map((o,i)=>'<button type="button" class="po'+(i===sel.selectedIndex?' on':'')+'" data-i="'+i+'"><span>'+esc(o.text)+'</span><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></button>').join('');
inn.onclick=e=>{const b=e.target.closest('.po');if(!b)return;sel.selectedIndex=+b.dataset.i;sel.dispatchEvent(new Event('change',{bubbles:true}));lab();p.classList.remove('on')};p.classList.add('on')}
{const r0=render;render=function(){r0();enhanceSelects($('#app'))}}
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('[data-a=pwadd],[data-a=pwdel]'))e.preventDefault()});
/* teclado do app (no lugar do teclado do celular) */
const KV={a:['á','à','â','ã'],e:['é','ê'],i:['í'],o:['ó','ô','õ'],u:['ú','ü'],c:['ç']};
const KBN={pw:'Confirmar',ntk:'Adicionar',nfn:'Adicionar',ptt:'Gerar PDF'};
const KSKIP=['file','checkbox','radio','range','button','submit','hidden','color','date','time','datetime-local','month','week','image','reset','number'];
const KB={inp:null,mode:'text',dec:false,shift:0,sym:false,st:0,lp:null,pop:null,down:null,hold:null};
const kbEl=document.createElement('div');kbEl.id='kb';document.body.appendChild(kbEl);
const kbOn=()=>S.kb!==false;
function kbPrep(root){const L=[];if(root.matches&&root.matches('input,textarea'))L.push(root);if(root.querySelectorAll)root.querySelectorAll('input,textarea').forEach(x=>L.push(x));
L.forEach(i=>{if(i.dataset.kb||i.hasAttribute('data-nokb')||i.readOnly||i.disabled)return;const t=(i.type||'text').toLowerCase();if(KSKIP.includes(t))return;const im=(i.getAttribute('inputmode')||'').toLowerCase();i.dataset.im=im;const num=im==='decimal'||im==='numeric'||im==='tel'||i.classList.contains('nin');i.dataset.kb=num?'num':t==='search'?'search':'text';if(im==='decimal'||i.classList.contains('nin'))i.dataset.kbd='1';if(kbOn())i.setAttribute('inputmode','none')})}
function kbSetOn(v){S.kb=v;save();document.querySelectorAll('[data-kb]').forEach(i=>{if(v)i.setAttribute('inputmode','none');else if(i.dataset.im)i.setAttribute('inputmode',i.dataset.im);else i.removeAttribute('inputmode')});if(!v)kbHide()}
const kbB=(c,cls,lab,k)=>'<button type="button" class="k'+(cls?' '+cls:'')+'" data-k="'+(k||'char')+'"'+(c!==undefined?' data-c="'+esc(c)+'"':'')+'>'+(lab!==undefined?lab:esc(c))+'</button>';
function kbRender(){const m=KB.mode,up=KB.shift>0,i=KB.inp,ent=i&&i.tagName==='TEXTAREA'?'↵':(KBN[i&&i.id]||'OK');
let h='<div class="kt"><button type="button" data-k="close">⌄ Fechar</button><button type="button" data-k="native">Usar teclado do celular</button></div>';
if(m==='num'){const nk=n=>kbB(n,'',n);
h+='<div class="nump">'+['1','2','3'].map(nk).join('')+'<button type="button" class="k fn" data-k="bs" style="grid-column:4;grid-row:1">⌫</button>'+['4','5','6'].map(nk).join('')+'<button type="button" class="k act" data-k="enter" style="grid-column:4;grid-row:2/5">'+ent+'</button>'+['7','8','9'].map(nk).join('')+(KB.dec?nk(',')+nk('0')+nk('00'):'<button type="button" class="k" data-k="char" data-c="0" style="grid-column:span 2">0</button>'+nk('00'))+'</div>'}
else if(KB.sym){const sk=c=>kbB(c);
h+='<div class="kr">'+'1234567890'.split('').map(sk).join('')+'</div><div class="kr">'+'-/:;()$&@"'.split('').map(sk).join('')+'</div><div class="kr">'+['.',',','?','!',"'",'%','+','=','*'].map(sk).join('')+kbB(undefined,'fn w','⌫','bs')+'</div><div class="kr">'+kbB(undefined,'fn w','ABC','abc')+kbB(undefined,'sp','espaço','space')+kbB(undefined,'act w2',ent,'enter')+'</div>'}
else{const lk=c=>'<button type="button" class="k" data-k="char" data-l="1" data-c="'+c+'">'+(up?c.toUpperCase():c)+'</button>';
h+='<div class="kr">'+'qwertyuiop'.split('').map(lk).join('')+'</div><div class="kr">'+'asdfghjklç'.split('').map(lk).join('')+'</div><div class="kr">'+kbB(undefined,'fn w'+(KB.shift?' on':''),KB.shift===2?'⇪':'⇧','shift')+'zxcvbnm'.split('').map(lk).join('')+kbB(undefined,'fn w','⌫','bs')+'</div><div class="kr">'+kbB(undefined,'fn w','123','sym')+kbB(',')+kbB(undefined,'sp','espaço','space')+kbB('.')+kbB(undefined,'act w2',ent,'enter')+'</div>'}
kbEl.innerHTML=h;if(kbEl.classList.contains('on'))kbSize()}
function kbSize(){requestAnimationFrame(()=>document.body.style.setProperty('--kbh',kbEl.offsetHeight+'px'))}
const kbDec=i=>i.dataset.kbd==='1'&&!(i.id==='pw'&&sheet&&sheet.u&&sheet.u!=='kg');
function kbShow(i){KB.inp=i;KB.mode=i.dataset.kb==='num'?'num':'text';KB.dec=kbDec(i);const code=/c[oó]digo/i.test(i.placeholder||'')||/^(cod|pcd)$/.test(i.id);i.dataset.nocap=code||i.dataset.kb==='search'?'1':'';KB.sym=KB.mode==='text'&&code;KB.shift=KB.mode==='text'&&!i.dataset.nocap&&(!i.value||i.selectionStart===0)?1:0;
kbRender();kbEl.classList.add('on');document.body.classList.add('kbon');kbSize();setTimeout(()=>{try{if(KB.inp===i)i.scrollIntoView({block:'center',behavior:'smooth'})}catch(x){}},120)}
function kbHide(){KB.inp=null;clearTimeout(KB.hold);kbEl.classList.remove('on');document.body.classList.remove('kbon');document.body.style.removeProperty('--kbh')}
function kbIns(t){const i=KB.inp;if(!i||!document.contains(i)){kbHide();return}const mx=i.maxLength>0?i.maxLength:1e9,s=i.selectionStart==null?i.value.length:i.selectionStart,e=i.selectionEnd==null?s:i.selectionEnd;if(i.value.length-(e-s)+t.length>mx)return;i.setRangeText(t,s,e,'end');i.dispatchEvent(new Event('input',{bubbles:true}))}
function kbBs(){const i=KB.inp;if(!i||!document.contains(i)){kbHide();return}let s=i.selectionStart,e=i.selectionEnd;if(s==null){s=e=i.value.length}if(s===e){if(s===0)return;s--}i.setRangeText('',s,e,'start');i.dispatchEvent(new Event('input',{bubbles:true}))}
function kbAuto(){const i=KB.inp;if(!i||KB.mode!=='text'||KB.sym||KB.shift||i.dataset.nocap)return;const p=i.value.slice(0,i.selectionStart==null?i.value.length:i.selectionStart);if(!p||/[.!?]\s$/.test(p)||/\n$/.test(p)){KB.shift=1;kbRender()}}
function kbEnter(){const i=KB.inp;if(!i)return;if(i.tagName==='TEXTAREA'){kbIns('\n');return}const handled=!i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',bubbles:true,cancelable:true}));if(!handled){i.blur();kbHide()}}
function kbNative(){const i=KB.inp;kbSetOn(false);if(i){i.blur();i.focus()}toast('Teclado do celular ativado. Para voltar ao do app, use o menu inicial.')}
function kbAct(b){const k=b.dataset.k;
if(k==='char'){let c=b.dataset.c;if(b.dataset.l&&KB.shift)c=c.toUpperCase();kbIns(c);if(KB.shift===1){KB.shift=0;kbRender()}}
else if(k==='space'){kbIns(' ');kbAuto()}
else if(k==='shift'){const n=Date.now();if(KB.shift===1&&n-KB.st<350)KB.shift=2;else KB.shift=KB.shift?0:1;KB.st=n;kbRender()}
else if(k==='sym'){KB.sym=true;kbRender()}else if(k==='abc'){KB.sym=false;kbRender()}
else if(k==='enter')kbEnter();
else if(k==='close'){const i=KB.inp;kbHide();if(i)i.blur()}
else if(k==='native')kbNative()}
function kbPop(b){const v=KV[b.dataset.c];if(!v)return;const el=document.createElement('div');el.className='pop';el.innerHTML=v.map(x=>'<span data-c="'+x+'">'+(KB.shift?x.toUpperCase():x)+'</span>').join('');b.appendChild(el);KB.pop=el;const r=el.getBoundingClientRect(),W=window.innerWidth;if(r.left<4)el.style.transform='translateX(calc(-50% + '+(4-r.left)+'px))';else if(r.right>W-4)el.style.transform='translateX(calc(-50% - '+(r.right-W+4)+'px))'}
kbEl.addEventListener('mousedown',e=>e.preventDefault());
kbEl.addEventListener('focusin',()=>{if(KB.inp)KB.inp.focus({preventScroll:true})});
kbEl.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-k]');if(!b||KB.down)return;e.preventDefault();b.classList.add('p');KB.down=b;const k=b.dataset.k;
if(k==='bs'){kbBs();KB.hold=setTimeout(function rep(){kbBs();KB.hold=setTimeout(rep,55)},380);return}
if(k==='char'&&b.dataset.l&&KV[b.dataset.c])KB.lp=setTimeout(()=>{KB.lp=null;kbPop(b)},330)});
document.addEventListener('pointermove',e=>{if(!KB.pop)return;const t=document.elementFromPoint(e.clientX,e.clientY),sp=t&&t.closest&&t.closest('#kb .pop span');KB.pop.querySelectorAll('span').forEach(x=>x.classList.toggle('h',x===sp))});
const kbUp=e=>{const b=KB.down;if(!b)return;KB.down=null;clearTimeout(KB.hold);clearTimeout(KB.lp);KB.lp=null;kbEl.querySelectorAll('.p').forEach(x=>x.classList.remove('p'));if(e.type==='pointercancel'){if(KB.pop){KB.pop.remove();KB.pop=null}return}
const k=b.dataset.k;if(k==='bs')return;const t=document.elementFromPoint(e.clientX,e.clientY);
if(KB.pop){const sp=t&&t.closest&&t.closest('#kb .pop span'),c=sp?sp.dataset.c:b.dataset.c;KB.pop.remove();KB.pop=null;kbIns(KB.shift?c.toUpperCase():c);if(KB.shift===1){KB.shift=0;kbRender()}return}
if(!t||!b.contains(t))return;kbAct(b)};
document.addEventListener('pointerup',kbUp);document.addEventListener('pointercancel',kbUp);
document.addEventListener('focusin',e=>{const t=e.target;if(!kbOn()||!t||!t.dataset||!t.dataset.kb)return;if(KB.inp===t&&kbEl.classList.contains('on')){const d=kbDec(t);if(d!==KB.dec){KB.dec=d;kbRender()}return}kbShow(t)});
document.addEventListener('focusout',()=>{setTimeout(()=>{const a=document.activeElement;if(a&&(kbEl.contains(a)||(a.dataset&&a.dataset.kb&&kbOn())))return;kbHide()},120)});
new MutationObserver(m=>{m.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1&&n!==kbEl)kbPrep(n)}));if(KB.inp&&!document.contains(KB.inp))kbHide()}).observe(document.body,{childList:true,subtree:true});
kbPrep(document.body);

/* páginas completas (Uso e Consumo) com botão voltar do celular */
let PAGEMODE=false,PGH=false,PGCLOSING=false,PGPEND=false;
function openPage(h){PAGEMODE=true;openSheet(h)}
function pgHead(root){const h=root.querySelector(':scope>h1'),t=h?h.textContent:'';if(h)h.remove();const d=document.createElement('div');d.className='pgh';d.innerHTML='<button type="button" data-a="cl" aria-label="Voltar">‹</button><b></b>';d.querySelector('b').textContent=t;root.insertBefore(d,root.firstChild);root.scrollTop=0}
function pgPush(){if(PGPEND){PGPEND=false;PGH=true;return}if(!PGH){try{history.pushState({pg:1},'')}catch(e){}PGH=true}}
window.addEventListener('popstate',()=>{if(PGH){PGH=false;PGCLOSING=true;try{closeSheet()}finally{PGCLOSING=false}}});
