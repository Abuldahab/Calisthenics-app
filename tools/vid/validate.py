import asyncio,subprocess,json,sys
from playwright.async_api import async_playwright
ids=sys.argv[1].split(',')
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8766'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    await asyncio.sleep(1)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':720,'height':720})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8766/rig.html');await pg.wait_for_function('window.ready===true',timeout=20000)
        for id in ids:
            kr=await pg.evaluate(f'keyReport("{id}")')
            print('==',id)
            for k,r in kr.items():
                L=r['L'];print(f"  {k:7s} knee {L['knee']:5.0f} hip {L['hip']:5.0f} shin {L['shinFromVertical']:4.0f} elbow {L['elbow']:5.0f} shFlex {L['shoulderFlex']:5.0f} trunk {r['trunkFromVertical']:4.0f} heelY {L['heelY']:.2f} toeY {L['toeY']:.2f} handY {L['handY']:.2f} headY {r['headY']:.2f}")
            seq=await pg.evaluate(f'check("{id}",120)')
            fails=[]
            for i in range(1,len(seq)):
                for side in ['L','R']:
                    for j in ['elbow','knee','shoulderFlex','hip']:
                        d=abs(seq[i][side][j]-seq[i-1][side][j])
                        if d>22: fails.append(f'jump {j} {side} frame {i}: {d:.0f}deg')
                    if seq[i][side]['knee']>160 or seq[i][side]['elbow']>165: fails.append(f'range frame {i} {side}')
                    if min(seq[i][side]['heelY'],seq[i][side]['toeY'])<-0.03: fails.append(f'foot under floor frame {i} {side}')
                if seq[i]['headY']<0.08: fails.append(f'head in floor frame {i}')
            print('  checks:', 'PASS' if not fails else fails[:6])
        print('errors',errs)
        await b.close()
    srv.terminate()
asyncio.run(main())
