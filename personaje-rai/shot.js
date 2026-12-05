const { chromium } = require('playwright');
(async () => { const br = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] }); const pg = await br.newPage({ viewport: { width: 1080, height: 1350 } });
pg.on('console', m => console.log('LOG', m.text())); pg.on('pageerror', e => console.log('ERR', e.message));
for (const t of (process.argv[2] || 'ingeniero,cientifico').split(',')) { await pg.goto(`http://localhost:8830/ver.html?t=${t}`); await pg.waitForFunction('window.READY===true', null, { timeout: 120000 }); await pg.screenshot({ path: `/tmp/rai_${t}.png` }); }
await br.close(); })();
