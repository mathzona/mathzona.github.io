/* Общо поведение на уроците (Мат Зона). Включва се с
     <script src="../urok.js?v=20261209b" defer></script>
   1) Плаващи формули във фона: в <div class="bg" id="bg" data-sym='[…]'> се дава
      JSON списък с формули според темата на урока.
   2) Записва височината на лентата с точките (.tnav) в --navh, за да могат
      заглавията и други залепващи елементи (напр. .bar) да застават под нея.
   3) Бутон „Към края“ – кръгла стрелка надолу точно над бутона „нагоре“ (totop.js).
      Скрива се, когато страницата е превъртяна почти до края. */
(function(){
  var bg=document.getElementById('bg');
  if(bg){
    var sy=[];
    try{sy=JSON.parse(bg.getAttribute('data-sym')||'[]')}catch(e){}
    if(!sy.length)sy=['x²','√x','π','∑','f(x)','∞','Δ','a/b','xⁿ','±','θ','y = kx + b'];
    var n=+bg.getAttribute('data-n')||22;
    for(var i=0;i<n;i++){
      var e=document.createElement('span');
      e.textContent=sy[i%sy.length];
      e.style.left=(Math.random()*90)+'%';
      e.style.fontSize=(20+Math.random()*34)+'px';
      e.style.animationDuration=(40+Math.random()*50)+'s';
      e.style.animationDelay=(-Math.random()*80)+'s';
      e.style.setProperty('--r0',(Math.random()*40-20)+'deg');
      e.style.setProperty('--r1',(Math.random()*80-40)+'deg');
      e.style.bottom=(i%2?'-80px':(Math.random()*90)+'%');
      bg.appendChild(e);
    }
  }
  var nav=document.querySelector('.tnav');
  if(nav){
    var f=function(){document.documentElement.style.setProperty('--navh',nav.offsetHeight+'px')};
    f();addEventListener('resize',f);
  }
  if(!document.getElementById('toBottom')){
    var d=document.createElement('button');d.id='toBottom';d.type='button';d.title='Към края';
    d.setAttribute('aria-label','Към края на страницата');
    d.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12l7 7 7-7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    d.onclick=function(){var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({top:document.documentElement.scrollHeight,behavior:rm?'auto':'smooth'})};
    document.body.appendChild(d);
    var u=function(){var de=document.documentElement;
      d.classList.toggle('show',de.scrollHeight-(window.scrollY+window.innerHeight)>400)};
    addEventListener('scroll',u,{passive:true});addEventListener('resize',u);addEventListener('load',u);u();
  }
})();
