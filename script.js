
document.addEventListener('DOMContentLoaded',()=>{
  const year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();
  const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav-links');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});}
  const current=(location.pathname.split('/').pop()||'index.html').replace('.html','');
  document.querySelectorAll('.nav-links a[data-page]').forEach(a=>{if(a.dataset.page===current)a.classList.add('active');});
  document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
    const filter=btn.dataset.filter;let shown=0;
    document.querySelectorAll('.project-card').forEach(card=>{
      const match=filter==='all'||(filter==='completed'&&card.dataset.status==='completed')||(filter==='ongoing'&&card.dataset.status==='ongoing')||(filter==='power'&&card.dataset.category==='power');
      card.style.display=match?'':'none';if(match)shown++;
    });
    const empty=document.getElementById('emptyState');if(empty)empty.style.display=shown?'none':'block';
  }));
  const form=document.getElementById('quoteForm');
  if(form){
    const service=new URLSearchParams(location.search).get('service');if(service){const select=form.querySelector('[name=service]');if(select){[...select.options].forEach(o=>{if(o.text.toLowerCase().includes(service.toLowerCase()))select.value=o.value;});}}
    form.addEventListener('submit',e=>{
      e.preventDefault();if(!form.reportValidity())return;
      const d=new FormData(form);
      const message=`K-CODE INVESTMENTS LIMITED - PROJECT ENQUIRY%0A%0AName: ${encodeURIComponent(d.get('name'))}%0AOrganisation: ${encodeURIComponent(d.get('company')||'Not provided')}%0AEmail: ${encodeURIComponent(d.get('email'))}%0APhone: ${encodeURIComponent(d.get('phone'))}%0AService: ${encodeURIComponent(d.get('service'))}%0AProject details: ${encodeURIComponent(d.get('message'))}`;
      window.open(`https://wa.me/256757130001?text=${message}`,'_blank','noopener');
      const status=document.getElementById('formStatus');if(status)status.textContent='WhatsApp has opened with your enquiry. Review the message and press Send.';
    });
  }
});
