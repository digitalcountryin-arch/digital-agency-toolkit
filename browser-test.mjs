import {chromium} from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch();
try {
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:850},acceptDownloads:true});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto("http://127.0.0.1:8000/");
  assert.match(await page.locator("#roi").textContent(),/100/);
  assert.match(await page.locator("#metrics").textContent(),/50.00/);
  const download=page.waitForEvent("download");await page.locator("#export").click();assert.equal((await download).suggestedFilename(),"advertising-report.csv");
  await page.locator("#spend").fill("0");assert.match(await page.locator("#metrics").textContent(),/N\/A/);
  assert.deepEqual(errors,[]);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.close();
 }
} finally {await browser.close()}
