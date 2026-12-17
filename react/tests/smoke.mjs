import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import {mkdir} from 'node:fs/promises';

const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4173'],{stdio:'ignore'});
const legacyServer=spawn('python3',['-m','http.server','4174','--bind','127.0.0.1','--directory','..'],{stdio:'ignore'});
let browser;
const base='http://127.0.0.1:4173/gov-fashion-store/';
async function waitServer(){
 for(let i=0;i<60;i++){try{const r=await fetch(base);if(r.ok)return}catch{}await delay(500)}
 throw new Error('Vite preview did not start');
}
function assert(x,message){if(!x)throw new Error(message)}
async function revealAll(page){await page.evaluate(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=650){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,35))}window.scrollTo(0,0)});await page.waitForTimeout(950)}
try{
 await waitServer();
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 page.setDefaultTimeout(12000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'#home',{waitUntil:'domcontentloaded'});
 await page.waitForSelector('.hero .model.current');
 assert(await page.locator('.hero h1').innerText().then(x=>x.includes('Style')),'Home hero missing');
 await page.locator('.look-buttons button').nth(1).click();
 assert(await page.locator('.outfit h3').innerText()==='Off Duty','Lookbook switching failed');
 const firstSize=page.locator('.outfit .mini select').first();
 await firstSize.selectOption('XL');
 await page.locator('.outfit .primary').click();
 assert(await page.locator('#count').innerText()==='2','Add complete look failed');
 await page.locator('header [aria-label="Shopping bag"]').click();
 await page.waitForURL(/#cart$/);
 await page.locator('.cart14').first().waitFor();
 assert(await page.locator('.cart14').count()===2,'Cart lines missing');
 await page.reload();
 await page.locator('.cart14').first().waitFor();
 assert(await page.locator('#count').innerText()==='2','Cart localStorage persistence failed');
 await page.locator('a[href="#checkout"]').first().click();
 await page.waitForURL(/#checkout$/);
 await page.locator('input[name="name"]').fill('Test User');
 await page.locator('input[name="phone"]').fill('01012345678');
 await page.locator('select[name="governorate"]').selectOption({label:'Cairo'});
 await page.locator('input[name="city"]').fill('Cairo');
 await page.locator('textarea[name="address"]').fill('Demo address');
 await page.locator('form.form14 button[type="submit"]').click();
 await page.waitForURL(/#confirmation$/);
 assert((await page.locator('.success14').innerText()).includes('No real purchase'),'Demo confirmation failed');
 assert(await page.locator('#count').innerText()==='0','Cart not emptied');
 await page.goto(base+'#shop');
 await page.locator('#search').fill('hoodie');
 assert((await page.locator('#catalog .rackmeta').innerText()).includes('1 PIECES'),'Search filter failed');
 await page.locator('#search').fill('');
 await page.locator('.catalogbar button').nth(2).click();
 assert((await page.locator('#catalog .rackmeta').innerText()).includes('1 PIECES'),'Category filter failed');
 await page.locator('.catalogbar button').first().click();
 await page.locator('a[href="#product/0"]').first().click();
 await page.waitForURL(/#product\/0$/);
 assert((await page.locator('.detail h1').innerText()).includes('Hoodie'),'Product detail failed');
 await page.locator('.detail .sizes button').last().click();
 await page.locator('.detail .buy').click();
 assert(await page.locator('#count').innerText()==='1','Detail add to cart failed');
 await page.locator('.detail .under').click();
 assert(await page.locator('#wishCount').innerText()==='1','Wishlist toggle failed');
 await page.goto(base+'#wishlist');
 await page.locator('.rack .tile').first().waitFor();
 assert(await page.locator('.rack .tile').count()>=1,'Wishlist route failed');
 await page.setViewportSize({width:390,height:844});
 await page.goto(base+'#home');
 await page.locator('.menu-toggle').waitFor({state:'visible'});
 assert(await page.locator('.menu-toggle').isVisible(),'Responsive menu missing');
 const visual=await browser.newPage({viewport:{width:1440,height:900}});
 await visual.goto(base+'#home',{waitUntil:'domcontentloaded'});
 await visual.locator('.model.current').waitFor();
 await revealAll(visual);
 await visual.screenshot({path:'test-results/react-desktop.png',fullPage:true});
 await visual.setViewportSize({width:390,height:844});
 await revealAll(visual);
 await visual.screenshot({path:'test-results/react-mobile.png',fullPage:true});
 await visual.close();
 const original=await browser.newPage({viewport:{width:1440,height:900}});
 await original.goto('http://127.0.0.1:4174/GOV-V18.html#home',{waitUntil:'domcontentloaded'});
 await original.locator('.model.current').waitFor();
 await revealAll(original);
 await original.screenshot({path:'test-results/original-desktop.png',fullPage:true});
 await original.setViewportSize({width:390,height:844});
 await revealAll(original);
 await original.screenshot({path:'test-results/original-mobile.png',fullPage:true});
 await original.close();
 assert(errors.length===0,'Browser errors: '+errors.join(' | '));
 console.log('PASS: React build, lookbook, sizes, bag, persistence, checkout, filters, wishlist, responsive navigation');
} finally {
 await browser?.close();
 server.kill('SIGTERM');
 legacyServer.kill('SIGTERM');
}
