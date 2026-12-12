/* Export static alternatives from the same interactive geometry. Serve the
   repository root locally, install Playwright and pass the server URL. */
const {chromium} = require('playwright');
const fs = require('node:fs'), path = require('node:path');
const base = new URL(process.argv[2] || 'http://127.0.0.1:8392/');
function save(name,uri) {
  const data=Buffer.from(uri.split(',')[1], 'base64');
  if (!uri.startsWith('data:image/webp') || data.length<6000) throw Error('Empty render for '+name);
  fs.writeFileSync(path.join(__dirname,'../assets/models',name+'.webp'), data);
  console.log(name, data.length);
}
(async () => {
  const browser=await chromium.launch({channel:process.env.BROWSER || 'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1440,height:980},reducedMotion:'reduce'});
    await page.addInitScript(() => {
      const get=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type, options) {
        return get.call(this,type,type==='webgl'?{...options,preserveDrawingBuffer:true}:options);
      };
    });
    await page.goto(new URL('?exhibit=reactor&viz=bp&still=1',base).href);
    await page.evaluate(()=>document.fonts.ready);
    save('reactor-drawing',await page.locator('#reactor').evaluate(cv=>cv.toDataURL('image/webp',.97)));
    for(const file of ['index.html','pais.html']) {
      await page.goto(new URL(file+'?viz=exploded&spread=100',base).href);
      for(const button of await page.locator('#hero .model-strip button').all()) {
        await button.click();
        await page.locator('#hero .exploded.ready').waitFor();
        const [key,url]=await page.evaluate(async () => {
          const cv=document.querySelector('#hero .p3d-cv');
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
          return [Hero3D.reference().key,cv.toDataURL('image/webp',.93)];
        });
        save(key+'-exploded-large',url);
      }
    }
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1});
