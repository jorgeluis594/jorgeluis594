const {chromium}=require(require('./pw.cjs'));
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/chromium'});
const p=await b.newPage({viewport:{width:1400,height:1000}});p.on('console',m=>console.log('console:',m.text()));p.on('pageerror',e=>console.log('err',e.message));
await p.goto('file://'+process.cwd()+'/tt.html');await p.evaluate(()=>window.ready);await p.waitForTimeout(300);
for(const id of await p.$$eval('canvas[id]',e=>e.map(x=>x.id))){await p.locator('#'+id).screenshot({path:'../assets/'+id+'.png'});console.log(id)}
await b.close()})();
