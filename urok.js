/* Общо поведение на уроците (Мат Зона). Включва се с
     <script src="../urok.js?v=20261220" defer></script>
   1) Плаващи формули във фона: в <div class="bg" id="bg" data-sym='[…]'> се дава
      JSON списък с формули според темата на урока.
   2) Записва височината на лентата с точките (.tnav) в --navh, за да могат
      заглавията и други залепващи елементи (напр. .bar) да застават под нея.
   3) Дългите формули (.m) се разделят на части пред =, ≈, ⇔ …, за да се пренасят
      на телефон, а таблиците получават обвивка .tsc, която се плъзга настрани.
      Непреносимите (корени, системи) се смаляват, ако са по-широки от екрана.
   Бутоните „нагоре“ и „към края“ идват от totop.js. */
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
  // дълги формули: частите (.sg) не се късат, пренася се само между тях
  var REL=/[ \u00a0]+(?=[=≠≈≤≥<>⇔⇒→∈](?:[ \u00a0]|$))/, OP=/[ \u00a0]+(?=[+−±](?:[ \u00a0]|$))/;
  function split(box,re){
    var parts=[[]],k=[].slice.call(box.childNodes);
    k.forEach(function(c){
      if(c.nodeType!==3){parts[parts.length-1].push(c);return}
      c.nodeValue.split(re).forEach(function(t,i){
        if(i)parts.push([]);
        if(t)parts[parts.length-1].push(document.createTextNode(t));
      });
    });
    parts=parts.filter(function(a){return a.length});
    if(parts.length<2)return null;
    return parts.map(function(a){
      var g=document.createElement('span');g.className='sg';
      a.forEach(function(c){g.appendChild(c)});
      return g;
    });
  }
  [].forEach.call(document.querySelectorAll('.urok .m'),function(m){
    if(m.textContent.length<18||m.closest('svg')||m.parentElement.closest('.m'))return;
    var g=split(m,REL)||[m],out=[];
    // късата лява страна („D =“, „x =“) остава на един ред с продължението
    if(g.length>1&&g[0].textContent.length<4){
      g[0].appendChild(document.createTextNode('\u00a0'));
      while(g[1].firstChild)g[0].appendChild(g[1].firstChild);
      g[0].normalize();g.splice(1,1);
    }
    g.forEach(function(x){
      var h=x.textContent.length>20?split(x,OP):null;
      out=out.concat(h||(x===m?[]:[x]));
    });
    if(out.length<2&&out[0]===undefined)return;
    m.textContent='';
    out.forEach(function(x,i){if(i)m.appendChild(document.createTextNode(' '));m.appendChild(x)});
    m.classList.add('dl');
  });
  [].forEach.call(document.querySelectorAll('.urok table'),function(t){
    if(t.parentElement.closest('table,.tsc')||getComputedStyle(t).display!=='table')return; // малките таблици една до друга остават така
    var d=document.createElement('div');d.className='tsc';
    t.parentNode.insertBefore(d,t);d.appendChild(t);
  });
  // каквото не може да се пренесе (дълъг корен, система), се смалява до ширината на екрана
  var FIT='.urok .katex,.urok .sg,.urok .m:not(.dl),.urok .sys';
  function fit(){
    var all=[].slice.call(document.querySelectorAll(FIT)),W=document.documentElement.clientWidth;
    all.forEach(function(e){if(e.dataset.fit){e.style.fontSize='';delete e.dataset.fit}});
    if(W>900)return;
    all.filter(function(e){return !e.closest('.tsc,nav,svg')&&!e.querySelector('.sys')}).map(function(e){
      var b=e.parentElement;
      while(b&&/^inline/.test(getComputedStyle(b).display))b=b.parentElement;
      if(!b||!e.offsetWidth||/auto|scroll/.test(getComputedStyle(b).overflowX))return null;
      var c=getComputedStyle(b),r=b.getBoundingClientRect();
      var room=Math.min(r.right,W)-Math.max(r.left,0)-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);
      var w=e.getBoundingClientRect().width;
      return w>room+1?[e,Math.max(.6,(room-4)/w)]:null;
    }).forEach(function(x){
      if(!x)return;
      var e=x[0];
      e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*x[1]+'px';e.dataset.fit='1';
    });
  }
  var tm,later=function(){clearTimeout(tm);tm=setTimeout(fit,60)};
  fit();
  addEventListener('load',later);addEventListener('resize',later);
  document.addEventListener('toggle',later,true);document.addEventListener('click',later);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);
  var nav=document.querySelector('.tnav');
  if(nav){
    var f=function(){document.documentElement.style.setProperty('--navh',nav.offsetHeight+'px')};
    f();addEventListener('resize',f);
  }
})();
