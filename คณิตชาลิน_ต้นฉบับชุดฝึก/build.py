from playwright.sync_api import sync_playwright
import sys
grade=sys.argv[1] if len(sys.argv)>1 else 'p2'
codes=sys.argv[2:] or ['T1','T2','T3','P1','P2','U1','G1','C1','M1']
order={'T1':'01','T2':'02','T3':'03','P1':'04','P2':'05','U1':'06','G1':'07','C1':'08','M1':'09','W1':'10','W2':'11','W3':'12','W4':'13'}
foot='<div style="font-size:9px;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#c07f99;font-family:sans-serif"><span>คณิตชาลิน ✏️ ทำได้แน่นอน!</span><span>หน้า <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>'
with sync_playwright() as p:
    b=p.chromium.launch()
    for c in codes:
        for mode in ['q','k']:
            pg=b.new_page(); errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.goto(f'file://'+__import__('os').path.abspath('template.html')+f'#{grade}-{c}-{mode}'); pg.wait_for_function('window.__done'); pg.wait_for_timeout(300)
            pg.evaluate("document.fonts.ready")
            name=pg.evaluate("SETS['%s'].file"%c)
            __import__("os").makedirs(f"out/{grade}",exist_ok=True)
            out=f"out/{grade}/{order[c]}_{name}{'' if mode=='q' else '_เฉลย'}.pdf"
            pg.pdf(path=out,format='A4',print_background=True,prefer_css_page_size=True,display_header_footer=True,header_template='<span></span>',footer_template=foot)
            if errs: print(c,mode,errs)
            pg.close()
    b.close()
