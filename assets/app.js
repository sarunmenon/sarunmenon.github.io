(function(){
  var head=document.querySelector('.site-head');
  var onScroll=function(){ if(head) head.classList.toggle('scrolled', window.scrollY>8); };
  onScroll(); window.addEventListener('scroll',onScroll,{passive:true});

  var root=document.documentElement;
  try{
    var saved=localStorage.getItem('theme');
    if(saved==='light'||saved==='dark') root.setAttribute('data-theme',saved);
  }catch(e){}
  var btn=document.querySelector('.theme');
  if(btn){
    var sync=function(){ btn.textContent = root.getAttribute('data-theme')==='light' ? '\u25D1' : '\u25D0'; };
    sync();
    btn.addEventListener('click',function(){
      var next = root.getAttribute('data-theme')==='light' ? 'dark' : 'light';
      root.setAttribute('data-theme',next);
      try{ localStorage.setItem('theme',next); }catch(e){}
      sync();
    });
  }
})();
