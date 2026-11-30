// FORM v4.42: click-through guided walkthrough with an anchored, non-blocking callout.
(function () {
  'use strict';

  const steps = [
    {page:'home',section:'Home',title:'Your Home dashboard',target:'home-goal',text:'Home brings your goal progress, food totals, recent workouts and latest measurements together. The goal percentage is an AI estimate updated from check-ins and reviews.',more:['Use the bottom navigation to move between the main areas.','A starting score appears after an AI review.'],next:'Continue'},
    {page:'home',section:'Settings',title:'Open Settings',target:'settings-button',clickNext:true,text:'Tap the highlighted Settings button. We’ll look at your profile, account security and backups.',more:[],next:'Open Settings'},
    {page:'settings',section:'Settings',title:'Personal Profile & preferences',target:'profile-button',text:'Use Edit profile to add your activity, experience, session length, limitations and food preferences. These details help tailor plans; optional fields can stay blank.',more:['Training preferences are also in Settings.','Review the sharing preview before sending personal details to AI.'],next:'Continue'},
    {page:'settings',section:'Settings',title:'Account Security',target:'account-security',text:'Manage your sign-in options and account access here. The available controls depend on whether you are the account owner or a member.',more:['Owners can manage invitations and member accounts.','Progress photos and body-scan images stay on this device.'],next:'Continue'},
    {page:'settings',section:'Settings',title:'Backups and restore',target:'data-management',text:'Use Data Management to export a backup or restore one. Keep backup files private because they can contain personal records.',more:['Restore replaces the current data, so export first.','Your signed-in account syncs records across devices.'],next:'Continue'},
    {page:'settings',section:'Settings',title:'Return to Home',target:'settings-home',clickNext:true,text:'Tap the separate Home button in the Settings heading. We’ll continue through the app from Home.',more:[],next:'Go to Home'},
    {page:'home',section:'Train',title:'Open Train',target:'nav-train',clickNext:true,text:'Tap Train in the bottom navigation to build programs, browse exercises and log workouts.',more:[],next:'Open Train'},
    {page:'train',section:'Train',title:'Build Your Own Program',target:'build-own',text:'Start here to make a manual program. Name your workouts, choose a training focus, add exercises and set targets. Nothing is saved until you confirm it.',more:['Choose Replace Current Plan, Keep Both or Save as Draft at the review step.','You can build your own program without using AI.'],next:'Continue'},
    {page:'train',section:'Train',title:'Exercise Library',target:'library-search',text:'Search by exercise, muscle group or equipment. Add a library exercise to a workout, or create a custom exercise if it is missing.',more:['Check the movement type so it logs as strength, cardio, mobility or another activity.','Favourite exercises for quicker access.'],next:'Continue'},
    {page:'train',section:'Train',title:'Logging workouts',target:'start-workout',text:'Start a routine when you are ready. Strength logging records load and reps; cardio logging records duration, distance and effort.',more:['Compare your best set and previous performance.','Finish and save the workout when you are done.'],next:'Continue'},
    {page:'train',section:'Macros',title:'Open Macros',target:'nav-macros',clickNext:true,text:'Tap Macros in the bottom navigation to log food and review your nutrition totals.',more:[],next:'Open Macros'},
    {page:'nutrition',section:'Macros',title:'Daily nutrition totals',target:'macro-targets',text:'Compare calories, protein, carbohydrates and fat with your daily targets. Use the date control under Nutrition to review or log an earlier day.',more:['Totals are for the selected date.','Targets are estimates and can be edited.'],next:'Continue'},
    {page:'nutrition',section:'Macros',title:'Add food',target:'manual-food-button',text:'Add food manually, analyse a meal with AI, or scan a packaged food barcode. Check portions and serving sizes before logging.',more:['For barcode and AI entries, adjust grams or millilitres eaten and the macros recalculate.','The barcode lookup is a product database lookup, not AI image analysis.'],next:'Continue'},
    {page:'nutrition',section:'Macros',title:'Quick Add and food history',target:'quick-add',text:'Quick Add lets you reuse foods without saving every new item automatically. You can also copy a logged food to another date or edit its portion.',more:['Choose the save option when logging if you want a food added to Quick Add.','Check the selected date before saving.'],next:'Continue'},
    {page:'nutrition',section:'Progress',title:'Open Progress',target:'nav-progress',clickNext:true,text:'Tap Progress in the bottom navigation for measurements, photos and weekly check-ins.',more:[],next:'Open Progress'},
    {page:'progress',section:'Progress',title:'Measurements and photos',target:'measurements',text:'Add dated measurements and compare trends over time. Progress photos are optional and remain on this device.',more:['Use similar conditions when measuring to make comparisons useful.','Keep backups containing personal photos private.'],next:'Continue'},
    {page:'progress',section:'Progress',title:'Weekly check-in',target:'weekly-checkin',text:'Use + Check-in to record your week. Body Composition, Lifestyle and Recovery are separate sections, with dropdown ratings for lifestyle and recovery.',more:['Recovery includes sleep, muscle soreness and hunger.','The optional scan import is lower down in the check-in.'],next:'Continue'},
    {page:'progress',section:'Progress',title:'Optional body scan import',target:'scan-summary',text:'The check-in can read a body-scan photo after you choose consent. Crop out identifying details, review every extracted value and apply only what you approve.',more:['You can skip the scan and enter measurements yourself.','FORM saves approved values, not the scan image.'],next:'Continue'},
    {page:'progress',section:'Coach',title:'Open Coach',target:'nav-coach',clickNext:true,text:'Tap Coach in the bottom navigation to set your goal, build a plan and ask for a review.',more:[],next:'Open Coach'},
    {page:'coach',section:'Coach',title:'Set your goal',target:'coach-goal',text:'My Goal is where you describe what you want to achieve. Your AI plan uses this goal, so update it when you want a different focus.',more:['Include your priorities and any important constraints.','Home progress is an AI estimate based on check-ins and reviews.'],next:'Continue'},
    {page:'coach',section:'Coach',title:'Build and review your plan',target:'coach-plan',text:'My Plan uses your goal and starting details to build a training and nutrition plan. Review the exercises, movement types, targets and progression before saving.',more:['Nothing is sent to AI until you approve the sharing preview.','Edit or decline any recommendation that does not suit you.'],next:'Continue'},
    {page:'coach',section:'Coach',title:'Talk to Coach and progress reviews',target:'coach-review',text:'Ask Talk to Coach a specific question, or run a review after logging workouts and check-ins. Recommendations are suggestions for you to review, not automatic changes.',more:['Good food and workout logging improves the context available to a review.','Adjust or stop any movement that feels unsafe.'],next:'Continue'},
    {page:'coach',section:'Finish',title:'Replay the walkthrough any time',target:null,text:'Open Settings and scroll to the bottom of the page for Guided walkthrough. Choose Start walkthrough from Home to replay it.',more:['You can pause or exit the tour whenever you like.'],next:'Next'},
    {page:'coach',section:'Finish',title:'And remember......',target:null,text:'Progress comes from showing up, keeping honest records and adjusting the plan to fit real life. You stay in control of every workout and recommendation.',more:[],next:'Next'},
    {page:'coach',section:'Finish',title:'One last thing',target:null,text:'',image:'https://media1.tenor.com/m/ivHmkLmdascAAAAd/deebo-friday.gif',imageAlt:'Deebo from Friday gesturing to come along',credit:'GIF from Tenor',next:'Finish'}
  ];

  const style = document.createElement('style');
  style.id = 'form-onboarding-v451-style';
  style.textContent = `
    .form-tour-target-v451{position:relative!important;z-index:10001!important;outline:3px solid #f2c85d!important;outline-offset:3px!important;border-radius:10px!important;box-shadow:0 0 0 4px rgba(242,200,93,.18)!important}
    .form-tour-callout-v451{position:fixed;z-index:10003;width:min(330px,calc(100vw - 24px));max-height:min(48dvh,420px);overflow:auto;overscroll-behavior:contain;background:#1b2622;color:#edf6f1;border:2px solid #d4a82a;border-radius:15px;padding:13px 14px calc(12px + env(safe-area-inset-bottom,0px));box-shadow:0 8px 26px #0009;font:14px/1.4 system-ui,-apple-system,Segoe UI,sans-serif}
    .form-tour-callout-v451.form-tour-final-v451{width:min(420px,calc(100vw - 24px));max-height:82dvh}
    .form-tour-gif-v451{display:block;width:100%;max-height:55dvh;object-fit:contain;border-radius:10px;background:#101716;margin:8px auto}
    .form-tour-callout-v451 h2{font-size:17px;margin:3px 0 6px}.form-tour-callout-v451 p{margin:6px 0}.form-tour-callout-v451 ol{margin:6px 0;padding-left:20px}.form-tour-callout-v451 li{margin:4px 0}.form-tour-label-v451{font-size:11px;color:#f5d579;font-weight:750;letter-spacing:.04em;text-transform:uppercase}.form-tour-more-v451{margin-top:7px;font-size:12px}.form-tour-more-v451 summary{cursor:pointer;color:#c6d9cd}.form-tour-actions-v451{position:sticky;bottom:-1px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:10px -2px -2px;padding:8px 2px 2px;background:#1b2622;z-index:2}.form-tour-actions-v451 button{width:auto;min-height:40px;border:0;border-radius:9px;padding:8px 10px;font:700 13px system-ui;cursor:pointer;touch-action:manipulation}.form-tour-primary-v451{background:#a8e6bc;color:#102117}.form-tour-quiet-v451{background:transparent;color:#d6e7dd;border:1px solid #526459!important}.form-tour-progress-v451{height:5px;background:#34443b;border-radius:5px;overflow:hidden;margin:7px 0}.form-tour-progress-v451 span{display:block;height:100%;background:linear-gradient(90deg,#9ee5b6,#f1cc60)}.form-tour-settings-card-v451{border:1px solid #d4a82a!important}
    @media(max-width:480px){.form-tour-callout-v451{width:min(310px,calc(100vw - 20px));padding:12px;max-height:min(45dvh,360px)}.form-tour-callout-v451 h2{font-size:16px}.form-tour-actions-v451 button{font-size:12px;padding:8px 8px}}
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
  function clearTarget(){highlighted?.classList.remove('form-tour-target-v451');highlighted=null}
  function modalOpen(){return !!document.getElementById('modal')?.open}
  function host(){return modalOpen()?document.getElementById('modal'):document.body}
  function setupOverlay(){if(!overlay){overlay=document.createElement('section');overlay.id='form-tour-callout-v451';overlay.className='form-tour-callout-v451';overlay.setAttribute('role','region');overlay.setAttribute('aria-live','polite')}const destination=host();if(overlay.parentElement!==destination)destination.append(overlay);return overlay}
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
      'settings-home':()=>[...(app?.querySelectorAll('button,a')||[])].find(node=>!node.closest('#nav')&&!node.closest('#form-tour-settings-v451')&&norm(node.textContent).replace(/^[^a-z0-9]+/i,'').trim()==='home'),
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
    const header=el('div',`Step ${currentIndex+1} of ${steps.length} · ${step.section}`,'form-tour-label-v451');
    const progress=el('div',undefined,'form-tour-progress-v451'),fill=document.createElement('span');fill.style.width=`${Math.round((currentIndex+1)/steps.length*100)}%`;progress.append(fill);
    const title=el('h2',step.title);const text=el('p',step.text);
    const pointer=el('p',statusMessage|| (target?(step.clickNext?'Tap the gold outlined control to continue.':'The gold outline marks the area this step is explaining.'):'Find this area on the current screen; if it is not visible, use Continue.'));pointer.style.fontWeight='700';if(statusMessage)pointer.style.color='#ffdc83';
    const more=el('details',undefined,'form-tour-more-v451');const summary=el('summary','More detail');const list=document.createElement('ol');for(const line of step.more||[])list.append(el('li',line));more.append(summary,list);if(!(step.more||[]).length)more.hidden=true;
    panel.classList.toggle('form-tour-final-v451',!!step.image);
    let media=null;if(step.image){media=document.createElement('img');media.className='form-tour-gif-v451';media.src=step.image;media.alt=step.imageAlt||'Tutorial closing GIF';media.loading='eager';media.onerror=()=>{const link=el('a',step.credit||'Open the GIF','tiny muted');link.href='https://tenor.com/view/deebo-friday-stop-being-a-bitch-and-come-on-gif-26625656';link.target='_blank';link.rel='noopener noreferrer';media.replaceWith(link)};}
    let credit=null;if(step.credit){credit=el('p',undefined,'tiny muted');const link=el('a',step.credit);link.href='https://tenor.com/view/deebo-friday-stop-being-a-bitch-and-come-on-gif-26625656';link.target='_blank';link.rel='noopener noreferrer';credit.append(link)}
    const actions=el('div',undefined,'form-tour-actions-v451');
    if(currentIndex>0){const back=el('button','Back','form-tour-quiet-v451');back.type='button';back.onclick=()=>move(-1);actions.append(back)}
    const next=el('button',step.clickNext?'Skip step':(step.next||'Continue'),'form-tour-primary-v451');next.type='button';next.onclick=()=>currentIndex===steps.length-1?finish():(step.clickNext?skipStep():move(1));actions.append(next);
    const pause=el('button','Pause','form-tour-quiet-v451');pause.type='button';pause.onclick=()=>{saveState('in-progress',currentIndex);dismiss()};actions.append(pause);
    const exit=el('button','Exit tour','form-tour-quiet-v451');exit.type='button';exit.onclick=()=>{saveState('skipped',currentIndex);dismiss();if(typeof page!=='undefined'&&page!=='home'&&typeof go==='function')go('home')};actions.append(exit);
    panel.replaceChildren(header,progress,title);if(step.text)panel.append(text);if(media)panel.append(media);if(credit)panel.append(credit);if(target)panel.append(pointer);if(!more.hidden)panel.append(more);panel.append(actions);
    if(target){highlighted=target;target.classList.add('form-tour-target-v451');setTimeout(()=>{const vv=window.visualViewport,top=vv?.offsetTop||0,bottom=top+(vv?.height||innerHeight),r=target.getBoundingClientRect();if(r.top<top+70||r.bottom>bottom-110)target.scrollIntoView({behavior:'smooth',block:'nearest',inline:'nearest'});setTimeout(()=>placeCallout(panel,target),180)},30)}else placeCallout(panel,null);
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
    const started=Date.now(),from=steps[at];let fallbackUsed=false;
    const waitForScreen=()=>{
      if(!active||currentIndex!==at)return;
      const next=steps[at+1],pageReady=typeof page==='undefined'||page===next.page,targetReady=!next.target||!!findTarget(next.target);
      if(pageReady&&targetReady){currentIndex=at+1;statusMessage='';saveState('in-progress',currentIndex);renderCallout();return}
      if(!fallbackUsed&&next.page!==from.page&&Date.now()-started>700&&typeof go==='function'&&page!==next.page){fallbackUsed=true;go(next.page)}
      if(Date.now()-started>3500){statusMessage='This screen did not open. Use Skip step, or tap the outlined control again.';renderCallout();return}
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
    if(typeof page!=='undefined'&&page!=='settings')return;const root=document.getElementById('app');if(!root||root.querySelector('#form-tour-settings-v451'))return;
    const card=el('div',undefined,'card form-tour-settings-card-v451');card.id='form-tour-settings-v451';card.append(el('h2','Guided walkthrough'));
    const p=el('p','Replay the click-through tour from Home through Settings, Train, Macros, Progress and Coach.');p.className='tiny muted';
    const button=el('button','Start walkthrough from Home','button secondary');button.type='button';button.onclick=window.formOnboardingReplay;card.append(p,button);card.style.padding='14px';root.append(card);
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
    const actions=el('div',undefined,'form-tour-actions-v451');const start=el('button',resume?'Continue walkthrough':'Start walkthrough','form-tour-primary-v451');start.type='button';start.onclick=()=>begin(resume&&Number.isInteger(db?.formOnboarding?.step)?db.formOnboarding.step:0);
    const later=el('button','Maybe later','form-tour-quiet-v451');later.type='button';later.onclick=()=>{saveState('skipped',0);dismiss()};actions.append(start,later);panel.replaceChildren(title,p,actions);placeCallout(panel,null);
  }
  let tries=0;const timer=setInterval(()=>{tries++;if(firstUseCheck()||tries>=80)clearInterval(timer)},250);
})();
