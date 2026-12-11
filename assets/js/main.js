(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var A=1,T=0;var ST=[['Warm up','#F2C230',['Recall quiz on last lesson','Odd one out puzzle','Quick fire questions']],['Explain','#E6A93A',['Short explanation with a visual','Story or real example','Key words with pictures']],['Model','#D06E36',['Worked example, thinking aloud','Teacher demo','Example and non example']],['Guided practice','#9CC5A1',['Solve together on mini whiteboards','Pairs practise with prompts','Partner problems']],['Independent','#7FB3D5',['Individual task with extension','Quiet practice set','Apply it to a new case']],['Check and close','#F3F1E7',['Exit ticket question','Three things learned','Hinge question']]];
var W=[[.12,.22,.14,.22,.18,.12],[.08,.12,.12,.25,.33,.10],[.25,.08,.07,.20,.28,.12]];
function lp(){var m=+$('lp-m').value;$('lp-mv').textContent=m+' min';var w=W[T].slice();if(A===0){w[0]+=.03;w[4]-=.05;w[3]+=.02;}if(A===2){w[1]+=.03;w[4]+=.03;w[0]-=.04;w[3]-=.02;}var mins=w.map(function(x){return Math.max(2,Math.round(x*m));});var diff=m-mins.reduce(function(a,b){return a+b;},0);mins[4]+=diff;
 $('lp-bar').innerHTML=ST.map(function(s,i){return '<i style="flex:'+mins[i]+';background:'+s[1]+'">'+mins[i]+'′</i>';}).join('');var t=0;
 $('lp-l').innerHTML=ST.map(function(s,i){var st=t;t+=mins[i];return '<li style="animation-delay:'+(i*60)+'ms"><b>'+st+'–'+t+'</b><div><strong>'+s[0]+'</strong><span>'+s[2][A]+(i===5?' · check every learner':'')+'</span></div></li>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('lp-m')){$('lp-m').addEventListener('input',lp);grp('lp-a',function(v){A=+v;},lp);grp('lp-t',function(v){T=+v;},lp);lp();}
var B=1,RD=1;var WPP=[60,280,400],WPM=[90,220,350];
function hm(x){var h=Math.floor(x/60),m=Math.round(x%60);return (h?h+' h ':'')+m+' min';}
function rt(){var p=+$('rt-p').value,d=+$('rt-d').value;$('rt-pv').textContent=p;$('rt-dv').textContent=d;var wpm=WPM[RD]*(B===2?.65:1),tot=p*WPP[B]/wpm,per=tot/d,pp=Math.ceil(p/d);
 $('rt-h').textContent=hm(tot);$('rt-f').style.height=Math.min(100,per/60*100)+'%';
 var sess=per>45?Math.ceil(per/30):1;$('rt-l').innerHTML='<li><b>'+hm(per)+'</b>per day</li><li><b>'+pp+' pages</b>per day</li><li><b>'+sess+' session'+(sess>1?'s':'')+'</b>a day</li><li><b>'+Math.round(wpm)+' words</b>per minute</li>';
 $('rt-x').textContent=per>90?'That is a heavy daily load. Add more days if you can, or split it into short sessions.':per<10?'Very comfortable. A few pages at bedtime will get you there.':(B===2?'Textbooks need slower, active reading: pause to summarise each section.':'A steady daily habit. Same time each day makes it stick.');}
if($('rt-p')){['rt-p','rt-d'].forEach(function(i){$(i).addEventListener('input',rt);});grp('rt-b',function(v){B=+v;},rt);grp('rt-r',function(v){RD=+v;},rt);rt();}
})();
