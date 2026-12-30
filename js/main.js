'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const nav=$('#nav'),menu=$('#menu');
function expand(flag){nav.classList.toggle('open',flag);menu.setAttribute('aria-expanded',String(flag))}
menu.addEventListener('click',()=>expand(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))expand(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
function switchTo(n){
 all('[data-tab]').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
 all('[data-pane]').forEach((el,i)=>el.hidden=n!==i);
}
all('[data-tab]').forEach(b=>b.addEventListener('click',()=>switchTo(Number(b.dataset.tab))));
if($('[data-pane]'))switchTo(0);


let category='';
const normalize=x=>x.toLowerCase().replace(/[\s.·_-]/g,'');
function filter(){
 let count=0;const term=normalize($('input').value);
 all('.category').forEach(group=>{
  let visible=0;
  group.querySelectorAll('[data-search]').forEach(el=>{el.hidden=Boolean(category&&group.dataset.key!==category)||!normalize(el.dataset.search).includes(term);if(!el.hidden)visible++});
  group.hidden=!visible;count+=visible;
 });
 all('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===category)));
 $('output').textContent=count+' 个品牌';$('#empty').hidden=count>0;
}
all('[data-cat]').forEach(b=>b.onclick=()=>{category=b.dataset.cat;filter()});
$('input').oninput=filter;$('#reset').onclick=()=>{category='';$('input').value='';filter()};filter();
