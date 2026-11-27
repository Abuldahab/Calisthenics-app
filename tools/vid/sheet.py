import asyncio,sys,subprocess
from playwright.async_api import async_playwright
from PIL import Image
import io
ids=sys.argv[1].split(',');out=sys.argv[2]
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8768'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    await asyncio.sleep(1)
    tiles=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':720,'height':720})
        await pg.goto('http://localhost:8768/rig.html?o='+(sys.argv[3] if len(sys.argv)>3 else '0'));await pg.wait_for_function('window.ready===true',timeout=20000)
        for id in ids:
            tot=await pg.evaluate(f'setup("{id}")')
            # times = each distinct seq key time
            ts=await pg.evaluate('(()=>{const s=EX.seq;const o=[];let last=null;for(const k of s){if(k.p!==last){o.push(k.t);last=k.p}}return o.slice(+(new URLSearchParams(location.search).get("o")||0),4+ +(new URLSearchParams(location.search).get("o")||0))})()')
            row=[]
            for t in ts:
                await pg.evaluate(f'draw({t+0.01})');row.append(Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=80))).resize((300,300)))
            tiles.append(row)
        await b.close()
    srv.terminate()
    W=Image.new('RGB',(1200,300*len(tiles)),'black')
    for i,r in enumerate(tiles):
        for j,im in enumerate(r): W.paste(im,(j*300,i*300))
    W.save(out,quality=80)
asyncio.run(main())
