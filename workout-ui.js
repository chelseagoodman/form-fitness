// FORM v1.6: spaced workout cards, autosaved drafts and completed-set tracking.
// Existing completed sessions, routines and backup schema are unchanged.
(function(){
const DRAFT_KEY='form-active-workout-v1';
let openCards=new Set([0]);
let done=[];
function persist(){
 if(!sessionDraft)return;
 try{localStorage.setItem(DRAFT_KEY,JSON.stringify({draft:sessionDraft,done}));}catch(e){console.warn('Could not save workout draft',e)}
}
function clearDraft(){localStorage.removeItem(DRAFT_KEY);done=[];sessionDraft=null}
function safeText(s){return esc(s)}
function exerciseGroups(){
 const groups=[];
 for(const s of sessionDraft.sets){
  let g=groups.find(g=>g.name===s.exercise);
  if(!g){g={name:s.exercise,sets:[]};groups.push(g)}
  g.sets.push(s);
 }
 const routine=db.routines.find(r=>r.id===sessionDraft.routineId);
 groups.forEach(g=>{const e=routine?.exercises?.find(e=>e.name===g.name);g.style=pairOf(g.name)?'superset':'straight';g.superset=pairOf(g.name)||null;g.reps=e?.reps||10;g.notes=e?.notes||sessionDraft.exerciseNotes?.[g.name]||'';});
 return groups;
}
function indexFor(s){return sessionDraft.sets.indexOf(s)}
function exerciseNote(g){return `<label class="tiny muted" style="display:block;margin:8px 0">Note for next time<textarea rows="2" maxlength="300" data-form-exercise-note="${safeText(g.name)}" placeholder="e.g. use bands" style="margin-top:5px">${safeText(g.notes||'')}</textarea></label>`}
function lastSet(name,n){
 const sessions=[...db.sessions].sort((a,b)=>b.date.localeCompare(a.date));
 for(const sess of sessions){const found=sess.sets.find(x=>x.exercise===name&&x.set===n);if(found)return `${found.weight}kg × ${found.reps}`}
 return '—';
}
function bestPerformance(name,requestedType){
 const rows=(db.sessions||[]).flatMap(session=>(Array.isArray(session.sets)?session.sets:[]).filter(set=>String(set.exercise||'').trim().toLowerCase()===String(name||'').trim().toLowerCase()).map(set=>({set,date:String(session.date||'').slice(0,10)})));
 let type=requestedType;
 if(!type){const routine=(db.routines||[]).find(r=>r.id===sessionDraft?.routineId),entry=routine?.exercises?.find(e=>String(e.name||'').trim().toLowerCase()===String(name||'').trim().toLowerCase());type=entry?.activityType||rows.find(x=>x.set.activityType)?.set.activityType;}
 if(!type){try{const meta=JSON.parse(localStorage.getItem('form-v21-exercise-meta')||'{}');type=meta[String(name||'').trim().toLowerCase()]?.type}catch{}}
 if(/\b(barbell|dumbbell|db|trx|cable|seated|bent.?over|inverted|pendlay|meadows|chest.supported|t.bar)\s+rows?\b/i.test(String(name||'')))type='strength';
 if(!type){const nameText=String(name||'');type=/\b(cardio|aerobic|running|run|jogging|jog|sprint|cycling|cycle|biking|swimming|swim|walking|walk|hiking|hike|treadmill|elliptical|cross trainer|stair climber|skipping|jump rope|ski erg|assault bike|spin|zumba|endurance|rower|rowing machine|rowing erg|erg rowing)\b/i.test(nameText)?'cardio':'strength'}
 const dateLabel=date=>{if(!date)return '';const d=new Date(date+'T12:00:00');return Number.isNaN(d.valueOf())?date:d.toLocaleDateString('en-AU',{day:'numeric',month:'short'})};
 if(type==='cardio'){
  const usable=rows.filter(({set})=>Number(set.distanceKm)>0||Number(set.durationMinutes)>0);
  usable.sort((a,b)=>(Number(b.set.distanceKm)||0)-(Number(a.set.distanceKm)||0)||(Number(b.set.durationMinutes)||0)-(Number(a.set.durationMinutes)||0));
  if(!usable.length)return '';
  const {set,date}=usable[0],bits=[];if(Number(set.distanceKm)>0)bits.push(Number(set.distanceKm)+' km');if(Number(set.durationMinutes)>0)bits.push(Number(set.durationMinutes)+' min');
  return 'Best interval: '+bits.join(' · ')+(date?' · '+dateLabel(date):'');
 }
 const usable=rows.map(x=>({...x,weight:Number(x.set.weight)||0,reps:Number(x.set.reps)||0})).filter(x=>x.weight>0&&x.reps>0);
 usable.sort((a,b)=>(b.weight*(1+b.reps/30))-(a.weight*(1+a.reps/30))||b.weight-a.weight||b.reps-a.reps);
 if(!usable.length)return '';
 const x=usable[0];return 'Best so far: '+x.weight+' kg × '+x.reps+(x.date?' · '+dateLabel(x.date):'');
}
window.formBestExercisePerformance=bestPerformance;
// FORM 1.9: Session-local superset pairings, stored with draft and completed session.
function pairOf(name){return sessionDraft?.supersets?.[name]||null}
function nextPairLabel(){const used=new Set(Object.values(sessionDraft.supersets||{}));for(const x of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')if(!used.has(x))return x;return 'Z'}
function formPopulateTargets(){
 if(!sessionDraft)return;
 for(const set of sessionDraft.sets){
  const sessions=[...db.sessions].filter(s=>s.sets?.some(x=>x.exercise===set.exercise)).sort((a,b)=>b.date.localeCompare(a.date));
  const last=sessions[0]?.sets?.find(x=>x.exercise===set.exercise&&x.set===set.set);
  if(!last)continue;
  // Never infer a load from zero: it may represent an unrecorded value.
  if(Number(last.weight)>0)set.weight=Number(last.weight);
  const target=sessionDraft.routineId&&db.routines.find(r=>r.id===sessionDraft.routineId)?.exercises.find(e=>e.name===set.exercise)?.reps;
  const cap=Math.max(Number(target)||10,Number(last.reps)||0)+2;
  set.reps=Math.min(cap,Math.max(1,Number(last.reps)||Number(target)||10)+1);
 }
}
window.formPairExercise=function(index){
 const groups=exerciseGroups(),source=groups[index];if(!source)return;
 const choices=groups.filter(g=>g.name!==source.name).map(g=>g.name);
 if(!choices.length)return alert('Add another exercise to create a superset.');
 $('modalContent').innerHTML=`<h2>Create superset</h2><p class="muted">Pair ${safeText(source.name)} with another exercise. Your completed sets and history remain unchanged.</p><label>Pair with</label><select id="formPairTarget">${choices.map(n=>`<option value="${safeText(n)}">${safeText(n)}</option>`).join('')}</select><div class="actions"><button class="button" onclick="formConfirmPair(${index})">Create superset</button><button class="button secondary" onclick="editSession()">Cancel</button></div>`;
};
window.formConfirmPair=function(index){
 const source=exerciseGroups()[index]?.name,target=$('formPairTarget')?.value;if(!source||!target)return;
 sessionDraft.supersets=sessionDraft.supersets||{};
 const label=nextPairLabel();
 // Remove old pairings for the two exercises; leave unrelated pairs alone.
 const old=new Set([sessionDraft.supersets[source],sessionDraft.supersets[target]].filter(Boolean));
 for(const [n,v] of Object.entries(sessionDraft.supersets))if(old.has(v))delete sessionDraft.supersets[n];
 sessionDraft.supersets[source]=label;sessionDraft.supersets[target]=label;
 if(confirm('Save this superset pairing to the original routine for future workouts? Cancel keeps it in this workout only.')){
  const r=db.routines.find(r=>r.id===sessionDraft.routineId);
  if(r){for(const e of r.exercises){if(e.name===source||e.name===target){e.style='superset';e.supersetGroup=label;}else if(old.has(e.supersetGroup)){e.style='straight';e.supersetGroup=null;}}save();}
 }
 openCards=new Set([0]);persist();editSession();
};
window.formUnpairExercise=function(index){
 const name=exerciseGroups()[index]?.name,label=pairOf(name);if(!label)return;
 for(const [n,v] of Object.entries(sessionDraft.supersets))if(v===label)delete sessionDraft.supersets[n];
 if(confirm('Also unpair these exercises permanently in the saved routine? Cancel changes only this workout.')){
  const r=db.routines.find(r=>r.id===sessionDraft.routineId);
  if(r){for(const e of r.exercises)if(e.supersetGroup===label){e.style='straight';e.supersetGroup=null;}save();}
 }
 openCards=new Set([0]);persist();renderWorkout();
};
// A visual block represents either one exercise or an alternating superset.
// The underlying sets remain unchanged, preserving history and draft compatibility.
function workoutBlocks(groups){
 const used=new Set(),blocks=[];
 groups.forEach((g,i)=>{
  if(used.has(i))return;
  const label=g.superset;
  const members=label?groups.map((x,j)=>({...x,index:j})).filter(x=>x.superset===label):[];
  if(members.length>=2){members.forEach(x=>used.add(x.index));blocks.push({label,members});}
  else {used.add(i);blocks.push({label:null,members:[{...g,index:i}]});}
 });
 return blocks;
}
function setRow(s,name){
 const k=indexFor(s);
 const current=s.rir===null||s.rir===undefined?'':String(s.rir);
 const options=[['','Not rated'],...Array.from({length:6},(_,n)=>[String(n),String(n)])];
 if(current!==''&&!options.some(o=>o[0]===current))options.push([current,current]);
 const rir=`<label class="form-set-rir" style="display:flex;align-items:center;gap:10px;margin:5px 0 12px;font-size:13px;font-weight:600;max-width:260px">RIR (reps left) <select aria-label="${safeText(name)} RIR set ${s.set}" style="flex:1;min-width:100px;min-height:44px;font-size:16px;font-weight:700" onchange="formDraftRIR(${k},this.value)">${options.map(([v,t])=>`<option value="${v}" ${current===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
 return `<div class="workout-set-grid"><span>${s.set}</span><span class="tiny muted">${lastSet(name,s.set)}</span><input aria-label="${safeText(name)} weight set ${s.set}" type="number" min="0" step="0.5" value="${Number(s.weight)||0}" oninput="formDraftValue(${k},'weight',this.value)"><input aria-label="${safeText(name)} reps set ${s.set}" type="number" min="0" step="1" value="${Number(s.reps)||0}" oninput="formDraftValue(${k},'reps',this.value)"><input aria-label="${safeText(name)} complete set ${s.set}" type="checkbox" ${done[k]?'checked':''} onchange="formDraftDone(${k},this.checked)"></div>${rir}`;
}
window.formDraftRIR=function(i,value){
 if(!sessionDraft?.sets?.[i])return;
 sessionDraft.sets[i].rir=value===''?null:Number(value);
 persist();
};
function setHeader(){return '<div class="workout-set-grid workout-set-head"><span>Set</span><span>Previous</span><span>kg</span><span>Reps</span><span>Done</span></div>'}
function exerciseActions(g,index,groups){
 return `<div class="actions" style="margin:10px 0"><button class="button secondary small" onclick="formAddWorkoutSet(${index})">+ Add set</button><button class="button secondary small" onclick="formSwapExercise(${index})">Swap</button><button class="button secondary small" onclick="formPairExercise(${index})">Pair</button>${g.superset?`<button class="button secondary small" onclick="formUnpairExercise(${index})">Unpair</button>`:''}<button class="button secondary small" onclick="formMoveExercise(${index},-1)" ${index===0?'disabled':''}>↑</button><button class="button secondary small" onclick="formMoveExercise(${index},1)" ${index===groups.length-1?'disabled':''}>↓</button><button class="button secondary small" onclick="formRemoveExercise(${index})">Remove</button></div>`;
}
window.formAddWorkoutSet=function(index){
 if(!sessionDraft)return;
 const group=exerciseGroups()[index];
 if(!group)return;
 if(group.sets.length>=12)return alert('A maximum of 12 sets per exercise is supported in one workout.');
 const last=group.sets[group.sets.length-1];
 sessionDraft.sets.push({exercise:group.name,set:group.sets.length+1,reps:Number(last?.reps)||group.reps||10,weight:Number(last?.weight)||0,rir:last?.rir??null});
 done.push(false);
 const blockIndex=workoutBlocks(exerciseGroups()).findIndex(block=>block.members.some(member=>member.index===index));
 if(blockIndex>=0)openCards.add(blockIndex);
 persist();
 renderWorkout();
};
function renderWorkout(){
 if(!sessionDraft)return;
 const groups=exerciseGroups(),blocks=workoutBlocks(groups);
 const total=sessionDraft.sets.length,completed=done.filter(Boolean).length;
 const html=`<h2>${safeText(sessionDraft.name)}</h2><p class="muted tiny">${completed} / ${total} sets completed · Changes saved on this device as you type.</p>
 <div class="progress" style="margin-bottom:16px"><div style="width:${total?100*completed/total:0}%"></div></div>
 ${blocks.map((block,bi)=>{
  if(block.members.length===1){
   const g=block.members[0],i=g.index,best=bestPerformance(g.name,g.sets.some(s=>s.activityType==='cardio')?'cardio':null);
   return `<section class="workout-card"><button type="button" class="workout-card-heading" onclick="formToggleCard(${bi})" aria-expanded="${openCards.has(bi)}"><span><span class="tiny muted">STRAIGHT SETS</span><strong>${i+1}. ${safeText(g.name)}</strong><span class="tiny muted">${g.sets.length} sets · Target ${g.reps} reps</span>${best?`<span class="tiny muted form-best-performance">${safeText(best)}</span>`:''}</span><span>${openCards.has(bi)?'−':'+'}</span></button>${exerciseActions(g,i,groups)}${openCards.has(bi)?exerciseNote(g)+setHeader()+g.sets.map(s=>setRow(s,g.name)).join('')+'<p class="tiny muted">Rest as needed between sets.</p>':''}</section>`;
  }
  const rounds=Math.max(...block.members.map(g=>g.sets.length));
  return `<section class="workout-card"><button type="button" class="workout-card-heading" onclick="formToggleCard(${bi})" aria-expanded="${openCards.has(bi)}"><span><span class="tiny muted">SUPERSET ${safeText(block.label)}</span><strong>${block.members.map(g=>safeText(g.name)).join(' + ')}</strong><span class="tiny muted">${rounds} alternating rounds · ${block.members.length} exercises</span></span><span>${openCards.has(bi)?'−':'+'}</span></button>
  ${openCards.has(bi)?block.members.map(exerciseNote).join('')+Array.from({length:rounds},(_,ri)=>{
   const present=block.members.filter(g=>g.sets[ri]);
   const finished=present.every(g=>done[indexFor(g.sets[ri])]);
   return `<div class="form-round"><div class="row" style="margin:10px 0"><b style="color:#a8e6bc">Round ${ri+1}</b><span class="tiny muted">${finished?'Complete':'Alternate exercises in order'}</span></div>${present.map((g,gi)=>`<div class="form-round-exercise"><div class="row"><strong>${safeText(block.label)}${gi+1} · ${safeText(g.name)}</strong><span class="tiny muted">Set ${g.sets[ri].set}</span></div>${bestPerformance(g.name,g.sets.some(s=>s.activityType==='cardio')?'cardio':null)?`<p class="tiny muted form-best-performance">${safeText(bestPerformance(g.name,g.sets.some(s=>s.activityType==='cardio')?'cardio':null))}</p>`:''}${setHeader()}${setRow(g.sets[ri],g.name)}</div>`).join('')}<p class="tiny muted">${ri<rounds-1?'Rest after this round, then repeat.':'Superset finished after this round.'}</p></div>`;
  }).join(''):'<p class="tiny muted">Expand to log each alternating round.</p>'}
  ${block.members.map(g=>`<div class="form-superset-actions"><span class="tiny muted">${safeText(g.name)}</span>${exerciseActions(g,g.index,groups)}</div>`).join('')}</section>`;
 }).join('')}
 <div class="actions"><button class="button secondary" onclick="formAddDuringWorkout()">+ Add exercise</button><button class="button" onclick="finishSession()">Finish & save</button><button class="button danger" onclick="formDiscardDraft()">Discard draft</button></div>`;
 $('modalContent').innerHTML=html;
 $('modal').dataset.formWorkoutOpen='true';
}
window.formToggleCard=function(i){if(openCards.has(i))openCards.delete(i);else openCards.add(i);renderWorkout()};
window.formDraftValue=function(i,k,v){if(!sessionDraft?.sets[i])return;sessionDraft.sets[i][k]=Math.max(0,Number(v)||0);persist()};
window.formDraftDone=function(i,v){done[i]=!!v;persist();const label=$('modalContent').querySelector('p.muted');if(label)label.textContent=`${done.filter(Boolean).length} / ${sessionDraft.sets.length} sets completed · Changes saved on this device as you type.`};
document.addEventListener('input',function(event){const field=event.target?.closest?.('[data-form-exercise-note]');if(!field||!sessionDraft)return;const name=field.dataset.formExerciseNote,value=field.value.slice(0,300),routine=db.routines.find(r=>r.id===sessionDraft.routineId),entry=routine?.exercises?.find(x=>x.name===name);if(entry){entry.notes=value;save()}else{sessionDraft.exerciseNotes=sessionDraft.exerciseNotes||{};sessionDraft.exerciseNotes[name]=value;persist()}});
window.formKeepDraft=function(){persist();close();render()};
window.formDiscardDraft=function(){if(confirm('Discard the unsaved workout draft? Completed workout history is not affected.')){clearDraft();close();render()}};
const workoutTypes=[['strength','Strength'],['cardio','Cardio'],['mobility','Mobility'],['other','Other activity']];
function workoutTypeForName(name){
 const key=String(name||'').trim().toLowerCase();
 if(/\b(barbell|dumbbell|db|trx|cable|seated|bent.?over|inverted|pendlay|meadows|chest.supported|t.bar)\s+rows?\b/.test(key))return 'strength';
 let saved='';try{saved=JSON.parse(localStorage.getItem('form-v21-exercise-meta')||'{}')[key]?.type||''}catch{}
 if(workoutTypes.some(([v])=>v===saved))return saved;
 if(/\b(rower|rowing machine|rowing erg|erg rowing|running|run|jogging|jog|sprint|cycling|cycle|swimming|swim|walking|walk|hiking|hike|treadmill|elliptical|cross trainer|skipping|jump rope|spin|zumba|endurance|assault bike)\b/.test(key))return 'cardio';
 if(/\b(mobility|stretch|stretching|yoga|pilates|breathing|breathwork|foam rolling)\b/.test(key))return 'mobility';
 return 'strength';
}
window.formWorkoutTypeForName=workoutTypeForName;
window.formWorkoutRenderLibraryMatches=function(){
 const box=$('newWorkoutLibraryList'),q=($('newWorkoutLibrarySearch')?.value||'').trim().toLowerCase();if(!box)return;
 const matches=(window.formWorkoutLibraryChoices||[]).filter(item=>item.name.toLowerCase().includes(q)).slice(0,60);
 box.innerHTML=matches.map(item=>`<div class=\"item row\" style=\"padding:7px 0\"><span><b>${safeText(item.name)}</b><span class=\"tiny muted\"> · ${safeText(workoutTypes.find(x=>x[0]===item.type)?.[1]||'Strength')}</span></span><button type=\"button\" class=\"button secondary small\" onclick=\"formUseWorkoutLibraryExercise('${encodeURIComponent(item.name)}')\">Use</button></div>`).join('')||'<p class=\"tiny muted\">No matching library exercises. Type a new name below to add a custom exercise.</p>';
};
window.formUseWorkoutLibraryExercise=function(encoded){const name=decodeURIComponent(String(encoded||'')),input=$('newWorkoutExercise');if(!input)return;input.value=name;const type=window.formWorkoutLibraryChoices?.find(x=>x.name.toLowerCase()===name.toLowerCase())?.type||workoutTypeForName(name);const select=$('newWorkoutType');if(select)select.value=type;formUpdateAddedExerciseFields(false)};
window.formUpdateAddedExerciseFields=function(inferType){
 const name=$('newWorkoutExercise')?.value.trim()||'',typeSelect=$('newWorkoutType'),mode=$('newWorkoutSaveMode')?.value||'session';
 if(inferType!==false&&typeSelect)typeSelect.value=workoutTypeForName(name);
 const type=typeSelect?.value||'strength',setLabel=$('newWorkoutSetLabel'),repsLabel=$('newWorkoutRepsLabel'),libraryFields=$('newWorkoutLibraryFields');
 if(setLabel)setLabel.firstChild.textContent=type==='cardio'?'Intervals':type==='strength'?'Sets':'Rounds';
 if(repsLabel)repsLabel.hidden=type!=='strength';
 if(libraryFields)libraryFields.hidden=!['library','both'].includes(mode);
 if($('newWorkoutGroup')&&inferType!==false)$('newWorkoutGroup').value=type==='cardio'?'Cardio':type==='mobility'?'Mobility':'Other';
};
window.formAddDuringWorkout=function(){
 const raw=[...(typeof FORM_EXERCISES!=='undefined'?FORM_EXERCISES:[]),...(typeof FORM_PERSONAL_EXERCISES!=='undefined'?FORM_PERSONAL_EXERCISES:[]),...(typeof db.exerciseLibrary!=='undefined'&&Array.isArray(db.exerciseLibrary)?db.exerciseLibrary:[])];
 const unique=new Map();for(const item of raw){const name=Array.isArray(item)?item[0]:item?.name||item;if(typeof name!=='string'||!name.trim())continue;const n=name.trim(),key=n.toLowerCase();if(!unique.has(key))unique.set(key,{name:n,type:workoutTypeForName(n)})}
 window.formWorkoutLibraryChoices=[...unique.values()].sort((a,b)=>a.name.localeCompare(b.name));
 const routineAvailable=(db.routines||[]).some(r=>r.id===sessionDraft?.routineId);
 $('modalContent').innerHTML=`<h2>Add exercise to workout</h2><label for=\"newWorkoutLibrarySearch\">Search your exercise library</label><input id=\"newWorkoutLibrarySearch\" placeholder=\"Search exercises\" oninput=\"formWorkoutRenderLibraryMatches()\"><div id=\"newWorkoutLibraryList\" style=\"max-height:180px;overflow-y:auto;overscroll-behavior:contain;border:1px solid #405447;border-radius:12px;padding:8px 12px\"></div><label for=\"newWorkoutExercise\">Or enter a new exercise</label><input id=\"newWorkoutExercise\" placeholder=\"Exercise name\" oninput=\"formUpdateAddedExerciseFields(true)\"><label>Exercise type<select id=\"newWorkoutType\" onchange=\"formUpdateAddedExerciseFields(false)\">${workoutTypes.map(([v,label])=>`<option value=\"${v}\">${label}</option>`).join('')}</select></label><label>Save exercise as<select id=\"newWorkoutSaveMode\" onchange=\"formUpdateAddedExerciseFields(false)\"><option value=\"session\">This workout only</option>${routineAvailable?'<option value=\"routine\">Add to this routine</option>':''}<option value=\"library\">Add to exercise library</option>${routineAvailable?'<option value=\"both\">Add to routine and library</option>':''}</select></label><div id=\"newWorkoutLibraryFields\" hidden><label>Category<select id=\"newWorkoutGroup\"><option>Other</option><option>Cardio</option><option>Mobility</option><option>Chest</option><option>Shoulders</option><option>Back</option><option>Arms</option><option>Glutes</option><option>Legs</option><option>Core</option></select></label><label>Equipment<input id=\"newWorkoutEquipment\" value=\"Other\" maxlength=\"60\"></label></div><label id=\"newWorkoutSetLabel\">Sets<input type=\"number\" id=\"newWorkoutSets\" min=\"1\" max=\"12\" value=\"3\"></label><label id=\"newWorkoutRepsLabel\">Target reps<input type=\"number\" id=\"newWorkoutReps\" min=\"1\" max=\"100\" value=\"10\"></label><div class=\"actions\"><button class=\"button\" onclick=\"formConfirmAddedExercise()\">Add to session</button><button class=\"button secondary\" onclick=\"editSession()\">Back to workout</button></div>`;
 formWorkoutRenderLibraryMatches();formUpdateAddedExerciseFields(true);
};
window.formConfirmAddedExercise=function(){
 const name=$('newWorkoutExercise')?.value.trim()||'',type=workoutTypes.some(([v])=>v===$('newWorkoutType')?.value)?$('newWorkoutType').value:'strength',mode=$('newWorkoutSaveMode')?.value||'session',sets=Math.max(1,Math.min(12,Number($('newWorkoutSets')?.value)||3)),reps=type==='strength'?Math.max(1,Math.min(100,Number($('newWorkoutReps')?.value)||10)):0;
 if(!name)return alert('Choose an exercise from the library or enter a new name.');
 if(sessionDraft.sets.some(x=>x.exercise.toLowerCase()===name.toLowerCase()))return alert('That exercise is already in this workout.');
 const routine=(db.routines||[]).find(r=>r.id===sessionDraft.routineId),saveRoutine=['routine','both'].includes(mode),saveLibrary=['library','both'].includes(mode);
 if(saveRoutine&&!routine)return alert('This workout is not linked to a saved routine. Choose workout only or exercise library.');
 for(let i=1;i<=sets;i++){sessionDraft.sets.push({exercise:name,set:i,reps,weight:0,activityType:type,durationMinutes:null,distanceKm:null,effortRating:null});done.push(false)}
 if(saveRoutine){const entry=(routine.exercises||[]).find(x=>x.name.toLowerCase()===name.toLowerCase());if(entry){entry.activityType=type;entry.sets=Math.max(Number(entry.sets)||sets,sets);if(type==='strength')entry.reps=reps}else{routine.exercises=routine.exercises||[];routine.exercises.push({name,activityType:type,sets,reps,rir:2,style:'straight',supersetGroup:null,tempo:'',notes:''})}}
 if(saveLibrary){db.exerciseLibrary=Array.isArray(db.exerciseLibrary)?db.exerciseLibrary:[];const exists=[...(typeof FORM_EXERCISES!=='undefined'?FORM_EXERCISES:[]),...(typeof FORM_PERSONAL_EXERCISES!=='undefined'?FORM_PERSONAL_EXERCISES:[]),...db.exerciseLibrary].some(x=>String(Array.isArray(x)?x[0]:x?.name||x).toLowerCase()===name.toLowerCase());if(!exists)db.exerciseLibrary.push([name,$('newWorkoutGroup')?.value||(type==='cardio'?'Cardio':'Other'),$('newWorkoutEquipment')?.value.trim()||'Other']);if(typeof formV391SaveExerciseType==='function')formV391SaveExerciseType(name,type)}
 if(saveRoutine||saveLibrary)save();openCards.add(exerciseGroups().length-1);persist();renderWorkout();
};
// All editing is performed on the local draft, never on completed history.
function replaceDraft(entries){
 sessionDraft.sets=entries.map(e=>e.set);
 done=entries.map(e=>e.done);
 persist();renderWorkout();
}
function draftEntries(){return sessionDraft.sets.map((set,i)=>({set,done:!!done[i]}))}
function groupIndices(index){
 const group=exerciseGroups()[index];
 return group?sessionDraft.sets.map((s,i)=>s.exercise===group.name?i:-1).filter(i=>i>=0):[];
}
function libraryNames(){
 const raw=typeof formCombinedExercises==='function'?formCombinedExercises():typeof FORM_EXERCISES!=='undefined'?FORM_EXERCISES:[];
 return [...new Set(raw.map(x=>Array.isArray(x)?x[0]:x.name).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
}
window.formSwapExercise=function(index){
 const group=exerciseGroups()[index];if(!group)return;
 window.formSwapIndex=index;
 const hidden=JSON.parse(localStorage.getItem('form-library-hidden-v1')||'[]');
 const aliases=JSON.parse(localStorage.getItem('form-library-aliases-v1')||'{}');
 const raw=[...FORM_EXERCISES,...FORM_PERSONAL_EXERCISES,...(db.exerciseLibrary||[])];
 const unique=new Map();
 for(const e of raw){const n=Array.isArray(e)?e[0]:e.name;if(!n)continue;const k=n.toLowerCase().trim();if(hidden.includes(k)||aliases[k]||k===group.name.toLowerCase())continue;if(!unique.has(k))unique.set(k,n);}
 window.formSwapChoices=[...unique.values()].sort((a,b)=>a.localeCompare(b));
 $('modalContent').innerHTML=`<h2>Swap ${safeText(group.name)}</h2><p class="tiny muted">Choose from your exercise library. Completed sets stay under the original exercise.</p><input id="formSwapSearch" placeholder="Search your exercise library" oninput="formSwapFilter()"><div id="formSwapList" style="max-height:230px;overflow-y:auto;overscroll-behavior:contain"></div><label>Or create a new exercise</label><input id="formSwapCustom" placeholder="New exercise name"><label><input type="checkbox" id="formSwapPermanent" style="width:auto;min-height:auto"> Update the saved routine permanently</label><div class="actions"><button class="button secondary" onclick="formSwapCreate(${index})">Use new exercise</button><button class="button secondary" onclick="editSession()">Cancel</button></div>`;
 window.formSwapFilter();
};
window.formSwapFilter=function(){const q=($('formSwapSearch')?.value||'').toLowerCase();const el=$('formSwapList');if(!el)return;el.innerHTML=(window.formSwapChoices||[]).filter(n=>n.toLowerCase().includes(q)).map(n=>`<div class="item row"><b>${safeText(n)}</b><button class="button small" onclick="formSwapSelect(decodeURIComponent('${encodeURIComponent(n)}'))">Select</button></div>`).join('')||'<p class="tiny muted">No matching exercises.</p>';};
window.formSwapSelect=function(name){window.formSwapApply(window.formSwapIndex,name,false)};
window.formSwapCreate=function(index){const name=$('formSwapCustom')?.value.trim();if(!name)return alert('Enter an exercise name.');window.formSwapApply(index,name,true)};
window.formSwapApply=function(index,replacement,custom){
 const group=exerciseGroups()[index];if(!group||!replacement)return;
 if(sessionDraft.sets.some(x=>x.exercise.toLowerCase()===replacement.toLowerCase()))return alert('That exercise is already in this workout.');
 const permanent=!!$('formSwapPermanent')?.checked;
 const indices=groupIndices(index),pending=indices.filter(i=>!done[i]);
 if(!pending.length)return alert('All sets are complete. Add a new exercise instead.');
 if(!confirm(`Swap ${pending.length} unfinished sets to ${replacement}?`))return;
 const entries=draftEntries();let next=1;
 // Pull the replacement's own performance, never the previous exercise's weight.
 const history=[...db.sessions].sort((a,b)=>b.date.localeCompare(a.date));
 for(const i of pending){const previous=history.flatMap(s=>s.sets||[]).find(s=>s.exercise.toLowerCase()===replacement.toLowerCase()&&s.set===next);
  entries[i]={set:{...entries[i].set,exercise:replacement,set:next++,weight:previous?.weight||0,reps:previous?.reps||group.reps},done:false};}
 if(custom){db.exerciseLibrary=db.exerciseLibrary||[];const existing=[...FORM_EXERCISES,...FORM_PERSONAL_EXERCISES,...db.exerciseLibrary].some(e=>String(e[0]).toLowerCase()===replacement.toLowerCase());if(!existing)db.exerciseLibrary.push([replacement,'Other','Custom']);}
 if(sessionDraft.supersets){const label=sessionDraft.supersets[group.name];if(label){sessionDraft.supersets[replacement]=label;if(!indices.some(i=>done[i]))delete sessionDraft.supersets[group.name];}}
 if(permanent){const r=db.routines.find(r=>r.id===sessionDraft.routineId);if(r){const e=r.exercises.find(e=>e.name===group.name);if(e){e.name=replacement;save();}}}
 else if(custom)save();
 openCards=new Set([0]);replaceDraft(entries);
};
window.formRemoveExercise=function(index){
 const group=exerciseGroups()[index];if(!group)return;
 const indices=groupIndices(index);if(indices.some(i=>done[i]))return alert('This exercise has completed sets. Keep them in your history, or swap only unfinished sets.');
 if(!confirm(`Remove ${group.name} from this workout?`))return;
 if(sessionDraft.supersets)delete sessionDraft.supersets[group.name];const remove=new Set(indices);replaceDraft(draftEntries().filter((_,i)=>!remove.has(i)));
};
window.formMoveExercise=function(index,direction){
 const groups=exerciseGroups(),target=index+direction;if(target<0||target>=groups.length)return;
 const entries=draftEntries();const order=groups.map(g=>g.name);
 [order[index],order[target]]=[order[target],order[index]];
 const reordered=order.flatMap(name=>entries.filter(x=>x.set.exercise===name));
 openCards=new Set([target]);replaceDraft(reordered);
};

const oldStart=startSession;
startSession=function(id){
 const stored=localStorage.getItem(DRAFT_KEY);
 if(stored){if(!confirm('An unfinished workout exists. OK to resume it; Cancel to keep it.'))return;formResumeDraft();return}
 modal('<h2>Loading workout...</h2>');
 oldStart(id);
 if(!sessionDraft){close();return}
 done=sessionDraft.sets.map(()=>false);openCards=new Set([0]);
 sessionDraft.supersets=sessionDraft.supersets||{};
 // Convert routine-defined pairings into editable session pairings.
 const routine=db.routines.find(r=>r.id===id);
 for(const e of routine?.exercises||[])if(e.style==='superset'&&e.supersetGroup&&!sessionDraft.supersets[e.name])sessionDraft.supersets[e.name]=e.supersetGroup;
 sessionDraft.startedAt=Date.now();
 formPopulateTargets();persist();editSession();
};
editSession=function(){renderWorkout();persist()};
finishSession=function(){
 if(!sessionDraft)return;
 if(!confirm('Finish and save this workout? All entered sets will be recorded.'))return;
 db.sessions.push({id:uid(),date:TODAY(),name:sessionDraft.name,supersets:sessionDraft.supersets||{},sets:sessionDraft.sets.map(s=>({...s,reps:Math.max(0,Number(s.reps)||0),weight:Math.max(0,Number(s.weight)||0)}))});
 if(save()){clearDraft();close();render()}
};
const oldTrain=train;
train=function(){let html=oldTrain();if(localStorage.getItem(DRAFT_KEY))html=`<div class="card"><h2>Unfinished workout</h2><p class="muted">Your last workout was saved automatically.</p><button class="button" onclick="formResumeDraft()">Resume workout</button></div>`+html;return html};
window.formResumeDraft=function(){try{const x=JSON.parse(localStorage.getItem(DRAFT_KEY));sessionDraft=x.draft;done=x.done||[];openCards=new Set([0]);const dialog=$('modal');if(dialog.open)$('modalContent').innerHTML='<h2>Loading workout…</h2>';else modal('<h2>Loading workout…</h2>');editSession()}catch{alert('Could not restore workout draft. Your completed sessions are unaffected.')}};
// A regular modal clears the workout marker. renderWorkout sets it again after
// drawing the active session, so closing it can refresh the Train page's resume card.
const previousModal=modal;
modal=function(){const result=previousModal.apply(this,arguments);$('modal').dataset.formWorkoutOpen='false';return result};
const workoutDialog=$('modal');
workoutDialog.addEventListener('close',function(){
 if(workoutDialog.dataset.formWorkoutOpen!=='true')return;
 workoutDialog.dataset.formWorkoutOpen='false';
 if(!localStorage.getItem(DRAFT_KEY)||document.visibilityState==='hidden')return;
 setTimeout(function(){
  if(workoutDialog.open||!localStorage.getItem(DRAFT_KEY)||document.visibilityState==='hidden')return;
  render();
 },0);
});
})();


