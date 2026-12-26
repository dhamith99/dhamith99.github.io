'use strict';
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = one('#menu');
const navigation = one('nav');
menu.hidden = false;
one('.bar').classList.add('ready');
function toggleMenu(open){
  navigation.classList.toggle('expanded',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.addEventListener('click',()=>{
  const open=!navigation.classList.contains('expanded');
  toggleMenu(open);
  if(open) navigation.querySelector('a').focus();
});
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && navigation.classList.contains('expanded')){
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin',e=>{if(!navigation.contains(e.target) && !menu.contains(e.target))toggleMenu(false)});
const navLinks=all('nav a');
const sections=navLinks.map(a=>one(a.hash));
function updateNav(){
  const index=sections.findLastIndex(section=>section.getBoundingClientRect().top<=126);
  navLinks.forEach((a,i)=>{
    if(index===i && one('#contact').getBoundingClientRect().top>126) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
if(Array.prototype.findLastIndex){
  window.addEventListener('scroll',updateNav,{passive:true});
  updateNav();
}
const cards=all('article');
const filters=all('[data-filter]');
one('.filters').hidden=false;
filters.forEach(button=>button.onclick=()=>{
  const category=button.dataset.filter;
  filters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  cards.forEach(card=>card.hidden=category!=='all' && card.dataset.type!==category);
  const count=cards.filter(card=>!card.hidden).length;
  one('#results').textContent=count + (count===1?' project shown':' projects shown');
});

// Without native dialog support, each case study stays expanded in the page.
const dialog=one('dialog');
const detail=one('.detail');
if(typeof dialog.showModal==='function'){
  cards.forEach(card=>{
    const story=card.querySelector('.story');
    const button=card.querySelector('.open');
    story.hidden=true;
    button.hidden=false;
    button.onclick=()=>{
      const copies=['.category','h3','p','ul','.story'].map(selector=>card.querySelector(selector).cloneNode(true));
      detail.replaceChildren(...copies);
      detail.querySelector('.story').hidden=false;
      detail.querySelector('h3').id='detail-title';
      dialog.setAttribute('aria-labelledby','detail-title');
      detail.querySelector('.category').append(' · '+card.querySelector('small').textContent);
      dialog.showModal();
      dialog.scrollTop=0;
    };
  });
  one('.close').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
}
const records=[
  '7 trips · $130.00 in fares. Three months loaded.',
  '7 trips · $130.00 in fares. Rollback preserved the original January records.',
  '6 trips · $103.00 in fares. The corrected file replaced January.',
  '6 trips · $103.00 in fares. All three files were unchanged, so the loader skipped them.'
];
document.addEventListener('click',event=>{
  const selected=event.target.closest('.steps button');
  if(!selected) return;
  const panel=selected.closest('.replay');
  const steps=[...panel.querySelectorAll('button')];
  steps.forEach(step=>step.setAttribute('aria-pressed',String(step===selected)));
  panel.querySelector('output').textContent=records[steps.indexOf(selected)];
});
