import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const research=read('imports/videos/youtube-video-metadata.json'), media=read('shared/data/media.json'), dogs=read('shared/data/dogs.json'), stories=read('shared/data/stories.json'), collections=read('shared/data/collections.json');
const assignments={
 FP3eRxct4Hw:{dogId:'dog-brutus',evidence:'Original tribute article names Brutus and embeds the video.',source:'https://fthustler.wordpress.com/2020/10/12/tribute-to-a-dog/',storyId:'story-01',categories:['Remembrance','Tribute','Family Memories'],collections:['collection-life-in-pictures','collection-the-forever-pack','collection-the-dogs-that-made-me'],future:['noble-beasts:heritage-archive','leash-library:remembrance','good-dog-gazette:remembrance']},
 LvqtQvYUV_w:{dogId:'dog-hercules',evidence:'Owner explicitly confirmed Hercules is featured.',source:'Owner confirmation, Phase 02E',storyId:null,categories:['Everyday Life','Dog Walks','Adventures'],collections:['collection-life-in-pictures'],future:['urban-pack:media-wall','pack-ops:mission-logs','noble-beasts:family-film-archive','neighborhood-hound:dog-walks','road-dog-chronicles','good-dog-gazette:life-with-dogs']},
 z75IeZ5Hz4Y:{dogId:'dog-cookie',evidence:'Original video title and description identify Cookie.',source:'https://www.youtube.com/watch?v=z75IeZ5Hz4Y',storyId:null,categories:['Remembrance','Tribute','Family Memories'],collections:['collection-life-in-pictures','collection-the-forever-pack','collection-the-dogs-that-made-me'],future:['noble-beasts:heritage-archive','leash-library:family-history']},
 dCV2xG6L5Ak:{dogId:'dog-coco',evidence:'Original video description identifies Coco; matching article embeds the video.',source:'https://fthustler.wordpress.com/2021/11/18/the-loss-of-another-dogs-love/',storyId:'story-03',categories:['Remembrance','Tribute','Family Memories'],collections:['collection-life-in-pictures','collection-the-forever-pack','collection-the-dogs-that-made-me','collection-of-dogs-and-mortals'],future:['noble-beasts:heritage-archive','leash-library:remembrance','good-dog-gazette:remembrance']}
};
const union=(a,b)=>[...new Set([...(a||[]),...b])];
for(const v of research.videos){
 const a=assignments[v.videoId];if(!a)continue;
 const matches=media.filter(m=>m.provider==='youtube'&&m.videoId===v.videoId);if(matches.length!==1)throw Error(`Expected one canonical record for ${v.videoId}, found ${matches.length}`);
 const m=matches[0],s=v.sourceMetadata;
 // Existing owner edits and original source metadata take precedence. The research dimensions are verified streams, not embed boxes.
 for(const [key,value] of Object.entries({title:s.originalTitle,description:s.originalDescription,publicationDate:s.publicationDate,durationSeconds:s.durationSeconds,channel:s.channel,sourceUrl:s.originalSourceUrl,watchUrl:s.canonicalWatchUrl,embeddingAllowed:s.embeddingAllowed}))if(m[key]===null||m[key]===undefined)m[key]=value;
 if (!m.streamDimensions || /microformat embed dimensions/i.test(m.orientationSource||'')) { m.streamDimensions=s.streamDimensions;m.aspectRatio=s.aspectRatio.replace(':',' / ');m.orientation=s.orientation;m.orientationSource='Verified encoded stream dimensions in imports/videos/youtube-video-metadata.json'; }
 m.playerEmbedDimensions ??= s.playerEmbedDimensions;m.videoFormat ??= s.videoFormat;m.durationIso8601 ??= s.durationIso8601;m.metadataSource ||= s.canonicalWatchUrl;m.verificationSources ??= v.sources;m.verification ??= v.verification;
 m.dogIds=union(m.dogIds,[a.dogId]);m.storyIds=union(m.storyIds,a.storyId?[a.storyId]:[]);m.collectionIds=union(m.collectionIds,a.collections);m.categories=union(m.categories,a.categories);m.futurePlacements=union(m.futurePlacements,a.future);
 m.editorialPlacements=union(m.editorialPlacements,v.videoId==='LvqtQvYUV_w'?['Everyday Adventures','Life With Boxers']:['Family legacy','The Forever Pack']);
 m.propertyIds=union(m.propertyIds,['property-house-of-boxer','property-memento-canis']);m.relationshipEvidence={...m.relationshipEvidence,dog:a.evidence,source:a.source,precedence:v.videoId==='LvqtQvYUV_w'?'owner-confirmed':'verified-original-source'};
 m.metadataIncomplete=['title','description','thumbnailUrl','publicationDate','durationSeconds','orientation','channel','embeddingAllowed'].filter(k=>m[k]===null||m[k]===undefined);
 const dog=dogs.find(d=>d.id===a.dogId);if(!dog)throw Error(`Missing ${a.dogId}`);dog.videos=union(dog.videos,[m.id]);
 if(a.storyId){const story=stories.find(x=>x.id===a.storyId);if(!story)throw Error(`Missing ${a.storyId}`);story.mediaIds=union(story.mediaIds,[m.id]);}
 for(const cid of a.collections){const collection=collections.find(c=>c.id===cid);if(!collection)throw Error(`Missing ${cid}`);collection.mediaIds=union(collection.mediaIds,[m.id]);}
 console.log(`${v.videoId}: ${dog.name}, ${m.aspectRatio}, ${m.streamDimensions.width}x${m.streamDimensions.height}`);
}
for(const slug of ['brutus','cookie','coco']){
 const dog=dogs.find(d=>d.slug===slug);dog.lifeStatus='deceased';dog.lifeStatusVerified=true;dog.lifeStatusEvidence=assignments[slug==='brutus'?'FP3eRxct4Hw':slug==='cookie'?'z75IeZ5Hz4Y':'dCV2xG6L5Ak'].evidence;dog.lifeStatusSource=assignments[slug==='brutus'?'FP3eRxct4Hw':slug==='cookie'?'z75IeZ5Hz4Y':'dCV2xG6L5Ak'].source;
}
const cookie=dogs.find(d=>d.slug==='cookie');cookie.nicknames=union(cookie.nicknames,['The Princess']);
for(const [file,data] of [['media',media],['dogs',dogs],['stories',stories],['collections',collections]])fs.writeFileSync(`shared/data/${file}.json`,JSON.stringify(data,null,2)+'\n');
