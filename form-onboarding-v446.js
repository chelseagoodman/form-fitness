// FORM v4.42: click-through guided walkthrough with an anchored, non-blocking callout.
(function () {
  'use strict';

  const steps = [
    { page:'home', section:'Home', title:'Start on Home', target:'home-goal',
      text:'This is your dashboard: goal progress, today’s food totals, recent workouts and your latest weight. The goal percentage is an AI estimate updated from check-ins and reviews, not a daily score.',
      more:['Use the bottom bar to move between the main areas.','If the goal meter shows 0%, a starting score has not been established yet.'], next:'Continue' },
    { page:'home', section:'Settings', title:'Open Settings', target:'settings-button', clickNext:true,
      text:'Tap the highlighted Settings button. We’ll look at your profile, account security and backup controls before moving on.', more:[], next:'Click Settings' },
    { page:'settings', section:'Settings', title:'Find your Personal Profile', target:'profile-button', clickNext:true,
      text:'Personal Profile stores useful context such as activity, experience, session length, limitations and food preferences. Optional fields can stay blank.',
      more:['Profile details help make estimates and plans more relevant.','AI features show a sharing preview; review it and approve before anything is sent.'], next:'Open profile' },
    { page:'settings', section:'Settings', title:'Review your profile fields', target:'profile-fields',
      text:'This is where you enter or update your personal details. You can look through the fields without changing anything; use Save profile only when you are ready to keep your edits.',
      more:['Include limitations or movements to avoid if you want them considered in a plan.','You do not have to fill in every field to use FORM.'], next:'Continue' },
    { page:'settings', section:'Settings', title:'Close the profile window', target:'dialog-close', clickNext:true,
      text:'Close this window to return to Settings. Any edits you want to keep should be saved first.', more:[], next:'Close profile' },
    { page:'settings', section:'Settings', title:'Account Security', target:'account-security',
      text:'Account Security is where you manage sign-in options, access account management and sign out of this device. The controls shown can vary by account role.',
      more:['Owners can manage member access from Manage account.','Progress photos and body-scan images stay on the device where they were added; they are not included in cloud account sync.'], next:'Continue' },
    { page:'settings', section:'Settings', title:'Backups and restore', target:'data-management',
      text:'Data Management lets you export a backup file or restore one. Keep backup files private because they can contain personal training and nutrition records.',
      more:['Importing a backup replaces the current records, so export first.','Signing in on another device syncs account records; photos and scan images remain device-local.'], next:'Continue' },
    { page:'settings', section:'Settings', title:'Return to Home', target:'settings-home', clickNext:true,
      text:'Tap the highlighted Home button. From Home, we’ll enter Train and move through the app in order.', more:[], next:'Go to Home' },
    { page:'home', section:'Train', title:'Open Train', target:'nav-train', clickNext:true,
      text:'Tap Train in the bottom navigation to build programs, browse exercises and record workouts.', more:[], next:'Open Train' },
    { page:'train', section:'Train', title:'Build Your Own Program', target:'build-own', clickNext:true,
      text:'Tap Build my own program to open the manual builder. It lets you create multiple workouts and does not send your workout details to AI.',
      more:['You can choose a training focus, name workouts, add library or custom exercises, and set strength targets or cardio intervals.','At the review screen, choose Replace Current Plan, Keep Both or Save as Draft. Replacing archives the old plan; it does not delete workout history.'], next:'Open builder' },
    { page:'train', section:'Train', title:'Inside the program builder', target:'builder-focus',
      text:'Set the program name and training focus, then create each workout. Search the exercise list, choose movements, and set their targets. Cardio entries use intervals; strength entries use sets, reps and effort targets.',
      more:['A custom exercise can be added when it is missing from the library.','This is an unsaved practice view. Close it without confirming a save if you are only exploring.'], next:'Continue' },
    { page:'train', section:'Train', title:'Close the practice builder', target:'dialog-close', clickNext:true,
      text:'Close the builder to return to Train. Nothing is added to your program unless you review and confirm a save.', more:[], next:'Close builder' },
    { page:'train', section:'Train', title:'Browse the Exercise Library', target:'library-search',
      text:'Search the library by exercise, muscle group or equipment. Favourite movements for quicker access, or add a custom exercise if the one you need is not listed.',
      more:['When building a workout, choose Add to place an exercise into that workout.','Check its movement type because strength and cardio use different logging fields.'], next:'Continue' },
    { page:'train', section:'Train', title:'Start and log a workout', target:'start-workout',
      text:'Choose Start workout on a routine when you are ready. Record the work you actually completed: reps and load for strength, or time, distance and effort for cardio.',
      more:['Previous performance and best sets help you compare with last time; adjust the plan to suit the day.','Finish and save when done. If a session was left open, edit its duration so the saved time is accurate.'], next:'Continue' },
    { page:'train', section:'Macros', title:'Open Macros', target:'nav-macros', clickNext:true,
      text:'Tap Macros in the bottom navigation to see food logging and your daily nutrition totals.', more:[], next:'Open Macros' },
    { page:'nutrition', section:'Macros', title:'Read your daily totals', target:'macro-targets',
      text:'This page compares logged calories, protein, carbohydrates and fat with your current targets. Totals include only food entries recorded for the selected day.',
      more:['Edit targets lets you enter your own values. Calculated targets are estimates.','The date control under the Nutrition heading lets you review or log food for an earlier day; the food list scrolls to save phone space.'], next:'Continue' },
    { page:'nutrition', section:'Macros', title:'Add food manually', target:'manual-food-button', clickNext:true,
      text:'Tap Add food to enter a meal yourself. Enter the food name and its calories, protein, carbohydrates and fat, then choose the date eaten.', more:[], next:'Open Add food' },
    { page:'nutrition', section:'Macros', title:'Review the food entry form', target:'food-form',
      text:'This form is for manual entries. Check the date and enter the amount’s macros, then save only when you are ready to log the food.',
      more:['Close this practice form without saving if you are just following the tutorial.'], next:'Continue' },
    { page:'nutrition', section:'Macros', title:'Close the practice food form', target:'dialog-close', clickNext:true,
      text:'Close this form to return to the diary. No food is recorded unless you press its Save button.', more:[], next:'Close food form' },
    { page:'nutrition', section:'Macros', title:'AI meals and barcode scanning', target:'food-actions',
      text:'Use Analyse meal for an AI estimate from a description and optional food photo. Use Scan barcode for packaged products; it looks up product data and does not use AI to read the barcode.',
      more:['Check AI portions and product serving information. Set grams or millilitres to what you ate; macros recalculate with the amount.','Verify barcode values against the package because product records can be incomplete.'], next:'Continue' },
    { page:'nutrition', section:'Macros', title:'Quick Add: reuse foods', target:'quick-add',
      text:'Quick Add is your reusable-food list. Choose “Log today & save to Quick Add” for an AI meal, or tick “Also save to Quick Add” for a barcode item. New foods are not all saved automatically.',
      more:['Search the Quick Add list later and choose Use. Adjust the portion before logging if needed.','A Copy action can duplicate a diary entry onto another date without saving it to Quick Add; editing an entry updates the logged food.'], next:'Continue' },
    { page:'nutrition', section:'Progress', title:'Open Progress', target:'nav-progress', clickNext:true,
      text:'Tap Progress in the bottom navigation to track measurements, photos and weekly check-ins.', more:[], next:'Open Progress' },
    { page:'progress', section:'Progress', title:'Measurements and photos', target:'measurements',
      text:'Add a dated measurement entry with any values you have, such as weight, waist, hips, chest, arm or thigh. Compare trends over several entries rather than reacting to one reading.',
      more:['Use similar conditions each time to make comparisons more useful.','Progress photos are optional and stay on this device; treat backups containing them as private.'], next:'Continue' },
    { page:'progress', section:'Progress', title:'Start a weekly check-in', target:'weekly-checkin', clickNext:true,
      text:'Tap + Check-in to record a weekly snapshot. The form keeps Body Composition, Lifestyle and Recovery as separate sections.', more:[], next:'Open check-in' },
    { page:'progress', section:'Progress', title:'Complete the weekly check-in', target:'checkin-ratings',
      text:'Enter measurements you have, then use the dropdowns for lifestyle and recovery ratings. The recovery questions include sleep quality, muscle soreness and how hungry you felt. Blank fields are okay.',
      more:['Add optional feedback or notes if they help explain the week. Save when you are ready.','The form also contains the optional body-scan import section.'], next:'Continue' },
    { page:'progress', section:'Progress', title:'Expand Import a body scan', target:'scan-summary', clickNext:true,
      text:'Tap this summary to open the optional scan reader. Crop out names or member numbers before choosing an image.', more:[], next:'Open scan section' },
    { page:'progress', section:'Progress', title:'Review scan privacy and values', target:'scan-consent',
      text:'The image is sent to Gemini only after you select consent and tap Read scan. Check every extracted value and unit; apply only readings you approve. FORM keeps the approved values, not the scan image.',
      more:['You can skip this section and enter measurements yourself.','Do not send a scan image containing identifying information you do not want processed.'], next:'Continue' },
    { page:'progress', section:'Coach', title:'Open Coach', target:'nav-coach', clickNext:true,
      text:'Tap Coach in the bottom navigation. We’ll finish by setting the goal and reviewing how plans and coaching work.', more:[], next:'Open Coach' },
    { page:'coach', section:'Coach', title:'Set your Coach goal', target:'coach-goal', clickNext:true,
      text:'Open My Goal and describe the outcome you want, your main priority, schedule and available equipment. This saved goal is the source of direction for your AI plan.',
      more:['Change the goal when you want the plan to focus on a different outcome.','Home’s progress percentage is an AI estimate based on reviews and check-ins, not a guaranteed result.'], next:'Open My Goal' },
    { page:'coach', section:'Coach', title:'Describe your goal', target:'goal-form',
      text:'Write what you want to achieve in plain language. Include a deadline or constraints if useful, then save when ready. You can close without saving during this walkthrough.', more:[], next:'Continue' },
    { page:'coach', section:'Coach', title:'Close the goal form', target:'dialog-close', clickNext:true,
      text:'Close this form to return to Coach. Your plan will use the saved goal once you choose to build it.', more:[], next:'Close goal form' },
    { page:'coach', section:'Coach', title:'Open My Plan', target:'coach-plan', clickNext:true,
      text:'My Plan is where you build or review a complete training and nutrition plan. Open it to see the available plan actions.', more:[], next:'Open My Plan' },
    { page:'coach', section:'Coach', title:'Build a complete plan', target:'plan-build', clickNext:true,
      text:'Choose Build complete plan to set training days, session length, program length, location, equipment and training focus.', more:[], next:'Open plan builder' },
    { page:'coach', section:'Coach', title:'Review before generating', target:'plan-preview',
      text:'Fill any missing starting details, choose whether to include recent workouts or check-in ratings, and read the sharing preview. Nothing is sent until you approve the preview and generate.',
      more:['Progress photos and body-scan images are not part of this plan preview.','Inspect each proposed workout, exercise type, sets, reps and progression. Edit or remove anything unsuitable before saving.'], next:'Continue' },
    { page:'coach', section:'Coach', title:'Talk to Coach and review changes', target:'coach-review',
      text:'Use Talk to Coach for a specific question, or run a progress review after logging training and completing a check-in. Read the reasoning and decide whether to keep, edit or decline suggestions.',
      more:['Plan changes are proposals for you to review; they are not applied automatically.','Stop or modify training if you feel pain or a movement does not feel safe.'], next:'Finish tour' },
    { page:'coach', section:'Finish', title:'Replay the walkthrough any time', target:null,
      text:'To see this tour again, open Settings from Home and choose Start walkthrough from Home. You can also pause a tour and resume it later.',
      more:['The walkthrough only explains where things are. It will not change a workout or log food for you.'], next:'Next' },
    { page:'coach', section:'Finish', title:'And remember......', target:null,
      text:'Progress comes from showing up, keeping honest records and adjusting the plan to fit real life. You are in control of every workout and every recommendation.',
      more:[], next:'Next' },
    { page:'coach', section:'Finish', title:'One last thing', target:null,
      text:'', image:'https://media1.tenor.com/m/ivHmkLmdascAAAAd/deebo-friday.gif',
      imageAlt:'Deebo from Friday gesturing to come along', credit:'GIF from Tenor', next:'Finish' }
  ];

  const style = document.createElement('style');
  style.id = 'form-onboarding-v446-style';
  style.textContent = `
    .form-tour-target-v446{position:relative!important;z-index:10001!important;outline:3px solid #f2c85d!important;outline-offset:3px!important;border-radius:10px!important;box-shadow:0 0 0 4px rgba(242,200,93,.18)!important}
    .form-tour-callout-v446{position:fixed;z-index:10003;width:min(330px,calc(100vw - 24px));max-height:min(48dvh,420px);overflow:auto;overscroll-behavior:contain;background:#1b2622;color:#edf6f1;border:2px solid #d4a82a;border-radius:15px;padding:13px 14px calc(12px + env(safe-area-inset-bottom,0px));box-shadow:0 8px 26px #0009;font:14px/1.4 system-ui,-apple-system,Segoe UI,sans-serif}
    .form-tour-callout-v446.form-tour-final-v446{width:min(420px,calc(100vw - 24px));max-height:82dvh}
    .form-tour-gif-v446{display:block;width:100%;max-height:55dvh;object-fit:contain;border-radius:10px;background:#101716;margin:8px auto}
    .form-tour-callout-v446 h2{font-size:17px;margin:3px 0 6px}.form-tour-callout-v446 p{margin:6px 0}.form-tour-callout-v446 ol{margin:6px 0;padding-left:20px}.form-tour-callout-v446 li{margin:4px 0}.form-tour-label-v446{font-size:11px;color:#f5d579;font-weight:750;letter-spacing:.04em;text-transform:uppercase}.form-tour-more-v446{margin-top:7px;font-size:12px}.form-tour-more-v446 summary{cursor:pointer;color:#c6d9cd}.form-tour-actions-v446{position:sticky;bottom:-1px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:10px -2px -2px;padding:8px 2px 2px;background:#1b2622;z-index:2}.form-tour-actions-v446 button{width:auto;min-height:40px;border:0;border-radius:9px;padding:8px 10px;font:700 13px system-ui;cursor:pointer;touch-action:manipulation}.form-tour-primary-v446{background:#a8e6bc;color:#102117}.form-tour-quiet-v446{background:transparent;color:#d6e7dd;border:1px solid #526459!important}.form-tour-progress-v446{height:5px;background:#34443b;border-radius:5px;overflow:hidden;margin:7px 0}.form-tour-progress-v446 span{display:block;height:100%;background:linear-gradient(90deg,#9ee5b6,#f1cc60)}.form-tour-settings-card-v446{border:1px solid #d4a82a!important}
    @media(max-width:480px){.form-tour-callout-v446{width:min(310px,calc(100vw - 20px));padding:12px;max-height:min(45dvh,360px)}.form-tour-callout-v446 h2{font-size:16px}.form-tour-actions-v446 button{font-size:12px;padding:8px 8px}}
  `;
  document.head.appendChild(style);

  let overlay=null, active=false, currentIndex=0, highlighted=null, statusMessage='';
  const norm=value=>String(value||'').replace(/\s+/g,' ').trim().toLowerCase();
  const textMatch=(root,selector,needles)=>[...(root||document).querySelectorAll(selector)].find(node=>needles.some(value=>norm(node.textContent).includes(value)))||null;
  function btn(root,needles){return textMatch(root,'button,a',needles)}

  function newAccount(){
    if(typeof db==='undefined'||!db)return false;
    if(['routines','sessions','measurements','foods','checkins','exerciseLibrary'].some(k=>Array.isArray(db[k])&&db[k].length))return false;
    const p=db.profile||{};if(['name','age','height','sex','goalWeight'].some(k=>String(p[k]||'').trim()))return false;
    if(String(db.coachGoal?.goal||'').trim())return false;
    const c=db.formPersonalContext||{};return !Object.values(c).some(v=>v!==null&&v!==undefined&&String(v).trim()!=='');
  }
  function saveState(status,index){if(typeof db==='undefined'||!db)return;db.formOnboarding={version:2,status,step:Number.isInteger(index)?index:0,updatedAt:new Date().toISOString()};try{if(typeof save==='function')save()}catch(_){}}
  function clearTarget(){highlighted?.classList.remove('form-tour-target-v446');highlighted=null}
  function modalOpen(){return !!document.getElementById('modal')?.open}
  function host(){return modalOpen()?document.getElementById('modal'):document.body}
  function setupOverlay(){if(!overlay){overlay=document.createElement('section');overlay.id='form-tour-callout-v446';overlay.className='form-tour-callout-v446';overlay.setAttribute('role','region');overlay.setAttribute('aria-live','polite')}const destination=host();if(overlay.parentElement!==destination)destination.append(overlay);return overlay}
  function dismiss(){clearTarget();overlay?.remove();overlay=null;active=false}
  function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}

  function findTarget(key){
    const app=document.getElementById('app'), content=document.getElementById('modalContent'), dialog=document.getElementById('modal');
    const any=selector=>document.querySelector(selector);
    const appText=(sel,words)=>textMatch(app,sel,words);
    const modalText=(sel,words)=>textMatch(content,sel,words);
    const targets={
      'home-goal':()=>appText('h2',['progress toward your coach goal']),
      'settings-button':()=>any('#app button[aria-label="Open FORM settings"]')||appText('button',['settings']),
      'profile-button':()=>any('#pcEntry button')||appText('button',['edit profile']),
      'profile-fields':()=>any('#modalContent #pcAge')||any('#modalContent #pcHeight'),
      'dialog-close':()=>btn(dialog,['close']),
      'account-security':()=>appText('#app h2',['account security'])||any('#form383AccountSecurity h2')||any('#form38Logout h2'),
      'data-management':()=>appText('#app h2',['data management']),
      'settings-home':()=>[...(app?.querySelectorAll('button,a')||[])].find(node=>!node.closest('#nav')&&!node.closest('#form-tour-settings-v446')&&norm(node.textContent).replace(/^[^a-z0-9]+/i,'').trim()==='home'),
      'nav-train':()=>btn(any('#nav'),'train'),
      'build-own':()=>appText('button',['build my own program']),
      'builder-focus':()=>any('#modalContent #mpFocus')||any('#modalContent #mpName'),
      'library-search':()=>any('#app #f14search')||appText('#app h2',['exercise library']),
      'start-workout':()=>appText('#app button',['start workout','start session'])||appText('#app h2',['active training plan']),
      'nav-macros':()=>btn(any('#nav'),['macros','nutrition']),
      'macro-targets':()=>appText('#app h2',['daily targets','macro targets']),
      'manual-food-button':()=>appText('#app button',['+ add food','add food']),
      'food-form':()=>any('#modalContent #fn')||any('#modalContent #formFoodEntryDate'),
      'food-actions':()=>appText('#app button',['analyse meal','analyze meal','scan barcode']),
      'quick-add':()=>any('#app #quickFoodQuery')||appText('#app h2',['quick add','saved foods']),
      'nav-progress':()=>btn(any('#nav'),['progress']),
      'measurements':()=>appText('#app button',['add measurements'])||appText('#app h2',['measurement history']),
      'weekly-checkin':()=>appText('#app button',['+ check-in','check-in']),
      'checkin-ratings':()=>any('#modalContent #ci_appetite')||any('#modalContent #ci_sleepQuality')||any('#modalContent .form-checkin-section'),
      'scan-summary':()=>any('#formBodyScanCard summary'),
      'scan-consent':()=>any('#formBodyScanConsent')?.closest('label')||any('#formBodyScanCard summary'),
      'nav-coach':()=>btn(any('#nav'),['coach']),
      'coach-goal':()=>appText('#app button',['my goal']),
      'goal-form':()=>any('#modalContent #v30goal')||any('#modalContent #v30days'),
      'coach-plan':()=>appText('#app button',['my plan']),
      'plan-build':()=>modalText('button',['build complete plan']),
      'plan-preview':()=>any('#modalContent #upFocus')||any('#modalContent #upGoal')||any('#modalContent #v25payload'),
      'coach-review':()=>appText('#app button',['talk to coach','analyse my progress','analyze my progress'])
    }[key];
    return targets?.()||null;
  }

  function placeCallout(panel,target){
    const gap=12,pad=10,vv=window.visualViewport,leftEdge=vv?.offsetLeft||0,topEdge=vv?.offsetTop||0,vw=vv?.width||innerWidth,vh=vv?.height||innerHeight;
    const w=panel.offsetWidth||310,h=panel.offsetHeight||180,minY=topEdge+pad,maxY=topEdge+vh-h-pad;
    if(!target){panel.style.left=`${Math.round(leftEdge+Math.max(pad,(vw-w)/2))}px`;panel.style.top=`${Math.round(Math.max(minY,Math.min(maxY,topEdge+(vh-h)/2)))}px`;return}
    const r=target.getBoundingClientRect(),candidates=[
      {left:r.left+(r.width-w)/2,top:r.bottom+gap},
      {left:r.left+(r.width-w)/2,top:r.top-h-gap}
    ];
    const fits=c=>c.left>=leftEdge+pad&&c.left+w<=leftEdge+vw-pad&&c.top>=minY&&c.top+h<=topEdge+vh-pad&&!(c.left<r.right+gap&&c.left+w>r.left-gap&&c.top<r.bottom+gap&&c.top+h>r.top-gap);
    const chosen=candidates.find(fits);
    if(chosen){panel.style.maxHeight='';panel.style.left=`${Math.round(chosen.left)}px`;panel.style.top=`${Math.round(chosen.top)}px`;return}
    const above=r.top-topEdge-2*pad,below=topEdge+vh-r.bottom-2*pad,useAbove=above>=below;
    panel.style.maxHeight=`${Math.max(170,Math.min(380,Math.max(above,below)))}px`;
    requestAnimationFrame(()=>{
      const actualH=panel.offsetHeight||h,actualMaxY=topEdge+vh-actualH-pad;
      let top=useAbove?Math.max(minY,r.top-actualH-gap):Math.min(actualMaxY,r.bottom+gap);
      if(top<minY||top>actualMaxY)top=Math.max(minY,Math.min(actualMaxY,topEdge+(vh-actualH)/2));
      const left=Math.max(leftEdge+pad,Math.min(leftEdge+vw-w-pad,r.left+(r.width-w)/2));
      panel.style.left=`${Math.round(left)}px`;panel.style.top=`${Math.round(top)}px`;
    });
  }

  function renderCallout(){
    if(!active)return;const step=steps[currentIndex];if(!step)return finish();clearTarget();
    const panel=setupOverlay();const target=findTarget(step.target);
    const header=el('div',`Step ${currentIndex+1} of ${steps.length} · ${step.section}`,'form-tour-label-v446');
    const progress=el('div',undefined,'form-tour-progress-v446'),fill=document.createElement('span');fill.style.width=`${Math.round((currentIndex+1)/steps.length*100)}%`;progress.append(fill);
    const title=el('h2',step.title);const text=el('p',step.text);
    const pointer=el('p',statusMessage|| (target?(step.clickNext?'Tap the gold outlined control to continue.':'The gold outline marks the area this step is explaining.'):'Find this area on the current screen; if it is not visible, use Continue.'));pointer.style.fontWeight='700';if(statusMessage)pointer.style.color='#ffdc83';
    const more=el('details',undefined,'form-tour-more-v446');const summary=el('summary','More detail');const list=document.createElement('ol');for(const line of step.more||[])list.append(el('li',line));more.append(summary,list);if(!(step.more||[]).length)more.hidden=true;
    panel.classList.toggle('form-tour-final-v446',!!step.image);
    let media=null;if(step.image){media=document.createElement('img');media.className='form-tour-gif-v446';media.src=step.image;media.alt=step.imageAlt||'Tutorial closing GIF';media.loading='eager';media.onerror=()=>{const link=el('a',step.credit||'Open the GIF','tiny muted');link.href='https://tenor.com/view/deebo-friday-stop-being-a-bitch-and-come-on-gif-26625656';link.target='_blank';link.rel='noopener noreferrer';media.replaceWith(link)};}
    let credit=null;if(step.credit){credit=el('p',undefined,'tiny muted');const link=el('a',step.credit);link.href='https://tenor.com/view/deebo-friday-stop-being-a-bitch-and-come-on-gif-26625656';link.target='_blank';link.rel='noopener noreferrer';credit.append(link)}
    const actions=el('div',undefined,'form-tour-actions-v446');
    if(currentIndex>0){const back=el('button','Back','form-tour-quiet-v446');back.type='button';back.onclick=()=>move(-1);actions.append(back)}
    const next=el('button',step.clickNext?'Skip step':(step.next||'Continue'),'form-tour-primary-v446');next.type='button';next.onclick=()=>currentIndex===steps.length-1?finish():(step.clickNext?skipStep():move(1));actions.append(next);
    const pause=el('button','Pause','form-tour-quiet-v446');pause.type='button';pause.onclick=()=>{saveState('in-progress',currentIndex);dismiss()};actions.append(pause);
    const exit=el('button','Exit tour','form-tour-quiet-v446');exit.type='button';exit.onclick=()=>{saveState('skipped',currentIndex);dismiss();if(typeof page!=='undefined'&&page!=='home'&&typeof go==='function')go('home')};actions.append(exit);
    panel.replaceChildren(header,progress,title);if(step.text)panel.append(text);if(media)panel.append(media);if(credit)panel.append(credit);if(target)panel.append(pointer);if(!more.hidden)panel.append(more);panel.append(actions);
    if(target){highlighted=target;target.classList.add('form-tour-target-v446');setTimeout(()=>{const vv=window.visualViewport,top=vv?.offsetTop||0,bottom=top+(vv?.height||innerHeight),r=target.getBoundingClientRect();if(r.top<top+70||r.bottom>bottom-110)target.scrollIntoView({behavior:'smooth',block:'nearest',inline:'nearest'});setTimeout(()=>placeCallout(panel,target),180)},30)}else placeCallout(panel,null);
  }

  function move(delta){
    currentIndex=Math.max(0,Math.min(steps.length-1,currentIndex+delta));statusMessage='';saveState('in-progress',currentIndex);
    const next=steps[currentIndex];
    if(typeof page!=='undefined'&&page!==next.page){
      if(delta<0&&typeof go==='function')go(next.page);
      else {renderCallout();return}
    }
    renderCallout();
  }
  function begin(index){
    currentIndex=Math.max(0,Math.min(steps.length-1,Number(index)||0));statusMessage='';active=true;saveState('in-progress',currentIndex);
    if(typeof page!=='undefined'&&page!=='home'&&typeof go==='function')go('home');
    renderCallout();
  }
  function finish(){saveState('completed',steps.length-1);dismiss();if(typeof page!=='undefined'&&page!=='home'&&typeof go==='function')go('home')}

  function advanceAfterAction(at){
    const started=Date.now();
    const waitForScreen=()=>{
      if(!active||currentIndex!==at)return;
      const next=steps[at+1];
      const pageReady=typeof page==='undefined'||page===next.page;
      const targetReady=!next.target||!!findTarget(next.target);
      if(pageReady&&targetReady){currentIndex=at+1;statusMessage='';saveState('in-progress',currentIndex);renderCallout();return}
      if(Date.now()-started>4000){statusMessage='The next screen did not open yet. Tap the outlined control again, or choose Skip step.';renderCallout();return}
      setTimeout(waitForScreen,100);
    };
    setTimeout(waitForScreen,120);
  }
  function skipStep(){
    let index=currentIndex+1;
    while(index<steps.length){
      const candidate=steps[index];
      if(typeof page!=='undefined'&&candidate.page!==page){if(typeof go==='function')go(candidate.page);break}
      if(!candidate.target||findTarget(candidate.target))break;
      index++;
    }
    if(index>=steps.length){finish();return}
    currentIndex=index;statusMessage='';saveState('in-progress',currentIndex);setTimeout(renderCallout,80);
  }
  document.addEventListener('click',event=>{
    if(!active||!highlighted||!steps[currentIndex]?.clickNext||overlay?.contains(event.target))return;
    if(!highlighted.contains(event.target))return;
    advanceAfterAction(currentIndex);
  },true);

  const reposition=()=>{if(active&&overlay)placeCallout(overlay,highlighted)};window.addEventListener('resize',reposition);window.addEventListener('scroll',reposition,true);window.visualViewport?.addEventListener('resize',reposition);window.visualViewport?.addEventListener('scroll',reposition);
  window.formOnboardingStart=()=>begin(0);window.formOnboardingReplay=()=>begin(0);
  function addSettingsReplay(){
    if(typeof page!=='undefined'&&page!=='settings')return;const root=document.getElementById('app');if(!root||root.querySelector('#form-tour-settings-v446'))return;
    const card=el('div',undefined,'card form-tour-settings-card-v446');card.id='form-tour-settings-v446';card.append(el('h2','Guided walkthrough'));
    const p=el('p','Replay the click-through tour from Home through Settings, Train, Macros, Progress and Coach.');p.className='tiny muted';
    const button=el('button','Start walkthrough from Home','button secondary');button.type='button';button.onclick=window.formOnboardingReplay;card.append(p,button);card.style.padding='14px';const anchor=root.querySelector('#form383AccountSecurity')||root.querySelector('#form38Logout');if(anchor)anchor.after(card);else root.append(card);
  }
  const oldRender=window.render;if(typeof oldRender==='function')window.render=function(){const result=oldRender.apply(this,arguments);addSettingsReplay();return result};

  function firstUseCheck(){
    if(typeof db==='undefined'||!db||typeof page==='undefined'||document.documentElement.style.visibility==='hidden')return false;
    const state=db.formOnboarding;if(state?.status==='completed'||state?.status==='skipped')return true;
    if(page!=='home')return false;
    if(state?.status==='in-progress'){showWelcome(true);return true}
    if(newAccount()){showWelcome(false);return true}
    return true;
  }
  function showWelcome(resume){
    active=false;const panel=setupOverlay();panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','false');
    const title=el('h2',resume?'Continue the walkthrough?':'Welcome to FORM');
    const p=el('p',resume?'Pick up where you paused, or start the tour again from Home.':'Would you like a guided, click-through tour? It will point out the controls as you move through Home, Settings, Train, Macros, Progress and Coach.');
    const actions=el('div',undefined,'form-tour-actions-v446');const start=el('button',resume?'Continue walkthrough':'Start walkthrough','form-tour-primary-v446');start.type='button';start.onclick=()=>begin(resume&&Number.isInteger(db?.formOnboarding?.step)?db.formOnboarding.step:0);
    const later=el('button','Maybe later','form-tour-quiet-v446');later.type='button';later.onclick=()=>{saveState('skipped',0);dismiss()};actions.append(start,later);panel.replaceChildren(title,p,actions);placeCallout(panel,null);
  }
  let tries=0;const timer=setInterval(()=>{tries++;if(firstUseCheck()||tries>=80)clearInterval(timer)},250);
})();
