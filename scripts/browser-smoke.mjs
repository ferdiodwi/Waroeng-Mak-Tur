import puppeteer from '/tmp/sp-tools/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const browser = await puppeteer.launch({executablePath:'/opt/google/chrome/chrome', args:['--no-sandbox','--disable-dev-shm-usage']});
try {
  const page=await browser.newPage();
  page.on('pageerror',e=>console.error(e.message));
  page.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(0,120))});
  await page.setViewport({width:1440,height:920});
  await page.goto('http://localhost:3167',{waitUntil:'domcontentloaded'});
  const reviews=await page.$eval('#ulasan a',a=>a.href)
  const tab=await browser.newPage();
  await tab.goto(reviews,{waitUntil:'domcontentloaded',timeout:20000});
  await tab.waitForSelector('h1',{timeout:15000}).catch(()=>{});
  await new Promise(r=>setTimeout(r,2200));
  console.log(await tab.evaluate(()=>[...document.images].map(i=>i.src).filter(u=>u.includes("googleusercontent")).slice(0,8)));
  await tab.click('button[aria-label*="Foto"],button[aria-label*="foto"],button[jsaction*="heroHeaderImage"]')
  await new Promise(r=>setTimeout(r,8500))
  console.log(tab.url(),await tab.evaluate(()=>document.body.innerText.slice(0,620)));
  console.log(await tab.evaluate(()=>[...document.images].map(i=>i.src).filter(u=>u.includes("googleusercontent")).slice(0,30)));
  await tab.screenshot({path:'/tmp/maktur-maps.png'});
  await tab.close()
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>{i.loading="eager";return i.decode()}))});
  await new Promise(r=>setTimeout(r,1200));
  await page.screenshot({path:'/tmp/maktur-main.png'});
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await page.reload({waitUntil:'domcontentloaded'});
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>{i.loading="eager";return i.decode()}))});
  for (const width of [1440,390,320,360,414,680,740,768,920,930,1024,1280,1600,1920]){
    await page.setViewport({width,height:900});
    console.log(width,await page.evaluate(()=>{
      const size=s=>Math.round(document.querySelector(s).getBoundingClientRect().width);
      const text=s=>{const r=document.createRange();r.selectNodeContents(document.querySelector(s));return Math.round(r.getBoundingClientRect().width)};
      return [document.documentElement.scrollWidth,size('.hero-copy'),text('h1 > span'),size('.poster'),text('.poster'),document.querySelector('.cover').offsetHeight, size('.cover')].join(' ')
    }));
    if ([1440,390,768,320].includes(width))await page.screenshot({path:'/tmp/maktur-'+width+'.jpg',quality:86,fullPage:true});
  }
}finally {await browser.close()}
