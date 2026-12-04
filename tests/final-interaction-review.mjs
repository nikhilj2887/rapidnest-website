import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(process.cwd() + '/package.json');
const WebSocket = require('next/dist/compiled/ws');
const baseUrl = process.env.TEST_BASE_URL || 'http://127.0.0.1:3100';
const pages = await (await fetch(`${process.env.CHROME_DEBUG_URL || 'http://127.0.0.1:9237'}/json/list`)).json();
const page = pages.find(p => p.type === 'page');
if (!page) throw new Error('No temporary browser page');
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.once('open', resolve); socket.once('error', reject); });
let id = 0;
const pending = new Map();
const consoleErrors = [];
socket.on('message', raw => {
 const message = JSON.parse(raw);
 if (message.id && pending.has(message.id)) { const {resolve,reject,timer} = pending.get(message.id); clearTimeout(timer); pending.delete(message.id); if (message.error) reject(message.error); else resolve(message.result); }
 if (message.method === 'Runtime.exceptionThrown') consoleErrors.push(message.params.exceptionDetails.text);
 if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') consoleErrors.push(message.params.args.map(arg=>arg.value ?? arg.description ?? arg.type).join(' '));
});
function send(method, params = {}) { return new Promise((resolve, reject) => { const requestId = ++id; const timer = setTimeout(() => {pending.delete(requestId); reject(new Error(method+' timed out'));}, 20000); pending.set(requestId,{resolve,reject,timer}); socket.send(JSON.stringify({id:requestId,method,params})); }); }
async function evaluate(expression) { const result = await send('Runtime.evaluate', {expression, returnByValue:true, awaitPromise:true}); if(result.exceptionDetails)throw new Error(JSON.stringify(result.exceptionDetails)); return result.result.value; }
const out = process.env.QA_OUTPUT_DIR || process.cwd() + '/docs/animation-loop-review';
const recording = process.env.QA_RECORD_DIR;
fs.mkdirSync(out, { recursive: true });
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function until(expression, timeout = 10000) {
 const deadline = Date.now() + timeout;
 while (Date.now() < deadline) {
  const value = await evaluate(expression);
  if (value) return value;
  await sleep(35);
 }
 throw Error('Timed out waiting for ' + expression);
}

async function capture(width, second) {
 const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false, optimizeForSpeed: true });
 fs.writeFileSync(out + '/hero-' + width + '-' + second + 's.png', Buffer.from(data, 'base64'));
}

async function clickAt(selector, mobile) {
 const point = await evaluate(`(() => { const rect = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();
  return {x: rect.left + rect.width / 2, y: rect.top + rect.height / 2}; })()`);
 if (mobile) {
  await send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [point]});
  await send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
 } else {
  await send('Input.dispatchMouseEvent', {type: 'mousePressed', button: 'left', clickCount: 1, ...point});
  await send('Input.dispatchMouseEvent', {type: 'mouseReleased', button: 'left', clickCount: 1, ...point});
 }
}

const demoTime = "document.querySelector('.demo-overview')?.getAnimations().find(a => a.animationName === 'demo-show-overview')?.currentTime";
const carouselTime = "document.querySelector('.logo-track')?.getAnimations().find(a => a.animationName === 'logo-scroll')?.currentTime";
const results = [];
let instrumentationId;
let recordingStart;
let lastFrameTime = 0;

socket.on('message', raw => {
 const event = JSON.parse(raw);
 if (event.method !== 'Page.screencastFrame') return;
 const { sessionId, data } = event.params;
 send('Page.screencastFrameAck', { sessionId }).catch(() => {});
 if (!recordingStart) return;
 const elapsed = Date.now() - recordingStart;
 if (elapsed < 0 || elapsed > 25000 || elapsed - lastFrameTime < 125) return;
 lastFrameTime = elapsed;
 fs.writeFileSync(recording + '/' + String(elapsed).padStart(5, '0') + '.jpg', Buffer.from(data, 'base64'));
});

try {
 await send('Page.enable');
 await send('Runtime.enable');
 await send('Network.enable');
 await send('Page.bringToFront');
 await send('Network.setBlockedURLs', {urls: ['*googletagmanager.com*', '*google-analytics.com*', '*emailjs.com*']});
 ({identifier: instrumentationId} = await send('Page.addScriptToEvaluateOnNewDocument', {source: `
  window.motionShifts = [];
  window.motionEvents = [];
  new PerformanceObserver(list => list.getEntries().forEach(entry => {
   if (!entry.hadRecentInput) motionShifts.push(entry.value);
  })).observe({type: 'layout-shift', buffered: true});
  document.addEventListener('animationend', event => motionEvents.push(event.animationName), true);
 `}));

 for (const width of [1440, 390]) {
  const mobile = width === 390;
  await send('Emulation.setDeviceMetricsOverride', {width, height: mobile ? 1180 : 900, deviceScaleFactor: 1, mobile});
  await send('Emulation.setTouchEmulationEnabled', {enabled: mobile});
  await send('Emulation.setEmulatedMedia', {features: []});
  if (!mobile && recording) {
   fs.mkdirSync(recording, {recursive: true});
   await send('Page.startScreencast', {format: 'jpeg', quality: 78, maxWidth: 1200, maxHeight: 750});
  }

  const url = baseUrl + '/?motion-review=' + width;
  await send('Page.navigate', {url});
  const start = await until(`location.href === ${JSON.stringify(url)} && (${demoTime} ?? -1) >= 0 && [${demoTime}]`);
  if (!mobile && recording) recordingStart = Date.now() - start[0];
  const samples = [];
  for (const second of [0, 3, 6, 9, 12, 20, 34]) {
   await until(`(${demoTime} ?? -1) >= ${second * 1000}`, 22000);
   const sample = await evaluate(`(() => {
    const panels = [...document.querySelectorAll('.demo-views > div')];
    const visible = panels.reduce((a,b) => +getComputedStyle(a).opacity > +getComputedStyle(b).opacity ? a : b);
    const card = document.querySelector('.demo-overview .task-card');
    return {
     time: ${demoTime},
     view: visible.className,
     taskOffset: new DOMMatrix(getComputedStyle(card).transform).m41,
     pulse: getComputedStyle(document.querySelector('.hero-system-map'), '::after').animationPlayState,
     overflow: document.documentElement.scrollWidth > innerWidth
    };
   })()`);
   samples.push({second, ...sample});
   if (second <= 20) await capture(width, second);
  }
  if (recordingStart) {
   await send('Page.stopScreencast');
   recordingStart = undefined;
  }
  const cls = await evaluate('motionShifts.reduce((sum, shift) => sum + shift, 0)');
  if (cls > .025 || samples.some(sample => sample.overflow || sample.pulse !== 'running') ||
      new Set(samples.map(sample => sample.view)).size !== 3 ||
      samples[1].taskOffset < 50 || samples.at(-1).taskOffset < 50) {
   throw Error('Hero demo did not progress across the timeline: ' + JSON.stringify({width, cls, samples}));
  }

  await evaluate("document.querySelector('.logo-viewport').scrollIntoView({behavior:'instant',block:'center'})");
  await until("document.querySelector('#clients').dataset.motionVisible === 'true'");
  const carouselStart = await evaluate(carouselTime);
  await until(`${carouselTime} > ${carouselStart + 100}`);
  if (!mobile) {
   const point = await evaluate("(() => { const r = document.querySelector('.logo-viewport').getBoundingClientRect(); return {x: r.left + 30, y: r.top + 30} })()");
   await send('Input.dispatchMouseEvent', {type:'mouseMoved', ...point});
   await until("getComputedStyle(document.querySelector('.logo-track')).animationPlayState === 'paused'");
   await send('Input.dispatchMouseEvent', {type:'mouseMoved', x: 1, y: 1});
  }
  await evaluate("document.querySelector('.carousel-original a').focus()");
  await until("getComputedStyle(document.querySelector('.logo-track')).animationPlayState === 'paused' && getComputedStyle(document.querySelector('.carousel-copy')).display === 'none'");
  await evaluate("document.activeElement.blur()");

  async function keyboard(key, code, windowsVirtualKeyCode, text) {
   await send('Input.dispatchKeyEvent', {type:'keyDown', key, code, windowsVirtualKeyCode, ...(text ? {text} : {})});
   await send('Input.dispatchKeyEvent', {type:'keyUp', key, code, windowsVirtualKeyCode});
  }
  await evaluate(`document.querySelector('a[href="#main-content"]').focus()`);
  await keyboard('Tab', 'Tab', 9);
  await until("document.activeElement.getAttribute('href') === '#animation-preferences'");
  await keyboard('Enter', 'Enter', 13, '\r');
  await until("location.hash==='#animation-preferences' && document.activeElement.id==='animation-preferences'");
  await evaluate("document.querySelector('#animation-preferences').scrollIntoView({behavior:'instant',block:'center'})");
  if (mobile) await clickAt('#animation-preferences', true);
  else await keyboard('Enter', 'Enter', 13, '\r');
  await until("document.documentElement.hasAttribute('data-motion-paused')");
  if (!await evaluate("localStorage.getItem('rapidnest-animation-preference') === 'paused'")) throw Error('Animation preference missing from storage');

  const loops = [
   ['.demo-overview', 'demo-show-overview', '.hero'],
   ['.logo-track', 'logo-scroll', '.logo-viewport'],
   ['.service-preview[data-flow="operations"]', 'transfer-record'],
   ['.ai-path', 'process-document'],
   ['.service-preview[data-flow="retention"]', 'validate-policy'],
   ['.solution-flow', 'transfer-record'],
   ['#methodology .process', 'deliver-progress'],
  ];
  async function verifyLoops(state) {
   for (const [selector, name, scrollTarget = selector] of loops) {
    await evaluate(`document.querySelector(${JSON.stringify(scrollTarget)}).scrollIntoView({behavior:'instant',block:'center'})`);
    const clock = `document.querySelector(${JSON.stringify(selector)}).getAnimations().find(a=>a.animationName===${JSON.stringify(name)})`;
    await until(`(${clock})?.playState===${JSON.stringify(state)} && !(${clock}).pending`);
    const first = await evaluate(`(${clock}).currentTime`);
    await sleep(160);
    const second = await evaluate(`(${clock}).currentTime`);
    if (state==='paused' ? Math.abs(second-first)>.5 : second-first<50) throw Error(name+' failed '+state+' '+JSON.stringify({first,second}));
   }
  }
  await verifyLoops('paused');
  await send('Page.reload');
  await until("document.readyState==='complete' && document.documentElement.hasAttribute('data-motion-paused') && document.querySelector('#animation-preferences').textContent.includes('Resume')");
  await evaluate("document.querySelector('#animation-preferences').scrollIntoView({behavior:'instant',block:'center'})");
  await clickAt('#animation-preferences', mobile);
  await evaluate("document.activeElement.blur()");
  await until("!document.documentElement.hasAttribute('data-motion-paused')");
  if (!mobile) await send('Input.dispatchMouseEvent', {type:'mouseMoved', x:1, y:1});
  await verifyLoops('running');
  if (await evaluate("document.querySelectorAll('#animation-preferences').length!==1 || !!document.querySelector('.motion-toggle')")) throw Error('Unexpected section motion controls');
  const supportingMotion = {globalPause:true, persisted:true, keyboardShortcut:true};
  results.push({width, cls, samples, supportingMotion});
  console.log('PASS timed hero views at ' + width + 'px, card travel after 34s, pause, carousel, and delivery and service motion');
 }

 await send('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'reduce'}]});
 await send('Page.navigate', {url: baseUrl + '/?motion-review=reduced'});
 await until("location.search === '?motion-review=reduced' && !!document.querySelector('.demo-overview')");
 const reduced = await evaluate(`({
  running: document.getAnimations().filter(a => a.playState === 'running').length,
  board: getComputedStyle(document.querySelector('.demo-overview')).opacity,
  workflow: getComputedStyle(document.querySelector('.demo-workflow')).display,
  copy: getComputedStyle(document.querySelector('.carousel-copy')).display,
  scroll: getComputedStyle(document.querySelector('.logo-viewport')).overflowX
 })`);
 await until("document.querySelector('#animation-preferences').getAttribute('aria-disabled')==='true'");
 if (reduced.running || reduced.board !== '1' || reduced.workflow !== 'none' ||
     reduced.copy !== 'none' || reduced.scroll !== 'auto') throw Error('Reduced-motion fallback ' + JSON.stringify(reduced));
 fs.writeFileSync(out + '/motion-results.json', JSON.stringify({results, reduced, consoleErrors}, null, 2) + '\n');
 if (consoleErrors.length) throw Error(consoleErrors.join('\n'));
 console.log('PASS reduced-motion workspace and accessible static logo strip');
} finally {
 if (recordingStart) await send('Page.stopScreencast').catch(() => {});
 await send('Emulation.setEmulatedMedia', {features: []}).catch(() => {});
 await send('Emulation.setTouchEmulationEnabled', {enabled: false}).catch(() => {});
 if (instrumentationId) await send('Page.removeScriptToEvaluateOnNewDocument', {identifier: instrumentationId}).catch(() => {});
 socket.close();
}
