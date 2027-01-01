const title=document.getElementById('pageTitle');const crumb=document.getElementById('crumbTitle');const toast=document.getElementById('toast');
function notify(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)}
function selectPage(name){crumb.textContent=name;title.innerHTML=name==='Dashboard'?'Good evening, Creator <span>✦</span>':name+' <span>✦</span>';document.querySelectorAll('.nav-item').forEach(a=>a.classList.toggle('active',a.dataset.page===name));document.getElementById('sidebar').classList.remove('open');if(name!=='Dashboard')notify(name+' — giao diện mẫu đang sẵn sàng để phát triển.')}
document.querySelectorAll('[data-page]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();selectPage(a.dataset.page)}));
document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>selectPage(b.dataset.tool)));
document.getElementById('exploreBtn').addEventListener('click',()=>{document.querySelector('.section-heading').scrollIntoView({behavior:'smooth'});notify('Chọn một công cụ để khám phá!')});
document.getElementById('themeBtn').addEventListener('click',()=>{document.body.classList.toggle('dark');const dark=document.body.classList.contains('dark');document.getElementById('themeBtn').innerHTML=(dark?'☾':'☼')+' <span>'+(dark?'Dark mode':'Light mode')+'</span>';localStorage.setItem('vision-theme',dark?'dark':'light')});
if(localStorage.getItem('vision-theme')==='dark'){document.body.classList.add('dark');document.getElementById('themeBtn').innerHTML='☾ <span>Dark mode</span>'}
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
