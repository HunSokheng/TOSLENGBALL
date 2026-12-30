const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
const form = document.querySelector('.contact form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Message for Tos Leng Ball Football Club');
  const body = encodeURIComponent('Name: ' + data.get('name') + '\\nEmail: ' + data.get('email') + '\\n\\n' + data.get('message'));
  window.location.href = 'mailto:[ADD-CLUB-EMAIL]?subject=' + subject + '&body=' + body;
});
const launcher=document.querySelector('#chat-launcher'),panel=document.querySelector('#chat-panel'),input=document.querySelector('#chat-input'),messages=document.querySelector('#chat-messages'),form=document.querySelector('#chat-form'),history=[];function openChat(v){panel.hidden=!v;launcher.setAttribute('aria-expanded',String(v));if(v)input.focus()}launcher.addEventListener('click',()=>openChat(panel.hidden));document.querySelector('#chat-close').addEventListener('click',()=>openChat(false));function add(role,text){const p=document.createElement('p');p.className=role;p.textContent=text;messages.append(p);messages.scrollTop=messages.scrollHeight}form.addEventListener('submit',async e=>{e.preventDefault();const text=input.value.trim();if(!text)return;input.value='';add('user',text);history.push({role:'user',content:text});const b=form.querySelector('button');b.disabled=true;try{const r=await fetch('/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:history.slice(-10)})});const d=await r.json();if(!r.ok)throw Error();add('assistant',d.reply);history.push({role:'assistant',content:d.reply})}catch{add('assistant','The AI service is not connected yet. Please contact the club. / សេវា AI មិនទាន់ភ្ជាប់ទេ។')}finally{b.disabled=false}});