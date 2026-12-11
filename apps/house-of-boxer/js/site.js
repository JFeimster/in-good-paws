const nav=document.querySelector('#primary-nav'), menu=document.querySelector('#menu-toggle'),dialog=document.querySelector('#archive-dialog'),content=document.querySelector('#dialog-content'),title=document.querySelector('#dialog-title');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open)});
document.querySelectorAll('.nav-group details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.nav-group details').forEach(other=>{if(other!==d)other.open=false})}));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');document.querySelectorAll('.nav-group details').forEach(d=>d.open=false)}});
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
document.querySelectorAll('[data-open-search]').forEach(button=>button.addEventListener('click',async()=>{title.textContent='SEARCH THE HOUSE.';content.replaceChildren();const label=document.createElement('label');label.textContent='Search dogs, stories and pages';label.htmlFor='global-search';const input=document.createElement('input');input.id='global-search';input.type='search';input.autocomplete='off';const results=document.createElement('div');results.className='search-results';results.setAttribute('aria-live','polite');content.append(label,input,results);dialog.showModal();input.focus();try{const response=await fetch('/house-of-boxer/js/search-index.json');if(!response.ok)throw Error();const data=await response.json();const update=()=>{results.replaceChildren();const matches=data.filter(x=>x.title.toLowerCase().includes(input.value.trim().toLowerCase()));for(const item of matches){const a=document.createElement('a');a.href=item.url;a.textContent=`${item.title} / ${item.type} ↗`;results.append(a)}if(!matches.length)results.textContent='No matching records.'};input.addEventListener('input',update);update()}catch{results.textContent='Search is unavailable. Use the navigation to explore.'}}));
document.querySelectorAll('[data-filter-form]').forEach(form => {
  const section = form.parentElement;
  const items = [...section.querySelectorAll('[data-filter-results] [data-filter-item]')];
  const groups = [...section.querySelectorAll('[data-filter-group]')];
  const input = form.querySelector('input');
  const select = form.querySelector('select');
  const status = form.querySelector('[data-filter-status]');

  const update = () => {
    const query = input.value.trim().toLowerCase();
    const category = select?.value || 'all';
    let count = 0;
    for (const item of items) {
      const matches = (!query || (item.dataset.text || '').includes(query)) &&
        (category === 'all' || (item.dataset.category || '').split(' ').includes(category));
      item.hidden = !matches;
      if (matches) count++;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-filter-item]:not([hidden])');
    status.textContent = `${count} ${count === 1 ? 'result' : 'results'}`;
  };
  form.addEventListener('submit', event => { event.preventDefault(); update(); });
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update, 0));
  update();
});
