/* Carundy m447 diagnostic probe. Local-only: no network requests, no project data capture. */
(()=>{
 'use strict';
 const enabled=new URLSearchParams(location.search).get('carundy_diag')==='1';
 if(!enabled)return;
 const started=performance.now(),events=[],stats={renderCount:0,renderTotal:0,renderMax:0,renderSlow:0,drawCount:0,drawTotal:0,drawMax:0,longTasks:0};
 const stamp=()=>Math.round(performance.now()-started);
 const add=(kind,detail='')=>{events.push({ms:stamp(),kind,detail:String(detail).slice(0,260)});if(events.length>180)events.shift()};
 const mem=()=>{const m=performance.memory;return m?{usedMB:Math.round(m.usedJSHeapSize/1048576),totalMB:Math.round(m.totalJSHeapSize/1048576),limitMB:Math.round(m.jsHeapSizeLimit/1048576)}:null};
 add('diagnostic-start','m447 probe active; no project content is recorded');
 for(const n of ['visibilitychange','pagehide','pageshow','focus','blur','freeze','resume','resize','orientationchange']){
  addEventListener(n,()=>add(n,n==='visibilitychange'?(document.hidden?'hidden':'visible'):'event'),{passive:true});
 }
 addEventListener('error',e=>add('window-error',(e.message||'error')+' @ '+(e.filename||'')+':'+(e.lineno||'')));
 addEventListener('unhandledrejection',e=>add('unhandled-rejection',e.reason&&e.reason.message||e.reason||'unknown'));
 const cv=document.querySelector('#cv');
 if(cv){for(const n of ['contextlost','contextrestored','webglcontextlost','webglcontextrestored'])cv.addEventListener(n,e=>add('canvas-'+n,'defaultPrevented='+e.defaultPrevented));}
 if('PerformanceObserver'in window){try{new PerformanceObserver(list=>{for(const e of list.getEntries()){stats.longTasks++;add('long-task',Math.round(e.duration)+'ms')}}).observe({type:'longtask',buffered:true})}catch(e){add('longtask-observer-unavailable',e.message)}}
 const wrap=(name,key)=>{try{const old=window[name];if(typeof old!=='function')return;window[name]=function(...args){const t=performance.now();try{return old.apply(this,args)}catch(e){add(key+'-throw',e&&e.stack||e);throw e}finally{const d=performance.now()-t;stats[key+'Count']++;stats[key+'Total']+=d;stats[key+'Max']=Math.max(stats[key+'Max'],d);if(d>50){if(key==='render')stats.renderSlow++;add(key+'-slow',d.toFixed(1)+'ms')}}};add('instrumented',name)}catch(e){add('instrumentation-failed',name+': '+e.message)}};
 wrap('render','render');wrap('drawAll','draw');
 const style='position:fixed;z-index:2147483647;right:10px;bottom:12px;border:0;border-radius:999px;padding:10px 13px;background:#152536;color:#fff;font:600 12px system-ui;box-shadow:0 2px 12px #0005';
 const btn=document.createElement('button');btn.textContent='DIAG';btn.setAttribute('aria-label','Open Carundy diagnostic report');btn.style.cssText=style;
 const panel=document.createElement('div');panel.hidden=true;panel.style.cssText='position:fixed;z-index:2147483647;inset:8% 4%;background:#101820;color:#f5f7fa;border:1px solid #789;border-radius:14px;padding:14px;display:none;flex-direction:column;gap:10px;font:13px system-ui;box-shadow:0 8px 35px #0009';
 panel.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b>Carundy diagnostic report</b><button id="cd-close" style="padding:7px 12px">Close</button></div><div id="cd-summary" style="font-size:12px;line-height:1.5"></div><textarea id="cd-report" readonly style="flex:1;min-height:120px;width:100%;box-sizing:border-box;background:#071018;color:#d9f0ff;border:1px solid #456;border-radius:8px;padding:9px;font:11px monospace"></textarea><button id="cd-copy" style="padding:12px;border:0;border-radius:8px;background:#65c7b5;color:#102027;font-weight:700">Copy diagnostic report</button><div style="font-size:11px;opacity:.8">Report stays on this phone until you choose to copy it. It does not include images or project contents.</div>';
 document.documentElement.append(btn,panel);
 const report=()=>({app:'Carundy m447 diagnostic probe',urlMode:'carundy_diag=1',userAgent:navigator.userAgent,deviceMemoryGB:navigator.deviceMemory||'not exposed',hardwareConcurrency:navigator.hardwareConcurrency||'not exposed',viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio},canvas:cv?{width:cv.width,height:cv.height,cssWidth:Math.round(cv.getBoundingClientRect().width),cssHeight:Math.round(cv.getBoundingClientRect().height)}:null,jsHeap:mem(),stats,events});
 const update=()=>{const r=report();panel.querySelector('#cd-summary').textContent='Events: '+events.length+' | Render calls: '+stats.renderCount+' | Slow renders (>50ms): '+stats.renderSlow+' | Long tasks: '+stats.longTasks+' | JS heap: '+(r.jsHeap?r.jsHeap.usedMB+' MB':'not exposed');panel.querySelector('#cd-report').value=JSON.stringify(r,null,2)};
 btn.addEventListener('click',()=>{update();panel.hidden=false;panel.style.display='flex'});
 panel.querySelector('#cd-close').addEventListener('click',()=>{panel.hidden=true;panel.style.display='none'});
 panel.querySelector('#cd-copy').addEventListener('click',async()=>{update();const ta=panel.querySelector('#cd-report');try{await navigator.clipboard.writeText(ta.value);panel.querySelector('#cd-copy').textContent='Copied — paste it back here'}catch(e){ta.focus();ta.select();try{document.execCommand('copy');panel.querySelector('#cd-copy').textContent='Copy attempted — paste it back here'}catch(_){panel.querySelector('#cd-copy').textContent='Select and copy the report above'}}});
 addEventListener('pagehide',()=>{try{sessionStorage.setItem('carundy_diag_last',JSON.stringify(report()))}catch(e){}});
})();
