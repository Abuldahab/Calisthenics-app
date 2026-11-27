import asyncio,sys,subprocess,os
from playwright.async_api import async_playwright
ids=sys.argv[1].split(',');mode=sys.argv[2]
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8767'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    await asyncio.sleep(1)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':720,'height':720})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8767/rig.html');await pg.wait_for_function('window.ready===true',timeout=20000)
        await pg.evaluate('document.fonts.ready')
        for id in ids:
            tot=await pg.evaluate(f'setup("{id}")')
            if mode=='still':
                ts=[float(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else [0,tot*0.3,tot*0.6]
                for i,t in enumerate(ts):
                    await pg.evaluate(f'draw({t})');await pg.screenshot(path=f'r_{id}_{i}.jpg',type='jpeg',quality=88)
            else:
                n=round(tot*30);tmp=f'tmp_{id}.mp4'
                ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',tmp],stdin=subprocess.PIPE)
                for f in range(n):
                    await pg.evaluate(f'draw({f/30})');ff.stdin.write(await pg.screenshot(type='jpeg',quality=92))
                ff.stdin.close()
                if ff.wait()==0: os.replace(tmp,f'v_{id}.mp4')
        print('errors',errs)
        await b.close()
    srv.terminate()
asyncio.run(main())
