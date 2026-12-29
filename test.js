const fs=require('fs');const vm=require('vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');const readme=fs.readFileSync(__dirname+'/README.md','utf8');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL',m)}};
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m+' got '+JSON.stringify(a));
["Xgo 3D Exercise Guide","v1000.0","A$20/month","Joel Garland","Honest limits","No cloud","Ask first","moelzy merges","All Rights Reserved","localStorage","Guide","step by step","Preview before going live","Export .txt","Export JSON","Front view","Side view","rest timer","workout builder","Common mistakes","Form cues"].forEach(p=>ok(html.includes(p)||readme.includes(p),'includes '+p));
['LICENSE','CODEOWNERS','CONTRIBUTING.md','BRANCH-PROTECTION.md','CODE_OF_CONDUCT.md','README.md','index.html','test.js','icon.webp'].forEach(f=>ok(fs.existsSync(__dirname+'/'+f),'exists '+f));
ok(html.includes('<!DOCTYPE html>'),'doctype');ok(html.includes('lang="en-AU"'),'lang en-AU');
ok(html.includes('name="viewport"'),'viewport');ok(html.includes('class="rail"'),'left rail');
ok((html.match(/<section/g)||[]).length>=5,'at least 5 sections');
ok((html.match(/data-go=/g)||[]).length>=5,'rail buttons wired');
ok(!html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'').includes('http://')&&!html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'').includes('https://'),'no external links except Stripe/PayPal subscription');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(!/<script src=/.test(html),'no external scripts');
ok(!/<link (?![^>]*href="data:)/.test(html),'no external styles (embedded icon favicon allowed)');
ok(!/fetch\(|XMLHttpRequest|WebSocket/.test(html),'no network calls in page');
ok(html.includes('localStorage'),'local storage');ok(html.includes('aria-label'),'aria labels');
ok(html.includes('aria-pressed'),'aria pressed toggles');
ok(html.includes('prefers-reduced-motion'),'reduced motion');ok(html.includes('@media(max-width:520px)'),'phone width');
ok(html.includes('font-size:15.5px'),'smaller clearer font 15.5px');ok(html.includes('font-size:15px'),'phone font 15px');
ok(html.includes('line-height:1.55'),'line height 1.55');ok(html.includes('font-weight:500'),'font weight 500');
ok(html.includes('xgo-watermark'),'watermark');ok(html.includes('data:image/webp;base64,'),'embedded icon data URI');
ok((html.match(/data:image\/webp;base64,/g)||[]).length>=2,'icon embedded favicon + watermark');
ok(html.includes('rel="icon"'),'favicon embedded');ok(html.includes('AI-generated illustration'),'AI-generated illustration label');
ok(html.includes('xgo-diagram'),'diagram');ok(html.includes('How it works — picture guide'),'picture guide');
['Pick exercise','Watch figure','Plan sets','Log it','Honest caption'].forEach(p=>ok(html.includes(p),'diagram step '+p));
ok((html.match(/marker-end/g)||[]).length>=3,'diagram arrows');
// Honest health limits
ok(html.includes('not medical')||html.includes('not medical advice'),'not medical advice stated');
ok(html.includes('physiotherapy advice'),'not physio advice stated');
ok(/stop if (you feel )?pain/i.test(html),'stop if pain stated');
ok(html.includes('see a doctor or physiotherapist')||html.includes('See a doctor or physiotherapist'),'see professional stated');
ok(html.includes('not a real 3D body scan'),'not a body scan stated');
ok(html.includes('motion capture'),'motion capture limit stated');
ok(html.includes('general fitness education only')||html.includes('General fitness education only'),'education only stated');
ok(!/cure|diagnos(e|is) your|rehabilitat(e|ion) program/i.test(html.replace(/does not diagnose[^<]*/g,'')),'no cure/diagnosis claims');
ok(html.includes('confirm('),'delete uses confirm');
ok(readme.includes('step by step'),'readme steps');ok(readme.includes('Honest limits'),'readme limits');
ok(readme.includes('Preview before going live'),'readme preview gate');
ok(readme.includes('A$20/month')&&readme.includes('Joel Garland'),'readme price/author');
// Every static button id is wired in script
['playBtn','frontBtn','sideBtn','addToWorkoutBtn','logThisBtn','sampleWorkoutBtn','copyWorkoutBtn','exportWorkoutBtn','logWorkoutBtn','workStartBtn','workResetBtn','workLogBtn','restStartBtn','restResetBtn','saveLogBtn','exportTxtBtn','exportJsonBtn','clearLogBtn'].forEach(id=>{
  ok(html.includes('id="'+id+'"'),'button exists '+id);
  ok(html.includes("$('"+id+"').addEventListener"),'button wired '+id);
});
['scrub','speedSel','levelSel','daysSel','restCustom','logDate','logExercise','logSets','logReps','logMinutes','logEffort','logNote','importFile','figure','exGrid','exDetail','planTable','workoutList','logList'].forEach(id=>ok(html.includes('id="'+id+'"'),'field exists '+id));
ok((html.match(/restPreset/g)||[]).length>=4,'rest presets present');
// Inline script parses; run pure logic between markers
const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
new vm.Script(script);ok(true,'inline script parses');
const logic=script.match(/\/\*LOGIC-START\*\/([\s\S]*?)\/\*LOGIC-END\*\//)[1];
const ctx={};vm.createContext(ctx);vm.runInContext(logic,ctx);
eq(ctx.EXERCISES.length,6,'six exercises');
eq(ctx.EXERCISES.map(e=>e.id),['squat','pushup','plank','lunge','bridge','calf'],'exercise ids');
ctx.EXERCISES.forEach(ex=>{
  ok(ex.steps.length>=4,ex.id+' steps');ok(ex.cues.length>=3,ex.id+' cues');
  ok(ex.mistakes.length>=3,ex.id+' mistakes');ok(ex.muscles.length>=3,ex.id+' muscles');
  ok(ex.easier.length>20&&ex.harder.length>20,ex.id+' easier/harder');
  ok(ex.defaultSets>0&&ex.defaultReps>0,ex.id+' defaults');
  ['side','front'].forEach(view=>{
    [0,0.25,0.5,0.75].forEach(ph=>{
      const p=ctx.poseAt(ex.id,view,ph);
      ok(ctx.JOINTS.every(j=>p[j]&&isFinite(p[j][0])&&isFinite(p[j][1])&&p[j][0]>=-10&&p[j][0]<=330&&p[j][1]>=-10&&p[j][1]<=300),ex.id+' '+view+' pose finite/in-frame @'+ph);
    });
  });
  // start and end poses differ (movement exists)
  const a=ctx.poseAt(ex.id,'side',0),b=ctx.poseAt(ex.id,'side',0.5);
  ok(ctx.JOINTS.some(j=>Math.abs(a[j][0]-b[j][0])+Math.abs(a[j][1]-b[j][1])>4),ex.id+' side movement');
  const c=ctx.poseAt(ex.id,'front',0),d=ctx.poseAt(ex.id,'front',0.5);
  ok(ctx.JOINTS.some(j=>Math.abs(c[j][0]-d[j][0])+Math.abs(c[j][1]-d[j][1])>4),ex.id+' front movement');
});
eq(ctx.exerciseById('nope'),null,'unknown exercise null');
eq(ctx.clampInt(99,1,20,3),20,'clampInt max');eq(ctx.clampInt(-5,1,20,3),1,'clampInt min');
eq(ctx.clampInt('x',1,20,3),3,'clampInt fallback');eq(ctx.clampRest(2),5,'rest min');eq(ctx.clampRest(9999),900,'rest max');
eq(ctx.planFor('steady').length,6,'plan six rows');
eq(ctx.planRow(ctx.exerciseById('squat'),'steady'),{id:'squat',name:'Squat',sets:3,target:10,unit:'reps',rest:60},'steady squat row');
eq(ctx.planRow(ctx.exerciseById('plank'),'beginner').target,21,'beginner plank seconds');
ok(ctx.planRow(ctx.exerciseById('squat'),'strong').sets>ctx.planRow(ctx.exerciseById('squat'),'beginner').sets,'strong more sets');
ok(ctx.estimateMinutes(ctx.planFor('strong'))>ctx.estimateMinutes(ctx.planFor('beginner')),'strong takes longer');
eq(ctx.buildWorkout(['squat','squat','nope','plank'],'steady').map(r=>r.id),['squat','plank'],'buildWorkout dedupe/filter');
eq(ctx.buildWorkout(null,'steady'),[],'buildWorkout null');
eq(ctx.sampleWorkoutIds().length,4,'sample workout 4');
eq(ctx.formatClock(0),'00:00','clock 0');eq(ctx.formatClock(65),'01:05','clock 65');eq(ctx.formatClock(3661),'1:01:01','clock hours');eq(ctx.formatClock(-5),'00:00','clock negative');
eq(ctx.pingPong(0),0,'pingpong 0');eq(ctx.pingPong(0.5),1,'pingpong mid');eq(ctx.pingPong(1),0,'pingpong wrap');
eq(ctx.easeInOut(0),0,'ease 0');eq(ctx.easeInOut(1),1,'ease 1');eq(ctx.easeInOut(0.5),0.5,'ease mid');
eq(ctx.phaseLabelFor(ctx.exerciseById('squat'),0.1),'Lower','phase lower');
eq(ctx.phaseLabelFor(ctx.exerciseById('bridge'),0.1),'Lift','phase lift');
eq(ctx.cleanLogEntry({exerciseId:'nope'}),null,'cleanLogEntry bad exercise');
eq(ctx.cleanLogEntry(null),null,'cleanLogEntry null');
const e1=ctx.cleanLogEntry({id:'a',date:'2026-12-28',exerciseId:'squat',sets:99,reps:10,effort:99,note:' hi '});
eq(e1.sets,20,'log sets clamped');eq(e1.effort,10,'log effort clamped');eq(e1.note,'hi','log note trimmed');
eq(ctx.cleanLog('nope'),[],'cleanLog non-array');
eq(ctx.cleanLog([{id:'a',exerciseId:'squat'},{id:'a',exerciseId:'plank'},{exerciseId:'calf'}]).length,2,'cleanLog dedupe');
const entries=[{id:'1',date:'2026-12-27',exerciseId:'squat',sets:3,reps:10,minutes:20,effort:6},
{id:'2',date:'2026-12-28',exerciseId:'plank',sets:3,reps:30,minutes:0,effort:7}];
eq(ctx.sortLog(entries).map(e=>e.id),['2','1'],'sortLog newest first');
const st=ctx.logStats(entries);eq(st.entries,2,'stats entries');eq(st.sets,6,'stats sets');
eq(st.reps,120,'stats reps');eq(st.minutes,20,'stats minutes');eq(st.byExercise.squat,1,'stats by exercise');
ok(ctx.logToText(entries).includes('Squat'),'logToText name');
ok(ctx.logToText(entries).includes('3 sets × 30 seconds'),'logToText plank seconds');
ok(ctx.workoutToText(ctx.buildWorkout(['squat'],'steady'),'steady').includes('Stop if pain'),'workoutToText safety');
ok(ctx.workoutToText(ctx.buildWorkout(['squat'],'steady'),'steady').includes('not medical'),'workoutToText honest');
const ws=ctx.weeklySummary('steady',3);eq(ws.days,3,'weekly days');eq(ws.minutesPerWeek,ws.minutesPerSession*3,'weekly minutes scale');
// Generated checks: clock + plan scaling
for(let n=0;n<20;n++){eq(ctx.formatClock(n*60),(n<10?'0':'')+n+':00','clock minutes '+n)}
for(let d=1;d<=7;d++){eq(ctx.weeklySummary('beginner',d).minutesPerWeek,ctx.weeklySummary('beginner',1).minutesPerSession*d,'weekly scale '+d)}
for(let i=0;i<12;i++){eq(ctx.clampRest(i*100),Math.max(5,Math.min(900,i*100)),'clampRest gen '+i)}
console.log('Xgo 3D Exercise Guide: '+pass+'/'+(pass+fail)+' tests passed');process.exit(fail?1:0);
