
(function(){
 var b=document.getElementById('burger'),d=document.getElementById('drawer'),x=document.getElementById('drawerX');
 function lock(v){document.body.style.overflow=v?'hidden':''}
 function open(){if(!d)return;d.dataset.open='1';lock(1);x&&x.focus()}
 function close(){if(!d)return;d.dataset.open='0';lock(0);b&&b.focus()}
 b&&b.addEventListener('click',open);x&&x.addEventListener('click',close);
 d&&d.addEventListener('click',function(e){if(e.target===d)close()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d&&d.dataset.open==='1')close()});
 var f=document.getElementById('form');
 if(f){f.addEventListener('submit',function(e){e.preventDefault();
  var n=(document.getElementById('fName')||{}).value||'',p=(document.getElementById('fTel')||{}).value||'',
      t=(document.getElementById('fText')||{}).value||'';
  var m='Здравствуйте! Гидроманипулятор с прицепом.%0AИмя: '+encodeURIComponent(n)+
        '%0AТелефон: '+encodeURIComponent(p)+'%0AЗадача: '+encodeURIComponent(t);
  window.open('https://wa.me/375447494936?text='+m,'_blank');
  var o=document.getElementById('formMsg'); if(o)o.textContent='Открываю WhatsApp с готовым сообщением.';})}
})();
