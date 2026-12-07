import {chromium} from 'playwright';
const b=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
for(const [name,width,height,url,fullPage] of [['after-desktop',1440,900,'',true],['after-mobile',390,844,'',true],['after-fold',1440,900,'',false],['after-profile-desktop',1440,900,'dogs/hercules/',true],['after-profile-mobile',390,844,'dogs/hercules/',true]]){const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});await p.goto('http://127.0.0.1:49617/house-of-boxer/'+url,{waitUntil:'networkidle'});await p.screenshot({path:`previews/house-of-boxer/phase-02b/${name}.png`,fullPage});await p.close()};await b.close();

