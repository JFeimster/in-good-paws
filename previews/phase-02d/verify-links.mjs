import {chromium} from 'playwright';
const b=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});const p=await b.newPage({viewport:{width:1440,height:900}});
for(const [id,slug] of [['FP3eRxct4Hw',''],['LvqtQvYUV_w',''],['z75IeZ5Hz4Y','cookie'],['dCV2xG6L5Ak','coco']]){
 const response=await p.request.get('https://www.youtube.com/watch?v='+id,{timeout:15000});if(response.status()!==200)throw Error('YouTube link '+id+' '+response.status());
 if(slug)for(const property of ['house-of-boxer','memento-canis']){await p.goto(`http://127.0.0.1:3897/${property}/dogs/${slug}/`);if(!await p.locator(`[data-video-id="${id}"]`).count())throw Error('Missing associated film '+property+' '+slug)}
 console.log(`${id}: watch page ${response.status()}${slug?' and linked profile':''}`)
}
await p.goto('http://127.0.0.1:3897/house-of-boxer/videos/',{waitUntil:'networkidle'});await p.locator('[data-video-id="FP3eRxct4Hw"]').click();const f=await (await p.locator('.media-dialog iframe').elementHandle()).contentFrame();await f.locator('.html5-video-player').waitFor({timeout:20000});await p.screenshot({path:'previews/phase-02d/player-actual.png'});console.log('YouTube player UI loaded without autoplay');await b.close();
