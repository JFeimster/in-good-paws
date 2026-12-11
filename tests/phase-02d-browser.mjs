import {chromium} from 'playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';

const base='http://127.0.0.1:3897',out='previews/phase-02d';
fs.mkdirSync(out,{recursive:true});
const media=JSON.parse(fs.readFileSync('shared/data/media.json'));
const videos=media.filter(m=>m.provider==='youtube');
assert.equal(videos.length,4);assert.equal(new Set(videos.map(m=>m.videoId)).size,4);
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const evidence=[];
try {
  for(const width of [1440,390]) {
    const page=await browser.newPage({viewport:{width,height:width===390?844:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    for(const property of ['house-of-boxer','memento-canis']) {
      for(const suffix of ['videos/','gallery/','dogs/cookie/','dogs/coco/']) {
        const res=await page.goto(`${base}/${property}/${suffix}`,{waitUntil:'networkidle'});assert.equal(res.status(),200);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${property}/${suffix} overflow ${width}`);
      }
      await page.goto(`${base}/${property}/videos/`,{waitUntil:'networkidle'});
      assert.equal(await page.locator('.media-video').count(),4);
      assert.equal(await page.locator('iframe').count(),0,'No YouTube player before interaction');
      for(const image of await page.locator('.media-video img').all()){await image.scrollIntoViewIfNeeded();await image.evaluate(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.onload=resolve;img.onerror=resolve}));assert.ok(await image.evaluate(img=>img.naturalWidth>0),'Video thumbnail loads');}
      await page.screenshot({path:`${out}/${property}-videos-${width}.png`,fullPage:true});
      // Verify real privacy-enhanced embed documents, rather than only generated markup.
      for(const video of videos) {
        const button=page.locator(`[data-video-id="${video.videoId}"]`);await button.click();
        const iframe=page.locator('.media-dialog iframe');await iframe.waitFor({state:'visible'});
        assert.ok((await iframe.getAttribute('src')).startsWith(`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=0`));
        const frame=await (await iframe.elementHandle()).contentFrame();
        await frame.waitForLoadState('domcontentloaded');
        await frame.locator('.html5-video-player').waitFor({timeout:20000});
        const text=(await frame.locator('body').innerText()).slice(0,700);
        const playerError=await frame.locator('.ytp-error-content-wrap').isVisible().catch(()=>false);
        evidence.push({width,property,videoId:video.videoId,frameUrl:frame.url(),playerError,text});
        assert.ok(await page.locator('.media-watch').isVisible(),'Permanent external fallback');
        await page.keyboard.press('Escape');assert.equal(await page.locator('.media-dialog').evaluate(d=>d.open),false);
        await page.locator('.media-dialog iframe').waitFor({state:'detached'});
      }
      await page.goto(`${base}/${property}/gallery/`,{waitUntil:'networkidle'});
      const screenshot=page.locator('.media-open[data-label="Historical family screenshot"]').first();
      const expected=await screenshot.getAttribute('data-caption');await screenshot.click();
      assert.equal(await page.locator('.media-view-caption').innerText(),expected);
      assert.match(await page.locator('.media-view-source').innerText(),/Facebook post date/);
      assert.ok(!(await page.locator('.media-dialog').innerText()).includes('Illustrative concept portrait'));
      const oldId=await page.locator('.media-stage img').getAttribute('src');await page.keyboard.press('ArrowRight');
      assert.notEqual(await page.locator('.media-stage img').getAttribute('src'),oldId);
      await page.keyboard.press('ArrowLeft');assert.equal(await page.locator('.media-stage img').getAttribute('src'),oldId);
      await page.locator('.media-close').click();
    }
    await page.goto(`${base}/memento-canis/memorials/ginger/`,{waitUntil:'networkidle'});
    const items=page.locator('.remembrance-sequence .media-open');assert.equal(await items.count(),5);
    assert.match(await items.nth(0).getAttribute('data-image'),/family-announcement/);
    assert.match(await items.nth(1).getAttribute('data-image'),/coming-home/);
    assert.match(await items.nth(2).getAttribute('data-image'),/reading-together/);
    assert.match(await items.nth(3).getAttribute('data-image'),/bone-to-pick/);
    assert.match(await items.nth(4).getAttribute('data-image'),/skulls-and-roses/);
    await page.screenshot({path:`${out}/ginger-remembrance-${width}.png`,fullPage:true});
    await items.first().click();await page.locator('.media-stage img').evaluate(img=>img.complete?Promise.resolve():new Promise(r=>img.onload=r));
    await page.screenshot({path:`${out}/ginger-lightbox-${width}.png`});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    assert.deepEqual(errors,[]);await page.close();console.log(`${width}: video galleries, embeds, image captions, keyboard viewer, remembrance order passed`);
  }
} finally {fs.writeFileSync(`${out}/embed-evidence.json`,JSON.stringify(evidence,null,2));await browser.close();}
