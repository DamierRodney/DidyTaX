// main.js — carousel, schedule form (mailto), chatbot, helpers
// Exposed functions: handleSchedule, toggleChat, handleChat

document.addEventListener('DOMContentLoaded', () => {
  // Year
  const yearEl = document.getElementById('year'); if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Carousel: supports unlimited .slide elements inside .carousel-track
  document.querySelectorAll('.carousel').forEach(car => {
    const track = car.querySelector('.carousel-track');
    const slides = () => track.querySelectorAll('.slide');
    let idx = 0;
    function show(i){
      const count = slides().length; if(count === 0) return;
      idx = (i + count) % count;
      track.style.transform = `translateX(${-idx * 100}%)`;
    }
    car.querySelector('.carousel-btn.next')?.addEventListener('click', ()=> show(idx + 1));
    car.querySelector('.carousel-btn.prev')?.addEventListener('click', ()=> show(idx - 1));
    // autoplay gentle
    setInterval(()=> show(idx + 1), 6000);
    // initial
    show(0);
  });

  // Buttons
  document.querySelectorAll('[href^="https://wa.me/"]')?.forEach(a => a.setAttribute('target','_blank'));
  document.querySelectorAll('.btn-outline, .btn-ghost').forEach(b=> b.addEventListener('click', e=>{ /* anchor handles */ }));

  // Chatbot button
  const chatBtn = document.getElementById('chatbot-btn');
  if(chatBtn) chatBtn.addEventListener('click', toggleChat);

  // Schedule modal handlers
  const openModalBtn = document.getElementById('open-schedule-modal');
  const modal = document.getElementById('schedule-modal');
  const modalClose = document.getElementById('modal-close');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalWhatsapp = document.getElementById('modal-whatsapp');
  if(openModalBtn && modal){
    openModalBtn.addEventListener('click', ()=> openModal(modal));
  }
  // also attach modal openers for any element with .open-schedule
  document.querySelectorAll('.open-schedule').forEach(el=> el.addEventListener('click', (e)=>{ e.preventDefault(); if(modal) openModal(modal); }));
  if(modalClose) modalClose.addEventListener('click', ()=> closeModal(modal));
  if(modalOverlay) modalOverlay.addEventListener('click', ()=> closeModal(modal));
  if(modalWhatsapp) modalWhatsapp.addEventListener('click', ()=> window.open('https://wa.me/15615524936','_blank'));

  // Hide modal WhatsApp button until required fields are filled
  if(modalWhatsapp){
    modalWhatsapp.style.display = 'none';
    // form inputs inside modal
    const modalForm = document.getElementById('modal-schedule-form');
    if(modalForm){
      const inpName = modalForm.querySelector('[name="name"]');
      const inpPhone = modalForm.querySelector('[name="phone"]');
      const inpEmail = modalForm.querySelector('[name="email"]');
      function checkModalFields(){
        const has = (v)=> v && v.value && v.value.trim().length>0;
        if(has(inpName) && has(inpPhone) && has(inpEmail)){
          modalWhatsapp.style.display = '';
        } else {
          modalWhatsapp.style.display = 'none';
        }
      }
      [inpName, inpPhone, inpEmail].forEach(i=> i && i.addEventListener('input', checkModalFields));
      // run once in case values exist
      checkModalFields();
    }
  }

  // Reveal on scroll (subtle entrance animations)
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) { e.target.classList.add('reveal'); observer.unobserve(e.target); }
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.service, .card, .testimonial, .video-item').forEach(el=> observer.observe(el));

  // Photo controls (object-position and mask)
  const photo = document.querySelector('.profile-photo');
  if(photo){
    // default center
    photo.classList.add('center');
    document.querySelectorAll('.photo-controls .ctrl-btn').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        const pos = btn.getAttribute('data-pos');
        if(pos){ photo.classList.remove('top','center','bottom'); photo.classList.add(pos); }
      });
    });
    const maskToggle = document.getElementById('toggle-mask');
    if(maskToggle){ maskToggle.addEventListener('click', ()=>{ photo.classList.toggle('masked'); maskToggle.classList.toggle('active'); }); }
  }
});

// Schedule form: use POST to FormSubmit.co (handled by the form action). Provide graceful fallback to mailto if JS interception needed.
function handleSchedule(e){
  // leave default submission to FormSubmit (action in HTML). This handler exists if you want to intercept.
  return true;
}

// modal helpers
function openModal(modal){ if(!modal) return; modal.classList.remove('hidden'); document.body.style.overflow = 'hidden'; const first = modal.querySelector('input,button,textarea'); first?.focus(); }
function closeModal(modal){ if(!modal) return; modal.classList.add('hidden'); document.body.style.overflow = ''; }

// Chatbot (simple rule-based answers for registered services)
const CHAT_KB = [
  {k:['deduction','deductions','deduccion','deducciones'], a:'We provide deduction planning to maximize credits and deductions. We review business expenses, mileage, home office and dependents.'},
  {k:['schedule c','schedulec','1099','1099s','contractor'], a:'We are experts in Schedule C and 1099 filings — optimized for contractors and small businesses. We ensure proper expense categorization and tax saving opportunities.'},
  {k:['prior','amend','amendment','prior year','late','late return'], a:'We can file prior-year returns and amendments to recover missed refunds and resolve past issues.'},
  {k:['llc','sole','sole proprietor','company','empresa','entity'], a:'We advise on LLC formation, tax elections, and sole proprietor best practices for tax optimization.'},
  {k:['refund','refunds','reembolso','big refund'], a:'We work to maximize your refund; many clients receive significant returns after our review.'},
  {k:['price','cost','fee','pricing'], a:'Pricing varies by complexity. Contact us on WhatsApp at (561) 552-4936 for a quick quote.'},
  {k:['appointment','schedule','book'], a:'Use the Schedule form on the site or message us on WhatsApp to set up a consultation.'}
];

function toggleChat(){
  const box = document.getElementById('chatbot'); if(!box) return;
  box.classList.toggle('hidden');
  const input = document.getElementById('chatbot-input'); if(!box.classList.contains('hidden')) input?.focus();
}

function handleChat(evt){
  if(evt) evt.preventDefault();
  const input = document.getElementById('chatbot-input');
  const out = document.getElementById('chatbot-body');
  if(!input || !out) return false;
  const text = input.value.trim(); if(!text) return false;
  appendChat('user', text);
  input.value = '';
  const t = text.toLowerCase();
  for(const row of CHAT_KB){
    for(const kw of row.k){ if(t.includes(kw)){ appendChat('bot', row.a); return false; } }
  }
  appendChat('bot', 'Thanks for your question. For detailed assistance please contact us via WhatsApp at (561) 552-4936 or send an email.');
  return false;
}

function appendChat(who, txt){
  const out = document.getElementById('chatbot-body'); if(!out) return;
  const d = document.createElement('div'); d.className = 'msg '+(who==='bot'?'bot':'user'); d.textContent = txt; out.appendChild(d); out.scrollTop = out.scrollHeight;
}

// Expose functions for inline handlers
window.handleSchedule = handleSchedule;
window.toggleChat = toggleChat;
window.handleChat = handleChat;
