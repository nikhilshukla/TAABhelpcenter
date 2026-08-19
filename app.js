// ============ Shared Help Center behaviors ============

// ----- Auth state (demo toggle via localStorage-free in-memory var) -----
window.HC_STATE = window.HC_STATE || { loggedIn: true, role: 'end_user' };

function initAccountMenu(){
  const trigger = document.querySelector('[data-account-trigger]');
  const dropdown = document.querySelector('[data-account-dropdown]');
  if(!trigger || !dropdown) return;
  trigger.addEventListener('click', (e)=>{
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });
  document.addEventListener('click', ()=> dropdown.classList.remove('open'));
}

function initHeaderSearch(){
  const inputs = document.querySelectorAll('[data-hc-search]');
  inputs.forEach(input=>{
    const suggestBox = input.closest('.header-search, .hero-search-wrap')?.querySelector('[data-suggest-box]');
    input.addEventListener('input', ()=>{
      if(input.value.trim().length >= 2 && suggestBox){
        suggestBox.classList.add('open');
      } else if(suggestBox){
        suggestBox.classList.remove('open');
      }
    });
    input.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter'){
        const q = encodeURIComponent(input.value.trim());
        if(q) window.location.href = `search-results.html?q=${q}`;
      }
      if(e.key === 'Escape' && suggestBox) suggestBox.classList.remove('open');
    });
    document.addEventListener('click', (e)=>{
      if(suggestBox && !suggestBox.contains(e.target) && e.target !== input){
        suggestBox.classList.remove('open');
      }
    });
  });
}

function initCmdK(){
  const modal = document.querySelector('[data-cmdk-modal]');
  if(!modal) return;
  document.addEventListener('keydown', (e)=>{
    if((e.metaKey || e.ctrlKey) && e.key.toLowerCase()==='k'){
      e.preventDefault();
      modal.classList.add('open');
      modal.querySelector('input')?.focus();
    }
    if(e.key === 'Escape') modal.classList.remove('open');
  });
  modal.addEventListener('click',(e)=>{ if(e.target === modal) modal.classList.remove('open'); });
  modal.querySelector('[data-close]')?.addEventListener('click', ()=> modal.classList.remove('open'));
}

function initAccordions(){
  document.querySelectorAll('[data-accordion-header]').forEach(header=>{
    header.addEventListener('click', ()=>{
      const row = header.closest('.accordion-row');
      const wasOpen = row.classList.contains('open');
      // allow multiple open; comment out below to force single-open
      row.classList.toggle('open');
      header.setAttribute('aria-expanded', String(!wasOpen));
    });
  });
}

function initRoleAdjacency(){
  document.querySelectorAll('.role-adjacency-accordion .ra-header').forEach(header=>{
    header.addEventListener('click', ()=>{
      const wrap = header.closest('.role-adjacency-accordion');
      wrap.classList.toggle('open');
      header.setAttribute('aria-expanded', String(wrap.classList.contains('open')));
    });
  });
}

function initFAQ(){
  document.querySelectorAll('.faq-q').forEach(q=>{
    q.addEventListener('click', ()=>{
      q.closest('.faq-item').classList.toggle('open');
    });
  });
}

function initTabs(){
  document.querySelectorAll('[data-tabs]').forEach(tabGroup=>{
    const tabs = tabGroup.querySelectorAll('.tab-item');
    tabs.forEach(tab=>{
      tab.addEventListener('click', ()=>{
        tabs.forEach(t=>t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.tabTarget;
        document.querySelectorAll('[data-tab-panel]').forEach(p=>{
          p.style.display = p.dataset.tabPanel === target ? 'block' : 'none';
        });
      });
    });
  });
}

function initChips(){
  document.querySelectorAll('[data-chip-group]').forEach(group=>{
    const multi = group.dataset.chipGroup === 'multi';
    group.querySelectorAll('.chip').forEach(chip=>{
      if(chip.getAttribute('aria-disabled') === 'true') return;
      chip.addEventListener('click', ()=>{
        if(!multi) group.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
        chip.classList.toggle('active');
      });
    });
  });
}

function initFeedbackWidget(){
  document.querySelectorAll('[data-feedback-widget]').forEach(widget=>{
    const yes = widget.querySelector('[data-fb-yes]');
    const no = widget.querySelector('[data-fb-no]');
    const comment = widget.querySelector('.fw-comment');
    const thanks = widget.querySelector('.fw-thankyou');
    const buttonsRow = widget.querySelector('.fw-buttons');
    function select(btn, showComment){
      widget.querySelectorAll('.fw-btn').forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
      if(showComment && comment){ comment.classList.add('open'); }
      const submitBtn = widget.querySelector('[data-fb-submit]');
      if(submitBtn) submitBtn.style.display = 'inline-flex';
    }
    yes?.addEventListener('click', ()=> select(yes, false));
    no?.addEventListener('click', ()=> select(no, true));
    widget.querySelector('[data-fb-submit]')?.addEventListener('click', ()=>{
      buttonsRow.style.display='none';
      if(comment) comment.classList.remove('open');
      thanks?.classList.add('open');
    });
  });
}

function initMobileDrawer(){
  const btn = document.querySelector('[data-hamburger]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const overlay = document.querySelector('[data-drawer-overlay]');
  if(!btn || !drawer) return;
  function close(){ drawer.classList.remove('open'); overlay?.classList.remove('open'); }
  btn.addEventListener('click', ()=>{ drawer.classList.add('open'); overlay?.classList.add('open'); });
  overlay?.addEventListener('click', close);
  drawer.querySelector('[data-close-drawer]')?.addEventListener('click', close);
}

function showToast(msg, type='default'){
  let toast = document.querySelector('.toast');
  if(!toast){
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  setTimeout(()=> toast.classList.remove('show'), 3000);
}
window.showToast = showToast;

function initCopyButtons(){
  document.querySelectorAll('[data-copy-btn]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      showToast('Copied to clipboard', 'success');
    });
  });
}

function initModals(){
  document.querySelectorAll('[data-open-modal]').forEach(trigger=>{
    trigger.addEventListener('click', ()=>{
      document.querySelector(trigger.dataset.openModal)?.classList.add('open');
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      btn.closest('.overlay')?.classList.remove('open');
    });
  });
  document.querySelectorAll('.overlay').forEach(ov=>{
    ov.addEventListener('click', (e)=>{ if(e.target === ov) ov.classList.remove('open'); });
  });
}

function initTicketAutosuggest(){
  const desc = document.querySelector('[data-ticket-desc]');
  const panel = document.querySelector('[data-suggest-panel]');
  if(!desc || !panel) return;
  let t;
  desc.addEventListener('input', ()=>{
    clearTimeout(t);
    t = setTimeout(()=>{
      if(desc.value.trim().length > 8){ panel.classList.add('show'); }
      else { panel.classList.remove('show'); }
    }, 400);
  });
}

function initSeveritySelector(){
  const radios = document.querySelectorAll('[name="severity"]');
  const impactField = document.querySelector('[data-business-impact]');
  radios.forEach(r=>{
    r.addEventListener('change', ()=>{
      if(r.value === 'critical' && r.checked){
        impactField?.classList.add('show');
      } else if(r.checked){
        impactField?.classList.remove('show');
      }
    });
  });
}

function initTicketForm(){
  const form = document.querySelector('[data-ticket-form]');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(field=>{
      const errText = field.parentElement.querySelector('.form-error-text');
      if(!field.value || field.value.trim().length === 0){
        field.classList.add('form-error');
        errText?.classList.add('show');
        valid = false;
      } else {
        field.classList.remove('form-error');
        errText?.classList.remove('show');
      }
    });
    if(valid){
      document.querySelector('[data-ticket-form-wrap]').style.display='none';
      document.querySelector('[data-ticket-confirm]').style.display='block';
      const idEl = document.querySelector('[data-ticket-id]');
      if(idEl) idEl.textContent = 'TCK-' + Math.floor(10000 + Math.random()*89999);
    }
  });
}

function initUploadZone(){
  document.querySelectorAll('[data-upload-zone]').forEach(zone=>{
    zone.addEventListener('click', ()=> showToast('demo_screenshot.png attached', 'success'));
  });
}

function initGlobalTreeActive(){
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.tree-children a, .tree-parent').forEach(a=>{
    if(a.getAttribute('href') === path) a.classList.add('active');
  });
}

function initScrollSpyTOC(){
  const tocLinks = document.querySelectorAll('.toc-nav a');
  if(!tocLinks.length) return;
  const headings = Array.from(tocLinks).map(l=> document.querySelector(l.getAttribute('href')));
  window.addEventListener('scroll', ()=>{
    let current = headings[0];
    headings.forEach(h=>{
      if(h && window.scrollY >= h.offsetTop - 120) current = h;
    });
    tocLinks.forEach(l=>{
      l.classList.toggle('active', current && l.getAttribute('href') === '#' + current.id);
    });
  });
}

function initSortFilter(){
  document.querySelectorAll('[data-sort-select]').forEach(sel=>{
    sel.addEventListener('change', ()=> showToast('Sorted by ' + sel.options[sel.selectedIndex].text));
  });
}

function initReplyComposer(){
  const composer = document.querySelector('[data-reply-composer]');
  if(!composer) return;
  const btn = composer.querySelector('[data-reply-submit]');
  const textarea = composer.querySelector('textarea');
  btn?.addEventListener('click', ()=>{
    if(!textarea.value.trim()) return;
    const list = document.querySelector('[data-reply-list]');
    const item = document.createElement('div');
    item.className = 'card card-pad';
    item.style.marginBottom = '12px';
    item.style.animation = 'none';
    item.innerHTML = `<div style="display:flex; gap:10px; align-items:center; margin-bottom:8px;">
      <div class="avatar" style="width:28px;height:28px;font-size:11px;">YOU</div>
      <span class="label-m" style="font-weight:600;">You</span>
      <span class="caption-m">just now</span>
    </div><p class="body-s text-secondary">${textarea.value.replace(/</g,'&lt;')}</p>`;
    list.appendChild(item);
    textarea.value='';
    showToast('Reply posted', 'success');
  });
}

function initMarkAccepted(){
  document.querySelectorAll('[data-mark-accepted]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      showToast('Marked as accepted answer', 'success');
      btn.textContent = 'Accepted ✓';
      btn.disabled = true;
    });
  });
}

function initKanbanDrag(){
  document.querySelectorAll('.kanban-card').forEach(card=>{
    card.setAttribute('draggable','true');
    card.addEventListener('dragstart', e=> e.dataTransfer.setData('text/plain','card'));
  });
  document.querySelectorAll('.kanban-col').forEach(col=>{
    col.addEventListener('dragover', e=> e.preventDefault());
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  initAccountMenu();
  initHeaderSearch();
  initCmdK();
  initAccordions();
  initFAQ();
  initRoleAdjacency();
  initTabs();
  initChips();
  initFeedbackWidget();
  initMobileDrawer();
  initCopyButtons();
  initModals();
  initTicketAutosuggest();
  initSeveritySelector();
  initTicketForm();
  initUploadZone();
  initGlobalTreeActive();
  initScrollSpyTOC();
  initSortFilter();
  initReplyComposer();
  initMarkAccepted();
  initKanbanDrag();
});
