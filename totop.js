/* Бутони „Към началото“ и „Към края“ – малки полупрозрачни кръгли стрелки в долния десен ъгъл
   (стрелката надолу е над стрелката нагоре). Добавят се във всяка страница с
   <script src="…/totop.js" defer></script>. Цветът се задава с --totop (по подразбиране лилав).
   „Нагоре“ се появява, след като страницата е превъртяна надолу; „Към края“ се скрива близо до края. */
(function(){
  if(document.getElementById("toTop"))return;
  const st=document.createElement("style");
  st.textContent=`#toTop,#toBottom{position:fixed;right:max(16px,env(safe-area-inset-right));z-index:60;width:38px;height:38px;border-radius:50%;border:0;padding:0;background:var(--totop,#6366f1);color:#fff;cursor:pointer;box-shadow:0 6px 16px -8px rgba(0,0,0,.45);display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
#toTop{bottom:max(18px,env(safe-area-inset-bottom));transform:translateY(12px)}
#toBottom{bottom:calc(max(18px,env(safe-area-inset-bottom)) + 46px);transform:translateY(-12px)}
#toTop.show,#toBottom.show{opacity:.4;transform:none;pointer-events:auto}
#toTop.show:hover,#toBottom.show:hover,#toTop.show:focus-visible,#toBottom.show:focus-visible{opacity:1}
@media(hover:none){#toTop.show:active,#toBottom.show:active{opacity:.9}}
#toTop:focus-visible,#toBottom:focus-visible{outline:3px solid #9db3d3;outline-offset:3px}
#toTop svg,#toBottom svg{width:18px;height:18px;max-width:none;margin:0;background:none;border:0;border-radius:0}
@media print{#toTop,#toBottom{display:none}}@media(prefers-reduced-motion:reduce){#toTop,#toBottom{transition:none}}`;
  document.head.appendChild(st);
  const rm=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mk=(id,title,label,path)=>{const b=document.createElement("button");b.id=id;b.type="button";b.title=title;b.setAttribute("aria-label",label);
    b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    document.body.appendChild(b);return b};
  const up=mk("toTop","Към началото","Към началото на страницата","M12 19V5M5 12l7-7 7 7");
  const down=mk("toBottom","Към края","Към края на страницата","M12 5v14M5 12l7 7 7-7");
  up.onclick=()=>{window.scrollTo({top:0,behavior:rm()?"auto":"smooth"});const h=document.querySelector("h1");if(h){if(!h.hasAttribute("tabindex"))h.setAttribute("tabindex","-1");h.focus({preventScroll:true})}};
  down.onclick=()=>{window.scrollTo({top:document.documentElement.scrollHeight,behavior:rm()?"auto":"smooth"})};
  const upd=()=>{const de=document.documentElement;up.classList.toggle("show",window.scrollY>600);
    down.classList.toggle("show",de.scrollHeight-(window.scrollY+window.innerHeight)>400)};
  addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);addEventListener("load",upd);upd();
})();
