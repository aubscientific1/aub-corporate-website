document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks');
 if(menu&&nav) menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 const form=document.querySelector('[data-enquiry-form]');
 if(form) form.addEventListener('submit',e=>{
   e.preventDefault();
   const data=new FormData(form);
   const subject=encodeURIComponent('AUB website enquiry: '+(data.get('service')||'General enquiry'));
   const body=encodeURIComponent(
    'Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\nInstitution: '+(data.get('institution')||'Not provided')+
    '\nService: '+(data.get('service')||'Not specified')+'\n\nResearch challenge:\n'+data.get('message')
   );
   const status=document.querySelector('[data-form-status]');
   if(status) status.textContent='Your email application will open with your enquiry prepared. Please review and send it to AUB.';
   window.location.href='mailto:aubscientific@gmail.com?subject='+subject+'&body='+body;
 });
});
