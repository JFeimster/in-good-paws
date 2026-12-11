import {articleBody} from '../../../shared/utilities/article-body.mjs';

import fs from 'node:fs';

import path from 'node:path';

import {escapeHtml as e,emitPublicMedia,orderDogMedia,outputDir} from '../../../shared/utilities/public-content.mjs';

import {dogs,stories,media,timelines,collections,variations,themes,base,route,dogRoute,storyRoute,dogEvents,dogMedia,portrait,isIllustrative,verifiedMemorialDogs,property,publicProperties} from './content.mjs';

import {layout,breadcrumbs,pageIntro} from './layout.mjs';

import {arrow,crown,paw,image,dogCard,storyCard,galleryItem,videoItem,emptyState,filters,timelineList,associatedStories,sourceLink} from '../components/editorial.mjs';

const out=path.join(outputDir,'house-of-boxer');

const write=(suffix,title,description,content,article=false)=>{const dir=path.join(out,suffix);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),layout({title,description,content,suffix,article}))};

const sectionHead=(eyebrow,title,link,label)=>`<div class="section-heading"><div><p class="eyebrow">${e(eyebrow)}</p><h2>${title}</h2></div>${link?`<a class="section-link" href="${e(link)}">${e(label)} ${arrow}</a>`:''}</div>`;

const photos=orderDogMedia(media.filter(m=>m.type==='image'&&(m.dogIds||[]).length),dogs),videos=media.filter(m=>m.type==='video');

const cardGrid=ds=>`<div class="pack-grid">${ds.map((d,i)=>dogCard(d,i)).join('')}</div>`;

const storyGrid=ss=>`<div class="story-grid">${ss.map((s,i)=>storyCard(s,i)).join('')}</div>`;

const galleryGrid=ms=>`<div class="gallery-grid">${ms.map((m,i)=>galleryItem(m,i)).join('')}</div>`;

const orderedStories=[...stories].sort((a,b)=>(b.publicationDate||'').localeCompare(a.publicationDate||''));

const essayCollection = collections.find(collection => collection.id === 'collection-the-dogs-that-made-me');
const essayStories = (essayCollection?.storyIds || []).map(id => stories.find(story => story.id === id)).filter(Boolean);
const essayRoute = essayStories.length ? route(`chronicles/#${essayCollection.slug}`) : route('chronicles/');
const essayIds = new Set(essayStories.map(story => story.id));
const otherStories = orderedStories.filter(story => !essayIds.has(story.id));
const portraitIds = new Set(dogs.map(dog => portrait(dog)?.id));
const timelineMediaIds = new Set(timelines.flatMap(event => event.mediaIds || []));

const gingerBone=media.find(m=>m.id.includes('ginger-2020-03-28-statesville-nc-bone-to-pick'));

const gingerReading=media.find(m=>m.id.includes('ginger-reading-together'));

const activeMemento=publicProperties.some(p=>p.slug==='memento-canis');

const galleryPhotos = photos.filter(record =>
  record.kind === 'owner-supplied-photograph' &&
  !portraitIds.has(record.id) &&
  !timelineMediaIds.has(record.id) &&
  record.id !== gingerBone?.id
);

const riotAsset = name => `/shared/assets/editorial/house-of-boxer/canine-riot/${name}`;
const traits = {
  hercules: ['Bold', 'Goofy', 'Loyal'],
  ginger: ['Loving', 'Social', 'Regal'],
  coco: ['Gentle', 'Sweet', 'Playful'],
  brutus: ['Loyal', 'Steadfast', 'Noble'],
  cookie: ['Sweet', 'Cheerful', 'Royal']
};
const riotAccessories = {
  coco: '<span class="riot-dog-accessory riot-dog-accessory-coco" aria-hidden="true"><svg viewBox="0 0 80 80"><g fill="#fffaf0" stroke="#151515" stroke-width="3"><ellipse cx="40" cy="13" rx="9" ry="14"/><ellipse cx="61" cy="27" rx="9" ry="14" transform="rotate(55 61 27)"/><ellipse cx="55" cy="53" rx="9" ry="14" transform="rotate(125 55 53)"/><ellipse cx="25" cy="53" rx="9" ry="14" transform="rotate(-125 25 53)"/><ellipse cx="19" cy="27" rx="9" ry="14" transform="rotate(-55 19 27)"/></g><circle cx="40" cy="39" r="11" fill="#ffd500" stroke="#151515" stroke-width="3"/><circle cx="36" cy="36" r="2" fill="#fffaf0"/></svg></span>',
  brutus: '<span class="riot-dog-accessory riot-dog-accessory-brutus" aria-hidden="true"><svg viewBox="0 0 160 64"><path d="M8 19Q12 9 25 9h38q14 0 16 13l-4 18q-2 11-15 11H27Q14 51 11 40Zm144 0Q148 9 135 9H97Q83 9 81 22l4 18q2 11 15 11h33q13 0 16-11ZM78 23q3-6 7 0" fill="#151515" stroke="#fffaf0" stroke-width="4" stroke-linejoin="round"/><path d="M24 17h33M103 17h33" stroke="#ffd500" stroke-width="3" stroke-linecap="round"/><path d="M8 20 1 14m151 6 7-6" stroke="#151515" stroke-width="4" stroke-linecap="round"/></svg></span>'
};
const riotDogs = dogs.map(d => {
  const title = d.editorialTitle || d.nicknames?.[0];
  return `<article class="riot-dog riot-dog-${e(d.slug)}">
    <a href="${dogRoute(d)}" aria-label="Explore ${e(d.name)}’s portfolio">
      <span class="riot-dog-photo">
        <img src="${riotAsset(`portrait-${d.slug}.webp`)}" alt="Illustrated portrait of ${e(d.name)}" loading="lazy">
        ${riotAccessories[d.slug] || ''}
        <span class="riot-dog-sticker" aria-hidden="true">${{hercules:'♛',ginger:'♡',coco:'✦',brutus:'⚡',cookie:'♕'}[d.slug]}</span>
      </span>
      <h3>${e(d.name)}</h3>
      ${title ? `<span class="riot-title">${e(title)}</span>` : ''}
      <span class="riot-card-link">
        <span class="riot-traits">${traits[d.slug].map(word => `<span>${word}</span>`).join('')}</span>
        <span class="riot-card-arrow" aria-hidden="true">→</span>
      </span>
    </a>
  </article>`;
}).join('');
const discovery=[['stories','Stories','Words and memories from the family archive.','chronicles/','Explore stories'],['gallery','Gallery','The good, the goofy and the moments between.','gallery/','Browse the gallery'],['timelines','Timelines','The milestones and memories that make a family.','timeline/','View timeline'],['memorials','Memorials','Remembering the dogs whose love stays with us.','legacy/','Explore the legacy']].map(([icon,title,copy,url,label])=>`<article class="riot-discovery riot-discovery-${icon}"><img src="${riotAsset(`riot-icon-${icon}.png`)}" alt="" loading="lazy"><div><h3>${title}</h3><p>${copy}</p><a href="${route(url)}">${label} →</a></div></article>`).join('');
let homepage=`<div class="riot-home"><section class="riot-hero" aria-label="Welcome to House of Boxer"><div class="riot-hero-main"><div class="riot-hero-copy"><h1>HOUSE <span>OF</span><br>BOXER<span class="riot-dot">.</span></h1><p>A dynasty of loyalty, love and absolute nonsense.</p></div><div class="riot-burst" aria-hidden="true"></div><img class="riot-hero-dog" src="${riotAsset('portrait-hercules.webp')}" alt="Art-directed portrait of Hercules" fetchpriority="high"><span class="riot-crown" aria-hidden="true">${crown}</span><span class="riot-hero-heart" aria-hidden="true">♡</span><div class="riot-scraps" aria-hidden="true"><b>STORIES.</b><b>BOXERS.</b><b>PEOPLE.</b><b>MEMORIES.</b><b>A LITTLE<br>CHAOS.</b></div></div><aside class="riot-alibis"><div><h2>GOOD DOGS.<br><em>BAD ALIBIS.</em></h2><p>Meet the characters behind the chaos.</p><a href="${route('nonsense/#usual-mutts')}">THE USUAL MUTTS →</a></div><img src="${riotAsset('brutus-profile.webp')}" alt="Art-directed side profile of Brutus" fetchpriority="high"><span class="riot-check" aria-hidden="true"></span></aside></section><section class="riot-features" aria-label="From the archive"><article class="riot-feature riot-feature-essay"><div><h2 class="riot-arched-heading" aria-label="The dogs that made me"><svg viewBox="0 0 240 105" role="presentation" aria-hidden="true"><defs><path id="essay-arch" d="M 8 47 Q 120 7 232 47"/></defs><text><textPath href="#essay-arch" startOffset="50%" text-anchor="middle">THE DOGS</textPath></text><text x="120" y="86" text-anchor="middle" textLength="220" lengthAdjust="spacingAndGlyphs">THAT MADE ME<tspan fill="#ed2424">.</tspan></text></svg></h2><p>Stories and memories from a life shared with dogs.</p><a href="${e(essayRoute)}">READ THE STORIES →</a></div>${image(gingerReading,{className:'riot-feature-photo'})}<span class="riot-heart" aria-hidden="true">♡</span></article><article class="riot-feature riot-feature-chronicles"><div><h2 class="riot-arched-heading riot-arched-chronicles" aria-label="The Chronicles"><svg viewBox="0 0 260 105" role="presentation" aria-hidden="true"><defs><path id="chronicles-arch" d="M 10 46 Q 130 23 250 46"/></defs><text><textPath href="#chronicles-arch" startOffset="9%">THE</textPath></text><text x="130" y="86" text-anchor="middle" textLength="240" lengthAdjust="spacingAndGlyphs">CHRONICLES</text></svg></h2><p>Original stories, a little history and a whole lot of heart.</p><a href="${route('chronicles/')}">EXPLORE THE ARCHIVE →</a></div><div class="riot-photo-stack">${photos.slice(0,3).map(m=>image(m)).join('')}</div></article><article class="riot-feature riot-feature-nonsense"><div><h2>HALL OF<br><em>NONSENSE.</em></h2><p>Good dogs. Questionable alibis.</p><a href="${route('nonsense/')}">ENTER THE HALL →</a></div>${image(gingerBone,{className:'riot-feature-photo'})}<span class="riot-spark" aria-hidden="true">✳</span></article></section><section class="riot-pack"><div class="riot-pack-heading"><div><h2><span>INDIVIDUAL</span> <span>DOG</span> <em>PORTFOLIOS</em></h2><p>Meet the personalities, pictures and stories behind the pack.</p></div></div><div class="riot-pack-grid">${riotDogs}</div></section><section class="riot-discovery-grid" aria-label="Explore the archive">${discovery}</section></div>`;
// Below-the-fold photographs retain native lazy loading; the Hercules hero is explicitly high priority.
fs.cpSync('shared/assets/editorial/house-of-boxer/canine-riot',path.join(outputDir,'shared/assets/editorial/house-of-boxer/canine-riot'),{recursive:true});
write('','The House of Boxer','A dynasty of loyalty, love and absolute nonsense.',homepage);

write('pack/', 'Meet the Pack', 'Meet the five dogs of the House of Boxer.',
  breadcrumbs('The Pack') + pageIntro('The family album', 'MEET THE <em>PACK.</em>', 'Five dogs, five personalities. Open a portfolio to get to know each one.') + `
  <section class="section pack-directory">
    ${cardGrid(dogs)}
  </section>`);

for(const d of dogs){const art=portrait(d),events=dogEvents(d),dm=dogMedia(d),pics=dm.filter(m=>m.type==='image' && m.id!==art?.id && !timelineMediaIds.has(m.id) && m.id!==gingerBone?.id),clips=dm.filter(m=>m.type==='video');let facts='';for(const [label,value] of [['Biography',d.biography],['Nicknames',d.nicknames],['Personality',d.personalityTraits],['Favorite activities',d.favoriteActivities],['Habits and quirks',d.habits],['Friends and family',d.relationships]]){const list=Array.isArray(value)?value.filter(v=>typeof v==='string').join(' · '):value;if(list)facts+=`<div class="fact"><h3>${e(label)}</h3><p>${e(list)}</p></div>`}write(`dogs/${d.slug}/`,`${d.name} · Portfolio`,`Meet ${d.name} in the House of Boxer.`,breadcrumbs(d.name,{href:route('pack/'),label:'The Pack'})+`<section class="profile-hero profile-${e(d.slug)}"><div class="profile-copy"><p class="eyebrow">THE PACK / PORTRAIT ${String(dogs.indexOf(d)+1).padStart(2,'0')}</p><h1>${e(d.name)}<em>.</em></h1>${d.editorialTitle?`<p class="profile-title">${e(d.editorialTitle)}</p>`:''}${d.nicknames?.length?`<p class="profile-nickname">Also known as <strong>${d.nicknames.map(e).join(' · ')}</strong></p>`:''}${d.biography?`<p class="profile-bio">${e(d.biography)}</p>`:'<p class="profile-bio">A place for the pictures, films and stories we share.</p>'}<div class="profile-actions"><a class="button button--black" href="${route('pack/')}">Meet the rest of the pack ${arrow}</a>${d.lifeStatus==='deceased'&&d.lifeStatusVerified?`<a class="profile-remember" href="/memento-canis/memorials/${e(d.slug)}/">Remember ${e(d.name)} ${arrow}</a>`:''}</div></div><div class="profile-art"><span class="profile-art-label" aria-hidden="true">THE FAMILY FILES / ${String(dogs.indexOf(d)+1).padStart(2,'0')}</span><div class="profile-photo">${image(art)}</div><span class="profile-badge">${art&&isIllustrative(art)?'Illustrative concept':'Family photograph'}</span><span class="profile-stamp" aria-hidden="true">✳</span></div></section>${facts?`<section class="section"><div class="facts">${facts}</div></section>`:''}${pics.length?`<section class="section">${sectionHead('The picture files',`${e(d.name.toUpperCase())} IN <em>PICTURES.</em>`)}${galleryGrid(pics)}</section>`:''}${clips.length?`<section class="section profile-films">${sectionHead('From the family archive','IN MOVING <em>PICTURES.</em>')}<div class="video-grid">${clips.map(videoItem).join('')}</div></section>`:''}${events.length?`<section class="section"><h2>Life timeline</h2><ul class="profile-timeline-links">${events.map(event => `<li><a class="text-link" href="${e(route(`timeline/#${event.id}`))}">${e(event.title)} ${arrow}</a></li>`).join('')}</ul></section>`:''}${associatedStories(d)}${activeMemento?`<div class="crosslink"><span>Another side of the story.</span><a href="/memento-canis/dogs/${e(d.slug)}/">View ${e(d.name)} in Memento Canis ${arrow}</a></div>`:''}`)}

const storyShelf = (id, title, items) => items.length ? `
  <section class="archive-shelf" id="${e(id)}" aria-labelledby="${e(id)}-heading" tabindex="-1" data-filter-group>
    <div class="section-heading"><h2 id="${e(id)}-heading">${e(title)}</h2></div>
    ${storyGrid(items)}
  </section>` : '';

write('chronicles/', 'The Chronicles', 'Stories from the In Good Paws archive.',
  breadcrumbs('The Chronicles') + pageIntro('The story archive', 'THE <em>CHRONICLES.</em>', 'Personal essays and stories from a life shared with dogs.') + `
  <section class="section chronicles-index">
    ${filters({name:'Search stories',placeholder:'Search by title, dog, or date'})}
    <div id="collections" data-filter-results>
      ${essayStories.length ? storyShelf(essayCollection.slug, essayCollection.title, essayStories) : ''}
      ${storyShelf('more-stories', essayStories.length ? 'More from The Chronicles' : 'All stories', otherStories)}
    </div>
  </section>`);

for(const s of stories){const related=stories.filter(x=>x.id!==s.id&&((s.relatedStoryIds||[]).includes(x.id)||(s.dogIds||[]).some(id=>(x.dogIds||[]).includes(id)))).slice(0,3),linked=dogs.filter(d=>(s.dogIds||[]).includes(d.id));write(`stories/${s.slug||s.id}/`,s.title,'Original story in the House of Boxer archive.',breadcrumbs(s.title,{href:route('chronicles/'),label:'The Chronicles'})+`<article><header class="article-header"><p class="eyebrow">THE CHRONICLES / ORIGINAL SOURCE</p><h1>${e(s.title)}</h1><p>${e([s.author,s.publicationDate||'Owner-supplied tribute',s.readingMinutes?`${s.readingMinutes} min read`:null].filter(Boolean).join(' · '))}</p></header><div class="section article-body original-article">${articleBody(s)}${sourceLink(s)}${videos.some(m=>(m.storyIds||[]).includes(s.id)||(s.mediaIds||[]).includes(m.id))?`<h2>Watch the film</h2><div class="video-grid">${videos.filter(m=>(m.storyIds||[]).includes(s.id)||(s.mediaIds||[]).includes(m.id)).map(videoItem).join('')}</div>`:''}${linked.length?`<h2>In this story</h2>${cardGrid(linked)}`:''}</div></article><section class="section">${sectionHead('More from the archive','KEEP <em>READING.</em>',route('chronicles/'),'All stories')}${storyGrid(related)}</section>`,true)}

write('nonsense/', 'Hall of Nonsense', 'Funny moments from the House of Boxer.',
  breadcrumbs('Hall of Nonsense') + pageIntro('Good dogs. Questionable alibis.', 'THE HALL OF <em>NONSENSE.</em>', 'The little crimes and big personalities of the family archive.') + `
  <section class="section nonsense-evidence" id="usual-mutts" aria-labelledby="nonsense-heading">
    <div class="nonsense-copy" id="caption-studio">
      <p class="eyebrow">The Usual Mutts · Photo evidence</p>
      <h2 id="nonsense-heading">${e(gingerBone?.editorialTitle || 'The Usual Mutts')}</h2>
      ${gingerBone ? `<blockquote>${e(gingerBone.originalCaption || gingerBone.caption)}</blockquote>` : ''}
    </div>
    ${gingerBone ? `<a class="nonsense-photo" href="${e(gingerBone.path)}" aria-label="Open the original A Bone to Pick photo">${image(gingerBone)}<span>Open photo ${arrow}</span></a>` : ''}
  </section>`);

write('gallery/', 'Gallery', 'Candid photographs and films from the family archive.',
  breadcrumbs('Gallery') + pageIntro('The photo archive', 'LIFE IN <em>PICTURES.</em>', 'The everyday moments that made them family.') + `
  <section class="section gallery-editorial" aria-labelledby="candid-heading">
    <div>
      <div class="section-heading"><h2 id="candid-heading">Candid photographs</h2></div>
      ${galleryPhotos.length ? `<div class="gallery-candids" data-media-gallery>${galleryPhotos.map(galleryItem).join('')}</div>` : emptyState('Candid photographs', 'No candid photographs have been added yet.')}
    </div>
    ${videos.length ? `<aside class="gallery-film-panel"><p class="eyebrow">The film archive</p><h2>In moving pictures.</h2><p>Watch the family clips and tribute films.</p><a class="button button--yellow" href="${route('videos/')}">Browse films ${arrow}</a></aside>` : ''}
  </section>`);

write('videos/', 'Films', 'Family clips and tribute films from the House of Boxer.',
  breadcrumbs('Films', {href:route('gallery/'),label:'Gallery'}) + pageIntro('The film archive', 'IN MOVING <em>PICTURES.</em>', 'Family clips and tribute films.') + `
  <section class="section">${videos.length ? `<div class="video-grid">${videos.map(videoItem).join('')}</div>` : emptyState('No films have been added yet.', 'Approved family clips can be added to the archive.')}</section>`);

write('timeline/', 'Pack Timeline', 'Verified moments and pack history.',
  breadcrumbs('Timeline') + pageIntro('Family history', 'THE PACK <em>TIMELINE.</em>', 'A chronology of documented moments, with links to the photographs and stories behind them.') + `
  <section class="section timeline-archive">
    ${timelines.length ? `${filters({name:'Search timeline',placeholder:'Search milestones',categories:dogs.map(d=>({value:d.id,label:d.name}))})}<div data-filter-results>${timelineList([...timelines].sort((a,b)=>(a.date || '').localeCompare(b.date || '')))}</div>` : emptyState('The timeline is waiting.', 'Verified events and milestones have not been added yet.')}
    <p class="caption" id="relationships">For profiles and family context, <a class="text-link" href="${route('pack/')}">meet the pack</a>.</p>
  </section>`);

const gingerFarewell = stories.find(story => story.id === 'story-ginger-farewell');
write('legacy/', 'Family Legacy', 'A place to remember the dogs of the House of Boxer.',
  breadcrumbs('Legacy') + `
  <section class="legacy-intro">
    <p class="eyebrow">Family legacy</p>
    <h1>THE FOREVER <em>PACK.</em></h1>
    <p>For the dogs we’ve lost and the love that stays with us.</p>
  </section>
  <section class="section legacy-index" aria-labelledby="memorials-heading">
    <div class="section-heading"><h2 id="memorials-heading">In remembrance</h2></div>
    ${verifiedMemorialDogs.length ? `<ul class="legacy-roll">${verifiedMemorialDogs.map(dog => `<li><a href="${activeMemento ? `/memento-canis/memorials/${e(dog.slug)}/` : dogRoute(dog)}"><span>${e(dog.name)}</span><span>Read remembrance ${arrow}</span></a></li>`).join('')}</ul>` : emptyState('Remembrance, with care.', 'Individual memorials will appear once remembrance details are verified.')}
    ${gingerFarewell ? `<aside class="legacy-letter"><div><p class="eyebrow">A farewell to Ginger</p><h2>${e(gingerFarewell.title)}</h2></div><a class="button button--black" href="${storyRoute(gingerFarewell)}">Read the tribute ${arrow}</a></aside>` : ''}
  </section>`);

write('about/','About the House','About the House of Boxer and In Good Paws.',breadcrumbs('About')+pageIntro('An In Good Paws original','ABOUT THE <em>HOUSE.</em>','A personal family archive. Equal parts loyalty, love and nonsense.')+`<section class="section article-body"><h2>GOOD DOGS.<br>GOOD STORIES.</h2><p>The House of Boxer is a place for the dogs, stories, photographs and memories that make a family. It is part of In Good Paws.</p><p>Family photographs are shown alongside stories from the archive.</p><a class="button button--yellow" href="${route('pack/')}">Meet the pack ${arrow}</a>${activeMemento?`<a class="text-link" href="/memento-canis/">Visit Memento Canis ${arrow}</a>`:''}<div class="variations"><h2>THE HOUSE, REIMAGINED.</h2><p>Alternative design directions are planned for a future development phase.</p><ul>${variations.map(v=>`<li>${e(themes.find(t=>t.id===v.themeId)?.name||v.themeId)} <span>Planned</span></li>`).join('')}</ul></div></section>`);

fs.writeFileSync(path.join(out,'404.html'),layout({title:'Page not found',description:'This page could not be found.',suffix:'404.html',content:pageIntro('404 / missing in action','WRONG <em>TRAIL.</em>','We could not find this page.')+`<section class="section"><a class="button button--yellow" href="${base}">Back to the House ${arrow}</a></section>`}));

const search=[...dogs.map(d=>({title:d.name,type:'Dog portfolio',url:dogRoute(d)})),...stories.map(s=>({title:s.title,type:'Story',url:storyRoute(s)})),...['pack/','chronicles/','nonsense/','gallery/','videos/','timeline/','legacy/','about/'].map((s,i)=>({title:['The Pack','The Chronicles','Hall of Nonsense','Gallery','Films','Timeline','Legacy','About'][i],type:'Page',url:route(s)}))];fs.mkdirSync(path.join(out,'js'),{recursive:true});fs.writeFileSync(path.join(out,'js/search-index.json'),JSON.stringify(search));

emitPublicMedia(media);

fs.copyFileSync('themes/canine-riot/tokens.css',path.join(out,'css/theme.css'));

console.log(`House of Boxer: ${dogs.length} portfolios, ${stories.length} stories, ${timelines.length} verified timeline events.`);

