import re,json,html,hashlib,shutil
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
root=Path(__file__).resolve().parent.parent
spec=[('story-01','i-lost-a-friend-today',['brutus'],['the-dogs-that-made-me','of-dogs-and-mortals','the-forever-pack']),('story-02','i-lost-another-friend-today',['coco','brutus'],['the-dogs-that-made-me','of-dogs-and-mortals','the-forever-pack']),('story-03','the-loss-of-another-dogs-love',['coco','ginger','brutus','cookie'],['the-dogs-that-made-me','of-dogs-and-mortals','the-forever-pack']),('story-04','dogs-are-mans-best-wingman',[],['man-s-best-wingman','the-four-legged-philosophers'])]
def load(p): return json.loads((root/p).read_text(encoding='utf-8'))
def save(p,v): (root/p).write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
stories=load('shared/data/stories.json'); media=load('shared/data/media.json'); dogs=load('shared/data/dogs.json'); collections=load('shared/data/collections.json'); events=load('shared/data/timelines.json')
def add(obj,key,items): obj[key]=list(dict.fromkeys((obj.get(key) or [])+items))
class Extract(HTMLParser):
 def __init__(self,slug,sid): super().__init__(convert_charrefs=True);self.slug=slug;self.sid=sid;self.stack=[];self.active=False;self.out=[];self.meta={};self.capture=None;self.captured={};self.skip=0;self.images=[]
 def handle_starttag(self,t,attrs):
  a=dict(attrs); cls=a.get('class',''); ident=a.get('id','')
  if t=='meta' and a.get('property'): self.meta[a['property']]=a.get('content','')
  if t=='time' and 'published' in cls: self.meta['date']=a.get('datetime','')[:10]
  if t=='a' and 'url fn n' in cls: self.capture='author'
  if not self.active:
   if 'entry-content' in cls.split(): self.active=True;self.stack=[('div',False,None)]
   return
  void=t in ('img','br','hr','input','source','meta','link','embed','wbr','area','param','col')
  blocked=bool(re.search(r'wordads|jp-relatedposts|sharedaddy|geo-post|subscribe|subscription|jetpack-subscribe|wpcnt|post-flair|sharing|sd-content',cls+' '+ident,re.I)) or t in ('script','style','iframe','form','button','noscript','svg')
  skipped=self.skip>0 or blocked
  if not void:self.stack.append((t,blocked,None));self.skip+=int(blocked)
  if skipped:return
  if t=='img':
   src=a.get('src',''); filename=Path(src).name
   if not filename or 'jp-relatedposts' in cls:return
   original=root/'imports/articles'/src.removeprefix('./')
   if not original.is_file():return
   digest=hashlib.sha256(original.read_bytes()).hexdigest(); existing=next((m for m in media if m.get('sha256')==digest),None)
   sensitive=filename=='8079a-img_9299.jpg'
   if existing: record=existing
   else:
    dest=root/'shared/assets/editorial/articles'/filename;dest.parent.mkdir(parents=True,exist_ok=True)
    if not dest.exists():shutil.copy2(original,dest)
    record={'id':'media-article-'+digest[:16],'type':'image','kind':'original-article-image','path':'/shared/assets/editorial/articles/'+filename,'alt':'Image from the original article','caption':'Original article image','provenance':'Owner-supplied WordPress article export','visibility':'public','sha256':digest,'dogIds':[],'storyIds':[self.sid],'collectionIds':[],'editorialContextOnly':sensitive};media.append(record)
   add(record,'storyIds',[self.sid]);self.images.append(record['id'])
   image='<img src="'+html.escape(record['path'],quote=True)+'" alt="'+html.escape(record.get('alt','Original article image'),quote=True)+'" loading="lazy">'
   self.out.append('<details class="sensitive-photo"><summary>View the original photograph (taken after Brutus passed)</summary>'+image+'</details>' if sensitive else image);return
  if t in ('p','h2','h3','h4','ul','ol','li','blockquote','strong','b','em','i','figure','figcaption','br','hr'):
   self.out.append('<'+t+'>');return
  if t=='a':
   href=a.get('href',''); safe=urlparse(href).scheme in ('http','https','mailto') or href.startswith('/')
   self.out.append('<a href="'+html.escape(href,quote=True)+'" rel="noopener noreferrer">' if safe else '<span>')
   if self.stack:self.stack[-1]=(t,blocked,'a' if safe else 'span')
 def handle_endtag(self,t):
  if self.capture=='author' and t=='a':self.capture=None
  if not self.active:return
  if t in ('img','br','hr','input','source','meta','link','embed','wbr','area','param','col'):return
  if not self.stack:return
  if self.stack[-1][0]!=t:return
  tag,blocked,alias=self.stack.pop(); was_skip=self.skip
  if blocked:self.skip-=1
  if not was_skip:
   if t in ('p','h2','h3','h4','ul','ol','li','blockquote','strong','b','em','i','figure','figcaption'):self.out.append('</'+t+'>\n')
   elif t=='a':self.out.append('</'+(alias or 'span')+'>')
  if not self.stack:self.active=False
 def handle_data(self,s):
  if self.capture:self.captured[self.capture]=self.captured.get(self.capture,'')+s
  if self.active and not self.skip:self.out.append(html.escape(s))
for sid,slug,ds,cs in spec:
 source=root/'imports/articles'/f'{slug}.html'; p=Extract(slug,sid);p.feed(source.read_text(encoding='utf-8'));out=''.join(p.out).strip();out=re.sub(r'<p>\s*</p>','',out);out=re.split(r'<hr>\s*<h[23]>Discover more from Full-Time Hustler',out,flags=re.I)[0].rstrip()
 target=root/'shared/content/articles'/f'{slug}.md'
 if not target.exists():target.write_text(out+'\n',encoding='utf-8')
 text=re.sub(r'<[^>]+>',' ',out); words=len(re.findall(r'\b[\w’\'-]+\b',html.unescape(text)))
 story=next(s for s in stories if s['id']==sid);[(story.__setitem__(k,v) if story.get(k) in (None,'') or (k=='metadataStatus' and story.get(k)=='supplied-unverified') else None) for k,v in {'title':p.meta.get('og:title',story['title']),'author':p.captured.get('author','').strip() or story.get('author'),'publicationDate':p.meta.get('date') or story['publicationDate'],'sourceUrl':p.meta.get('og:url') or story['sourceUrl'],'metadataStatus':'verified','body':f'shared/content/articles/{slug}.md','wordCount':words,'readingMinutes':max(1,round(words/200)),'excerpt':p.meta.get('og:description',''),'originalFeaturedImageUrl':p.meta.get('og:image')}.items()];add(story,'dogIds',['dog-'+d for d in ds]);add(story,'collectionIds',['collection-'+c for c in cs]);add(story,'mediaIds',p.images);add(story,'propertyIds',['property-memento-canis','property-house-of-boxer'])
 print(slug,words,'images',len(p.images),'author',story['author'])
add(next(x for x in stories if x['id']=='story-02'),'mediaIds',['media-youtube-dCV2xG6L5Ak'])
add(next(x for x in media if x['id']=='media-youtube-dCV2xG6L5Ak'),'storyIds',['story-02'])
# Ginger is an owner-supplied Markdown original. Keep original body and render through a safe minimal Markdown converter.
ginger=root/'imports/articles/i-lost-a-friend-ginger.md'; raw=ginger.read_text(encoding='utf-8'); text=raw.split('---',2)[2].strip();target=root/'shared/content/articles/i-lost-a-friend-ginger.md'
if not target.exists():target.write_text(text+'\n',encoding='utf-8')
s=next((x for x in stories if x['id']=='story-ginger-farewell'),None)
if not s:s={'id':'story-ginger-farewell','slug':'i-lost-a-friend-ginger','title':'I Lost a Friend: Remembering Ginger','publicationDate':None,'sourceUrl':None,'author':'Jason Feimster','metadataStatus':'owner-supplied','body':'shared/content/articles/i-lost-a-friend-ginger.md','bodyFormat':'markdown','dogIds':['dog-ginger','dog-cookie','dog-brutus','dog-coco'],'collectionIds':['collection-the-dogs-that-made-me','collection-of-dogs-and-mortals','collection-the-forever-pack'],'mediaIds':['media-owner-ginger-2023-10-03-alexandria-va-skulls-and-roses-portrait','media-owner-ginger-2017-03-25-family-announcement-facebook','media-owner-ginger-2017-03-25-coming-home-facebook','media-owner-ginger-reading-together-on-the-couch'],'propertyIds':['property-memento-canis','property-house-of-boxer'],'relatedStoryIds':['story-03','story-02','story-01'],'wordCount':len(re.findall(r'\b[\w’\'-]+\b',text)),'sourceNote':'Owner-supplied tribute; public publication date and source URL are not established.'};stories.append(s)
add(next(x for x in stories if x['id']=='story-03'),'relatedStoryIds',['story-ginger-farewell'])
for c in collections:
 add(c,'storyIds',[s['id'] for s in stories if c['id'] in s.get('collectionIds',[])])
for d in dogs:
 add(d,'storyIds',[s['id'] for s in stories if d['id'] in s.get('dogIds',[])])
 if d['slug']=='brutus':d['biography']=d.get('biography') or 'Brutus joined the family while Jason was serving in the military. Jason remembered approximately 13 years of cherished companionship.';d['deathDate']=d.get('deathDate') or '2020-10-12';add(d,'biographySources',['story-01','story-02'])
 if d['slug']=='coco':d['biography']=d.get('biography') or 'Coco was less than three years old when she died. Jason remembered her as the sweetest canine he had befriended.';d['deathDate']=d.get('deathDate') or '2021-09-28';add(d,'biographySources',['story-02','story-03']);add(d,'personalityTraits',['Loving, as remembered by Jason'])
 if d['slug']=='ginger':d['biography']=d.get('biography') or 'Ginger shared nearly ten years of companionship with the Feimster household, neighbors and friends, as remembered in Jason’s farewell.';add(d,'biographySources',['story-ginger-farewell','story-03'])
for id,date,title,desc,dog,story in [('timeline-brutus-passing','2020-10-12','Remembering Brutus','Jason recorded Brutus’s passing in his original tribute.','dog-brutus','story-01'),('timeline-coco-passing','2021-09-28','Remembering Coco','Jason recorded Coco’s passing in his original tribute.','dog-coco','story-02'),('timeline-coco-tribute','2021-11-18','A tribute to Coco','The original tribute recalls Coco and Ginger’s promise to look after the family.','dog-coco','story-03')]:
 if not any(e['id']==id for e in events):events.append({'id':id,'date':date,'dateMeaning':'Article publication date' if id.endswith('tribute') else 'Documented date of passing','title':title,'description':desc,'dogIds':[dog],'storyIds':[story],'mediaIds':[],'verificationStatus':'verified','visibility':'public','evidence':story})
for name,value in [('stories',stories),('media',media),('dogs',dogs),('collections',collections),('timelines',events)]:save('shared/data/'+name+'.json',value)
print('ginger',s['wordCount'])
