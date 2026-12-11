import { chromium } from 'playwright';
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
for(const size of [{width:1440,height:900},{width:390,height:844}]){
 const page=await browser.newPage({viewport:size});const errs=[];page.on('pageerror',e=>errs.push(e.message));
 await page.goto('http://127.0.0.1:3898/memento-canis/',{waitUntil:'networkidle'});await page.screenshot({path:`tests/memento-${size.width}.png`,fullPage:true});
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(overflow)throw Error(`${size.width}: horizontal overflow`);
 if(size.width===390){await page.locator('#menu').click();if(await page.locator('#menu').getAttribute('aria-expanded')!=='true')throw Error('mobile navigation');await page.locator('#menu').click()}
 await page.locator('#search').click();await page.locator('#dialog input').fill('Hercules');if(!await page.locator('#dialog a').filter({hasText:'Hercules'}).count())throw Error('search');await page.locator('#dialog .close').click();
 await page.goto('http://127.0.0.1:3898/memento-canis/gallery/');await page.locator('.lightbox-trigger').first().click();if(!await page.locator('#dialog').evaluate(el=>el.open))throw Error('lightbox');await page.keyboard.press('Escape');
 await page.goto('http://127.0.0.1:3898/memento-canis/stories/');await page.locator('#filter').fill('wingman');if(await page.locator('.story:visible').count()!==1)throw Error('story filter');
 if(errs.length)throw Error(errs.join('; '));console.log(`${size.width}: render, overflow, search, lightbox and filtering passed`);await page.close();
}
await browser.close();
