/* Progressive enhancement only. Navigation and content remain usable without JS. */
(() => {
  const menu = document.querySelector('[data-menu]');
  if (menu instanceof HTMLDetailsElement) {
    const summary = menu.querySelector('summary');
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) { menu.open = false; summary?.focus(); }
    });
    document.addEventListener('click', event => {
      if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    });
    menu.addEventListener('focusout', () => requestAnimationFrame(() => {
      if (!menu.contains(document.activeElement)) menu.open = false;
    }));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
  }
  const form = document.querySelector('[data-email-draft]');
  if (!(form instanceof HTMLFormElement)) return;
  const requestedService = new URLSearchParams(location.search).get('service');
  const selector = form.querySelector('[name=service]');
  const serviceValues = {direction:'strategy',operations:'operations',positioning:'positioning'};
  if (selector instanceof HTMLSelectElement && requestedService && Object.hasOwn(serviceValues, requestedService)) selector.value = serviceValues[requestedService];
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const body = `Name: ${values.get('name')}\nEmail: ${values.get('email')}\nBusiness: ${values.get('business') || 'Not provided'}\nArea: ${values.get('service')}\n\n${values.get('message')}`;
    const link = document.querySelector('[data-draft-link]');
    const result = document.querySelector('[data-form-result]');
    if (!(link instanceof HTMLAnchorElement) || !(result instanceof HTMLElement)) return;
    link.href = `mailto:${form.dataset.recipient}?subject=${encodeURIComponent('A conversation about ' + values.get('service'))}&body=${encodeURIComponent(body)}`;
    result.hidden = false;
    result.focus();
  });
})();

(()=>{
 document.querySelectorAll('[data-filters]').forEach(form=>{const items=[...document.querySelectorAll('[data-filter-item]')],selects=[...form.querySelectorAll('select')],search=form.querySelector('input[type="search"]'),query=new URLSearchParams(location.search);for(const s of selects){const value=query.get(s.name);if([...s.options].some(o=>o.value===value))s.value=value;}if(search)search.value=(query.get('q')||'').slice(0,100);const apply=()=>{const term=(search?.value||'').trim().toLowerCase();let count=0;for(const item of items){item.hidden=selects.some(s=>s.value!=='all'&&!(item.dataset[s.name]||'').split(' ').includes(s.value))||!!(term&&!(item.dataset.search||'').includes(term));if(!item.hidden)count++;}document.querySelector('[data-count]').textContent=count+' '+(count===1?'item':'items')+' shown';document.querySelector('[data-empty]').hidden=count!==0;};form.hidden=false;form.addEventListener('submit',e=>{e.preventDefault();apply();});form.addEventListener('input',apply);form.addEventListener('change',apply);form.addEventListener('reset',()=>requestAnimationFrame(apply));apply();});
 document.querySelectorAll('[data-print]').forEach(button=>{button.hidden=false;button.addEventListener('click',()=>window.print());});let expanded=[];window.addEventListener('beforeprint',()=>{expanded=[...document.querySelectorAll('details.faq:not([open])')];expanded.forEach(d=>d.open=true);});window.addEventListener('afterprint',()=>{expanded.forEach(d=>d.open=false);expanded=[];});
 const form=document.querySelector('[data-enquiry]');if(form instanceof HTMLFormElement){const select=form.querySelector('#interest'),value=new URLSearchParams(location.search).get('interest');if([...select.options].some(o=>o.value===value))select.value=value;const result=document.querySelector('[data-result]'),link=document.querySelector('[data-draft]'),clear=()=>{result.hidden=true;link.href='mailto:'+form.dataset.recipient;};form.addEventListener('input',clear);form.addEventListener('change',clear);form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const lines=[...new FormData(form)].map(([k,v])=>k+': '+(k==='Interest'?select.selectedOptions[0].textContent:String(v)));link.href='mailto:'+form.dataset.recipient+'?subject='+encodeURIComponent(document.title.split(' | ')[1]+' — '+select.selectedOptions[0].textContent)+'&body='+encodeURIComponent(lines.join('\n'));result.hidden=false;result.focus();});const submit=form.querySelector('[data-submit]');submit.hidden=false;submit.disabled=false;}
})();
(()=>{const raw=document.querySelector('#book-data');if(!raw)return;let books=[];try{books=JSON.parse(raw.textContent);}catch{return;}const byId=new Map(books.map(b=>[b.id,b])),key='margin:reading-list:v1',status=document.querySelector('[data-storage-status]');let saved=new Set();const announce=text=>{if(status){status.hidden=false;status.textContent=text;}};const read=()=>{try{const raw=localStorage.getItem(key);if(raw===null)return new Set();const value=JSON.parse(raw);if(!Array.isArray(value)||value.some(id=>typeof id!=='string'))throw Error('Invalid list');return new Set(value.filter(id=>byId.has(id)));}catch{announce('Your reading list could not be read. You can keep a temporary list on this page; it may not be saved.');return new Set();}};const persist=()=>{try{if(saved.size)localStorage.setItem(key,JSON.stringify([...saved]));else localStorage.removeItem(key);}catch{announce('Browser storage is unavailable. This list is temporary on this page; your previously saved list may not have changed.');}};saved=read();const render=()=>{document.querySelectorAll('[data-save-book]').forEach(button=>{const active=saved.has(button.dataset.saveBook);button.hidden=false;button.textContent=active?'Saved book':'Save book';button.setAttribute('aria-pressed',String(active));button.setAttribute('aria-label',(active?'Saved book: ':'Save book: ')+(byId.get(button.dataset.saveBook)?.title||'book')+(active?'. Remove from reading list':'. Add to reading list'));});document.querySelectorAll('[data-saved-count]').forEach(el=>el.textContent=String(saved.size));const panel=document.querySelector('[data-reading-list]');if(!panel)return;panel.hidden=false;const list=panel.querySelector('[data-reading-list-items]');list.replaceChildren();for(const id of saved){const book=byId.get(id),li=document.createElement('li'),a=document.createElement('a'),p=document.createElement('p'),button=document.createElement('button');a.href=book.detail?'./'+book.detail:'./visit.html?interest='+id;a.textContent=book.title;p.textContent=book.author+' · fictional book concept';button.type='button';button.textContent='Remove';button.setAttribute('aria-label','Remove '+book.title+' from reading list');button.addEventListener('click',()=>{saved.delete(id);persist();render();panel.querySelector('h2')?.focus();});li.append(a,p,button);list.append(li);}panel.querySelector('[data-list-empty]').hidden=saved.size!==0;panel.querySelector('[data-clear-list]').disabled=saved.size===0;};document.querySelectorAll('[data-save-book]').forEach(button=>button.addEventListener('click',()=>{const id=button.dataset.saveBook;if(!byId.has(id))return;if(saved.has(id))saved.delete(id);else saved.add(id);persist();render();}));document.querySelector('[data-clear-list]')?.addEventListener('click',()=>{saved.clear();persist();render();});window.addEventListener('storage',event=>{if(event.key!==null&&event.key!==key)return;saved=read();render();});render();})();
(() => {
 const dialog=document.querySelector('[data-viewer]');
 if(!(dialog instanceof HTMLDialogElement) || typeof dialog.showModal!=='function')return;
 const allLinks=[...document.querySelectorAll('a[data-lightbox]')];
 const image=dialog.querySelector('[data-viewer-image]'),caption=dialog.querySelector('[data-viewer-caption]'),counter=dialog.querySelector('[data-viewer-count]');
 let links=[],index=0,trigger=null,previousOverflow='';
 const render=()=>{const link=links[index];image.src=link.href;image.alt=link.dataset.alt||link.querySelector('img')?.alt||'';caption.textContent=link.dataset.caption||image.alt;counter.textContent=`Image ${index+1} of ${links.length}`;};
 allLinks.forEach(link=>link.addEventListener('click',event=>{
  if(event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
  event.preventDefault();links=allLinks.filter(a=>!a.closest('[data-filter-item]')?.hidden);index=links.indexOf(link);trigger=link;render();previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';dialog.showModal();
 }));
 const step=direction=>{index=(index+direction+links.length)%links.length;render();};
 dialog.querySelector('[data-viewer-prev]').addEventListener('click',()=>step(-1));
 dialog.querySelector('[data-viewer-next]').addEventListener('click',()=>step(1));
 dialog.querySelector('[data-viewer-close]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();step(-1);}if(event.key==='ArrowRight'){event.preventDefault();step(1);}});
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;trigger?.focus();});

})();
