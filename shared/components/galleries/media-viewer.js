// Shared behavior; property colors and typography remain in their own stylesheets.
const triggers = [...document.querySelectorAll('.media-open')];
if (triggers.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'media-dialog'; dialog.setAttribute('aria-labelledby','media-viewer-title');
  dialog.innerHTML = '<div class="media-toolbar"><span id="media-viewer-title">Media archive</span><span class="media-counter" aria-live="polite"></span><button type="button" class="media-close" aria-label="Close media viewer">×</button></div><div class="media-stage"></div><div class="media-detail"><p class="media-view-caption"></p><p class="media-view-source"></p><a class="media-watch" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div><div class="media-controls"><button type="button" class="media-prev" aria-label="Previous media">← Previous</button><span>Swipe or use ← →</span><button type="button" class="media-next" aria-label="Next media">Next →</button></div>';
  document.body.append(dialog);
  const stage=dialog.querySelector('.media-stage'),watch=dialog.querySelector('.media-watch');
  let group=[],index=0,opener=null;
  function show(next) {
    index=(next+group.length)%group.length;
    const data=group[index].dataset;
    stage.replaceChildren();
    dialog.classList.toggle('is-vertical',Boolean(data.videoId) && parseFloat(data.ratio.split('/')[0])/parseFloat(data.ratio.split('/')[1])<1);
    dialog.querySelector('#media-viewer-title').textContent=data.label || 'Media archive';
    dialog.querySelector('.media-counter').textContent=`${index+1} / ${group.length}`;
    dialog.querySelector('.media-view-caption').textContent=data.caption || '';
    dialog.querySelector('.media-view-source').textContent=[data.source,data.date].filter(Boolean).join(' · ');
    watch.hidden=!data.videoId;
    if(data.videoId && /^[\w-]{11}$/.test(data.videoId)) {
      watch.href=`https://www.youtube.com/watch?v=${data.videoId}`;
      if(data.embedAllowed!=='false') {
        const iframe=document.createElement('iframe');
        iframe.title=data.caption || 'YouTube video';
        iframe.src=`https://www.youtube-nocookie.com/embed/${data.videoId}?autoplay=0&rel=0&playsinline=1`;
        iframe.allow='encrypted-media; picture-in-picture; fullscreen'; iframe.allowFullscreen=true;
        iframe.referrerPolicy='strict-origin-when-cross-origin'; iframe.style.aspectRatio=data.ratio || '16 / 9';
        const [w,h]=(data.ratio || '16 / 9').split('/').map(Number); iframe.style.setProperty('--video-ratio',String(w/h));
        stage.append(iframe);
      } else { const text=document.createElement('p');text.textContent='Watch this video on YouTube.';stage.append(text); }
    } else {
      const img=document.createElement('img');img.src=data.image;img.alt=data.alt || '';stage.append(img);
    }
    dialog.querySelector('.media-controls').hidden=group.length<2;
  }
  for(const trigger of triggers) trigger.addEventListener('click',()=>{
    const container=trigger.closest('[data-media-gallery],.gallery-grid,.video-grid');
    group=container?[...container.querySelectorAll('.media-open')].filter(el=>!el.closest('[hidden]')):[trigger];
    opener=trigger;show(group.indexOf(trigger));dialog.showModal();dialog.querySelector('.media-close').focus();
  });
  dialog.querySelector('.media-prev').addEventListener('click',()=>show(index-1));
  dialog.querySelector('.media-next').addEventListener('click',()=>show(index+1));
  dialog.querySelector('.media-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();show(index+(event.key==='ArrowRight'?1:-1));}});
  dialog.addEventListener('close',()=>{stage.replaceChildren();opener?.focus();});
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  let touch=null;
  stage.addEventListener('pointerdown',event=>{if(event.pointerType==='touch')touch={x:event.clientX,y:event.clientY};});
  stage.addEventListener('pointerup',event=>{if(touch){const dx=event.clientX-touch.x,dy=event.clientY-touch.y;if(Math.abs(dx)>60&&Math.abs(dy)<70&&group.length>1)show(index+(dx<0?1:-1));touch=null;}});
}
