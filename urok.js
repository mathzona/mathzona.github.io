/* Общо поведение на уроците (Мат Зона). Включва се с
     <script src="../urok.js?v=20261209c" defer></script>
   1) Плаващи формули във фона: в <div class="bg" id="bg" data-sym='[…]'> се дава
      JSON списък с формули според темата на урока.
   2) Записва височината на лентата с точките (.tnav) в --navh, за да могат
      заглавията и други залепващи елементи (напр. .bar) да застават под нея.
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
  var nav=document.querySelector('.tnav');
  if(nav){
    var f=function(){document.documentElement.style.setProperty('--navh',nav.offsetHeight+'px')};
    f();addEventListener('resize',f);
  }
})();
