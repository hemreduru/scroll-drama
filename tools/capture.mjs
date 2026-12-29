// Run from the repo root. Requires playwright with Chromium, gifenc and @napi-rs/canvas.
import {chromium} from 'playwright'
import {createServer} from 'node:http'
import {writeFileSync,readFileSync} from 'node:fs'
import {resolve,sep,extname} from 'node:path'
import {createCanvas,loadImage} from '@napi-rs/canvas'
import gifenc from 'gifenc'
import assert from 'node:assert/strict'
const types={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml'}
const root=resolve('docs')
const server=createServer((req,res)=>{
  let path=new URL(req.url,'http://localhost').pathname
  if(path.endsWith('/')) path+='index.html'
  const file=resolve(root,'.'+path)
  if(!file.startsWith(root+sep)){res.writeHead(403);res.end();return}
  try {
    const data=readFileSync(file)
    res.setHeader('Content-Type',types[extname(file)])
    res.end(data)
  } catch {res.writeHead(404);res.end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const browser=await chromium.launch(process.env.CHROME?{channel:'chrome'}:{})
const url='http://127.0.0.1:'+server.address().port
const mode=process.argv[2]||'check'
const ids=process.argv.slice(3)
const names=ids.length?ids:['orbit','poppy','umbra']
async function pose(page,p){
  await page.evaluate(async fraction=>{
    const distance=document.querySelector('#travel').offsetHeight-document.querySelector('.shot').offsetHeight
    window.scrollTo(0,Math.round(distance*fraction))
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
  },p)
}
async function shoot(id,w,h){
  const page=await browser.newPage({viewport:{width:w,height:h}})
  const issues=[]
  page.on('pageerror',error=>issues.push(error.message))
  await page.goto(url+'/'+id+'/')
  await page.waitForSelector('.live')
  await page.evaluate(()=>document.fonts.ready)
  const slider=page.locator('input')
  if(mode==='preview'){
    for(const [i,p] of [0,.5,1].entries()){
      await pose(page,p)
      await page.screenshot({path:'../'+id+'-'+w+'-'+i+'.png'})
    }
  } else if(mode==='poster'){
    await pose(page,id==='poppy'?.74:id==='umbra'?1:.5)
    const image=await page.locator('canvas').evaluate(canvas=>canvas.toDataURL())
    writeFileSync('docs/'+id+'/poster.png',Buffer.from(image.split(',')[1],'base64'))
  } else if(mode==='gif'){
    const {GIFEncoder,quantize,applyPalette}=gifenc
    const gif=GIFEncoder()
    const frame=createCanvas(w,h)
    const c=frame.getContext('2d')
    const count=id==='orbit'?96:72
    for(let i=0;i<count;i++){
      await pose(page,(1-Math.cos(2*Math.PI*i/count+(id==='orbit'?Math.PI/2:0)))/2)
      const png=await page.screenshot()
      c.drawImage(await loadImage(png),0,0)
      const data=c.getImageData(0,0,w,h).data
      const palette=quantize(data,id==='umbra'?224:160)
      gif.writeFrame(applyPalette(data,palette),w,h,{palette,delay:i%(count/4)===0?320:60,repeat:0})
    }
    gif.finish()
    writeFileSync('docs/'+id+'/preview.gif',gif.bytes())
  } else {
    assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth))
    if(h>=615){
      for(const p of [0,1,.31,.76,.5,0]){
        await pose(page,p)
        assert(Math.abs(Number(await slider.inputValue())-p*1000)<2)
      }
      await slider.focus()
      await page.keyboard.press('End')
      await page.waitForFunction(()=>document.querySelector('input').value==='1000')
    }
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.waitForFunction(()=>getComputedStyle(document.querySelector('.shot')).position!=='sticky')
    await page.waitForFunction(()=>document.querySelector('input').value==='500')
    await slider.focus()
    await page.keyboard.press('Home')
    await page.locator('button').click()
    assert.equal(await slider.inputValue(),'500')
    await page.click('a[href="#notes"]')
    assert(page.url().endsWith('#notes'))
    assert(await page.locator('img').evaluate(i=>i.naturalWidth>0))
  }
  assert.deepEqual(issues,[])
  console.log(mode,id,w,h,'ok')
  await page.close()
}
try {
  for(const name of names){
    let sizes=mode==='check'?[[320,568],[390,844],[768,1024],[1024,768],[1440,900]]:
      mode==='preview'?[[1000,620],[390,844]]:
      mode==='poster'?[[1560,960]]:name==='orbit'?[[880,544]]:[[830,540]]
    for(const [w,h] of sizes) await shoot(name,w,h)
  }
} finally { await browser.close();server.close() }
