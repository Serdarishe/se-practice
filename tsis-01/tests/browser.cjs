// Optional local QA dependency: playwright. Set CHROME_PATH and install the Playwright WebKit browser to test both engines.
const {chromium, webkit} = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const output = path.join(root, "evidence", "local");
const base = process.env.PREVIEW_URL || "http://127.0.0.1:8741/";
const results = [];
async function check(id, category, context, action) {
  try {
    const observed = await action();
    results.push({id, category, context, observed, result:"PASS"});
  } catch (err) {
    results.push({id, category, context, observed:err.message.split("Browser logs:")[0].trim(), result:"FAIL"});
  }
}
async function run() {
  fs.mkdirSync(output, {recursive:true});
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH});
  const page = await browser.newPage({viewport:{width:1440,height:960}, reducedMotion:"reduce"});
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(base);
  await check("T-01","navigation","Chrome",async()=>{
    assert.equal((await page.locator("h1").innerText()).replace(/\s+/g," "),"Serdar Dundar");
    assert.match(await page.locator("#profile").innerText(),/КБТУ/);
    assert.match(await page.locator("#profile").innerText(),/2024.*2028/);
    return "Verified H1, university and 2024–2028.";
  });
  await check("T-02","navigation","Chrome",async()=>{
    await page.locator('nav a[href="#studies"]').click();
    assert.equal(new URL(page.url()).hash,"#studies");
    const summary = page.locator("#course-java summary");
    await summary.focus(); await page.keyboard.press("Enter");
    assert(await page.locator("#course-java p").isVisible());
    return "Course anchor reached; Enter opened the Java scope.";
  });
  await check("T-03","forms","Chrome",async()=>{
    await page.locator("#query").fill("PYTHON");
    assert.equal(await page.locator(".courses details:visible").count(),1);
    assert(await page.locator("#course-django").isVisible());
    return "One Django result matched a term in its description.";
  });
  await check("T-04","error handling","Chrome",async()=>{
    await page.locator("#query").fill("zzzz"); assert(await page.locator("#empty").isVisible());
    await page.locator("#clear").click();
    assert.equal(await page.locator(".courses details:visible").count(),8);
    assert(await page.locator("#query").evaluate(el=>el===document.activeElement));
    return "Empty message displayed; clear restored eight rows and input focus.";
  });
  await check("T-05","links","Chrome",async()=>{
    for(const file of ["index.html","kk.html","en.html"]) {
      await page.goto(new URL(file,base).href);
      const missing = await page.locator('a[href^="#"]').evaluateAll(links=>links.filter(a=>!document.getElementById(a.hash.slice(1))).length);
      assert.equal(missing,0);
      assert.equal(await page.locator(".contact-link").getAttribute("href"),"https://github.com/Serdarishe");
    }
    return "All internal anchor IDs resolve and the approved GitHub destination matches in three pages.";
  });
  await check("T-06","language switching","Chrome",async()=>{
    for(const [code,file] of [["ru","index.html"],["kk","kk.html"],["en","en.html"]]) {
      await page.goto(new URL(file,base).href);
      const text = JSON.parse(fs.readFileSync(path.join(root,"design","locales",code+".json"),"utf8"));
      assert.equal(await page.locator("html").getAttribute("lang"),code);
      assert.equal(await page.title(),"Serdar Dundar — "+text.portfolio);
      assert.equal(await page.locator('meta[name="description"]').getAttribute("content"),text.meta);
      assert.equal(await page.locator("#study-title").innerText(),text.courses_heading);
      assert.equal(await page.locator("#query").getAttribute("placeholder"),text.search);
      assert.equal(await page.locator("#empty").textContent(),text.empty);
      assert.deepEqual(await page.locator(".courses summary span:first-child").allTextContents(),["java","django","os","architecture","physics","equations","electrical","ai"].map(id=>text.courses[id].name));
    }
    return "Metadata, course names, headings, search and empty messages match three UTF-8 dictionaries.";
  });
  await check("T-07","language switching","Chrome 390px",async()=>{
    await page.setViewportSize({width:390,height:844});
    await page.goto(new URL("index.html#studies",base).href);
    await page.locator("#course-java summary").click();
    for(const code of ["kk","en"]) {
      await page.locator('.locales a[lang="'+code+'"]').click();
      assert.equal(new URL(page.url()).hash,"#studies");
      assert(await page.locator("#course-java").evaluate(el=>el.open));
      const covered = await page.evaluate(()=>document.getElementById("study-title").getBoundingClientRect().top < document.querySelector(".mast").getBoundingClientRect().bottom);
      assert.equal(covered,false);
    }
    return "RU → KK → EN retained #studies, expanded Java and visible heading.";
  });
  await check("T-08","responsive layout","Chrome",async()=>{
    for(const width of [375,768,1024,1440]){
      await page.setViewportSize({width,height:900});
      for(const file of ["index.html","kk.html","en.html"]){
        await page.goto(new URL(file,base).href);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+" "+file);
        const previews=page.locator(".project-preview img");
        assert.equal(await previews.count(),2);
        assert((await previews.first().boundingBox()).width>120);
      }
    }
    return "All 12 viewport/locale combinations fit; project previews remain readable.";
  });
  await check("T-09","accessibility","Chrome",async()=>{
    await page.goto(base); await page.keyboard.press("Tab");
    assert(await page.locator(".skip").evaluate(el=>el===document.activeElement));
    await page.keyboard.press("Enter"); assert.equal(new URL(page.url()).hash,"#overview");
    assert.equal(await page.locator(".hero-copy").evaluate(el=>getComputedStyle(el).animationName),"none");
    return "First Tab reached the skip link; Enter navigated; reduced-motion disabled hero animation.";
  });
  await check("T-10","error handling","Chrome, JS disabled",async()=>{
    const fallback=await browser.newPage({javaScriptEnabled:false});
    try {
      await fallback.goto(new URL("kk.html",base).href);
      await fallback.locator("#course-java summary").click();
      assert(await fallback.locator("#course-java p").isVisible());
      assert.equal(await fallback.locator(".search").isVisible(),false);
      assert.equal(await fallback.locator(".chips li").count(),4);
      assert.equal(await fallback.locator(".contact-link").getAttribute("href"),"https://github.com/Serdarishe");
      return "Kazakh content, native Java disclosure, languages and contact available with JS off.";
    } finally {await fallback.close();}
  });
  await check("T-11","links","Chrome request client",async()=>{
    let bytes=0;
    for(const file of ["index.html","style.css","app.js","presentation.js","theme.js","mark.svg","portrait.webp","folva-preview.webp","projecthub-preview.webp","onest-regular.ttf","onest-bold.ttf"]){
      const res=await page.request.get(new URL(file,base).href); assert.equal(res.status(),200);
      bytes+=(await res.body()).length;
    }
    assert(bytes<500000); return "Eleven files returned 200. Total "+bytes+" bytes.";
  });
  await check("T-12","browser compatibility","WebKit",async()=>{
    const second=await webkit.launch();
    try {
      const view=await second.newPage(); await view.goto(new URL("kk.html",base).href);
      await view.locator("#query").fill("Django");
      assert.equal(await view.locator(".courses details:visible").count(),1);
      await view.locator(".locales a[lang=en]").click();
      assert.equal(await view.locator("html").getAttribute("lang"),"en");
      return "WebKit "+second.version()+" filtered Kazakh coursework and navigated to English.";
    } finally {await second.close();}
  });
  await check("T-13","forms","Chrome",async()=>{
    await page.goto(base); await page.waitForLoadState("networkidle"); const requests=[];page.on("request",req=>requests.push(req.url()));
    await page.locator("#query").fill("<b>"); assert(await page.locator("#empty").isVisible());
    assert.equal(requests.length,0); assert.equal(errors.length,0);
    return "Search produced zero requests or runtime exceptions. Input remained plain text.";
  });
  if(process.env.AXE_PATH) await check("T-14","accessibility","axe-core 4.10.3 / Chrome",async()=>{
    for(const file of ["index.html","kk.html","en.html"]){
      await page.goto(new URL(file,base).href); await page.addScriptTag({path:process.env.AXE_PATH});
      const audit=await page.evaluate(async()=>await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}}));
      fs.writeFileSync(path.join(output,"axe-"+file+".json"),JSON.stringify({engine:audit.testEngine,violations:audit.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)})),passes:audit.passes.length,incomplete:audit.incomplete.map(v=>v.id)},null,2));
      assert.deepEqual(audit.violations.map(v=>v.id),[],file);
    }
    return "All three locales returned zero WCAG A/AA violations in the automated scan.";
  });
  await check("T-15","navigation","Chrome 1440px",async()=>{
    await page.setViewportSize({width:1440,height:900}); await page.goto(base);
    await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
    await page.waitForFunction(()=>document.querySelector(".locales a").hash==="#contact");
    await page.locator(".locales a[lang=kk]").click();
    assert.equal(new URL(page.url()).hash,"#contact");
    return "Locale switch at the bottom of the page retained the contact section.";
  });
  for(const [file,width,name] of [["index.html",1440,"desktop"],["kk.html",390,"mobile"]]){
    await page.setViewportSize({width,height:width===390?844:960}); await page.goto(new URL(file,base).href);
    await page.screenshot({path:path.join(output,name+".png")});
  }
  await browser.close();
  fs.writeFileSync(path.join(output,"browser-results.json"),JSON.stringify(results,null,2)+"\n");
  for(const row of results) console.log(row.result,row.id,row.observed);
  if(results.some(row=>row.result==="FAIL")) process.exitCode=1;
}
run().catch(err=>{console.error(err.message);process.exitCode=1;});
