// FORM v4.41: guided first-use walkthrough.
// Walks through Home -> Settings -> Train -> Macros -> Progress -> Coach.
(function () {
  'use strict';

  const steps = [
    {
      page: 'home', section: 'Home', title: 'Your Home dashboard', target: 'home-goal',
      intro: 'Home is your quick daily overview. It brings together your goal progress, food totals, recent training and latest body-weight entry.',
      how: [
        'Read “Progress toward your Coach goal” as an estimate based on your saved goal and information from check-ins and reviews. It is a guide to the trend, not a precise measurement of how close you are.',
        'Use the calorie and protein cards to compare what you have logged today with your current daily targets.',
        'Use workouts in the last 7 days to check your recent training frequency. Your target comes from your training setup.',
        'Tap a navigation button at the bottom to move between Home, Train, Macros, Progress and Coach.'
      ],
      tip: 'The goal percentage appears after there is enough check-in information for a review. A starting value of 0% means a baseline has not been established yet.'
    },
    {
      page: 'settings', section: 'Settings', title: 'Set up your Personal Profile', target: 'profile',
      intro: 'Your profile gives FORM useful context so estimates and coaching suggestions can reflect your circumstances. Add only information you are comfortable providing.',
      how: [
        'Open Personal Profile & Activity and choose Edit profile.',
        'Add relevant details such as age, height, activity, training experience, usual session length, limitations, food restrictions and preferences. Optional fields can be left blank.',
        'Save your changes. You can return here whenever your circumstances change.',
        'When an AI feature uses personal information, review its sharing preview and approve it before anything is sent.'
      ],
      tip: 'A profile helps personalise suggestions, but you can still use the app without filling in every field.'
    },
    {
      page: 'settings', section: 'Settings', title: 'Manage account security', target: 'account',
      intro: 'Use Account Security to manage sign-in options and end your session on this device.',
      how: [
        'Open Account Security in Settings to see the sign-in options available to you, including passkey controls when supported by your device.',
        'Use Manage account to view account controls. What you can do depends on your role; account owners can manage member access.',
        'Use Sign out to end your FORM session on this device. You will need to sign in again to use the account.',
        'Keep your sign-in details private and use a strong password if your account uses one.'
      ],
      tip: 'Progress photos and body-scan images stay on the device where they were added; they are not part of cloud account sync.'
    },
    {
      page: 'settings', section: 'Settings', title: 'Back up and restore your data', target: 'data-management',
      intro: 'Your account sync helps keep records available across signed-in devices. A separate export gives you a file you can keep as a backup.',
      how: [
        'In Settings, find Data Management and choose Export backup to download a copy of your FORM records.',
        'Store the backup somewhere private. It may contain personal training and nutrition information.',
        'If you need to restore a backup, choose Import backup and select the correct FORM JSON file. Importing replaces the current app data, so export the current version first.',
        'When changing devices, sign in to the same account. Photos and scan images stay on the device they were added to, even when other account data syncs.'
      ],
      tip: 'A backup is an extra safeguard; it does not replace keeping access to your account.'
    },
    {
      page: 'train', section: 'Train', title: 'Build your own workout program', target: 'build-own',
      intro: 'Build Your Own Program is for creating a plan yourself. It does not send your workout details to AI.',
      how: [
        'In Train, choose Build my own program. Give the program a name, select a training focus, then create Workout A, Workout B and any other sessions you need.',
        'Search the exercise library and select exercises for that workout. Add a custom exercise when you cannot find the movement you want.',
        'For strength exercises, set sets, reps and effort targets. For cardio, choose the cardio type and set intervals; cardio logging uses duration, distance and effort fields.',
        'Review the complete program, then choose whether to replace the current plan, keep both plans, or save the new one as a draft.'
      ],
      tip: 'Replacing a plan archives the previous plan; it does not erase completed workout history. A draft is kept out of your active Train list.'
    },
    {
      page: 'train', section: 'Train', title: 'Use the Exercise Library', target: 'library',
      intro: 'The library helps you find movements consistently, filter the list and keep your own exercises handy.',
      how: [
        'Scroll to Exercise Library on the Train page. Search by exercise name, muscle group or equipment, then use the group filter to narrow the list.',
        'Tap the star to favourite an exercise so it is easier to find again. Tap Add to put it into the workout you are editing.',
        'Choose Custom exercise when the movement is missing. Give it a clear name, muscle group and equipment description.',
        'You can also choose exercises from the library while building your own program; custom movements can be added directly in that builder.'
      ],
      tip: 'Choose the movement type carefully when prompted. Strength, cardio and other activity types use different logging fields.'
    },
    {
      page: 'train', section: 'Train', title: 'Start and record a workout', target: 'start-workout',
      intro: 'A workout is most useful when the completed sets are recorded. FORM can then show prior performance and support more relevant progression suggestions.',
      how: [
        'Find the routine you want and tap Start workout. Check each exercise and its planned sets before you begin.',
        'Enter the work you actually completed: reps and load for strength sets, or the appropriate duration, distance and effort for cardio intervals. Record effort or reps in reserve when shown.',
        'Use the previous-performance or best-set information as a reference. It is there to inform your choice; you can still adjust the plan for the day.',
        'When finished, use the workout’s finish/save control. If you accidentally leave a workout open, use its duration editing option so the saved session reflects the real workout time.'
      ],
      tip: 'Accurate set logging helps FORM compare like with like. Do not enter a load or interval you did not complete.'
    },
    {
      page: 'nutrition', section: 'Macros', title: 'Read your daily macros', target: 'macro-targets',
      intro: 'Macros shows the selected day’s logged food beside your calorie, protein, carbohydrate and fat targets.',
      how: [
        'Compare each total with its target. The bars are a simple visual summary of what is logged so far.',
        'Use Edit targets if you want to enter your own daily targets. Any calculated target is only an estimate, so review it against your needs and progress.',
        'Use the diary date control under the Nutrition heading to view or log food for another date. The date normally follows today after midnight.',
        'The food list is scrollable to keep the page compact on a phone.'
      ],
      tip: 'An incomplete food diary will make the daily totals incomplete too. The totals only reflect entries you have logged.'
    },
    {
      page: 'nutrition', section: 'Macros', title: 'Log a meal: AI, barcode or manual', target: 'food-actions',
      intro: 'Choose the entry method that best matches the food. AI estimates and product databases can be imperfect, so review the result before logging.',
      how: [
        'For a meal estimate, open the AI meal option, describe what you ate and optionally add a food photo. Check the suggested foods and portions before deciding to log.',
        'For packaged food, choose Scan barcode. FORM reads the barcode on your device and looks up product data; barcode lookup itself is not an AI estimate.',
        'Check the package serving information. Set the amount you actually ate in grams or millilitres; the displayed macros scale to that amount and can be edited if the package label differs.',
        'For anything else, use Add food and enter its name and macros manually. Choose the date eaten when logging past food.'
      ],
      tip: 'The AI meal result is an estimate, and barcode product records can be incomplete or use a different serving basis. Verify important values against the food or label.'
    },
    {
      page: 'nutrition', section: 'Macros', title: 'Quick Add: save and reuse foods', target: 'quick-add',
      intro: 'Quick Add is a short list of foods you choose to keep for reuse. Ordinary food logging does not automatically save every new food there.',
      how: [
        'When confirming an AI meal, choose the option that both logs the meal and saves it to Quick Add if you want to reuse it.',
        'When reviewing a barcode item, select Also save to Quick Add before logging if you want that product saved.',
        'On a later day, find the Quick Add / Saved Foods panel, search for the food and choose Use. Check the portion and totals before confirming.',
        'Remove a saved item from Quick Add if you no longer want it in the reuse list; removing it from Quick Add does not remove past diary entries.'
      ],
      tip: 'Quick Add is for convenience. If the portion you ate differs from the saved amount, adjust it before logging.'
    },
    {
      page: 'nutrition', section: 'Macros', title: 'Correct or copy food entries', target: 'food-list',
      intro: 'Food entries can be corrected when your portion changes, and copied to another date when you ate the same food again.',
      how: [
        'Open the entry you want to correct and edit the amount eaten or values, then save. For a scaled entry, changing grams recalculates macros from the food’s saved basis.',
        'Use the Copy action next to a food to place a copy on another date. This does not require saving the food to Quick Add.',
        'Choose the destination date carefully, especially when entering food you forgot to record the previous day.',
        'Check the day’s totals after editing, copying or logging to confirm the diary reflects what you ate.'
      ],
      tip: 'Editing or removing a diary entry changes that record; Quick Add is a separate reusable-food list.'
    },
    {
      page: 'progress', section: 'Progress', title: 'Track measurements and trends', target: 'measurements',
      intro: 'Progress helps you see changes over time. A trend is more informative than reacting to one weigh-in.',
      how: [
        'Choose Add measurements and enter a date plus any measurements you want to track, such as weight, waist, hips, chest, arm or thigh.',
        'Use similar conditions each time you measure so entries are easier to compare. You can leave measurements blank when you do not have them.',
        'Review the weight trend and measurement history for changes across multiple check-ins.',
        'Add a progress photo only if useful to you. Photos remain on this device; keep backups private.'
      ],
      tip: 'Normal day-to-day weight changes are common. Use the wider trend and how you feel and perform, not one reading alone.'
    },
    {
      page: 'progress', section: 'Progress', title: 'Complete a weekly check-in', target: 'weekly-checkin',
      intro: 'A weekly check-in gathers a consistent snapshot for your progress review. You can fill in only the fields that apply.',
      how: [
        'Choose + Check-in and confirm the date. Enter body-composition measurements you have available.',
        'In Lifestyle, record items such as sleep duration, steps and water, then choose the rating that best describes the week.',
        'In Recovery, use the dropdowns for sleep quality, muscle soreness, appetite or hunger, stress and energy. Choose the closest honest rating; blank is okay.',
        'Add optional notes if they will help you interpret the week, then save the check-in. Review or edit it later from Progress.'
      ],
      tip: 'Consistent weekly entries make comparisons more useful. The ratings are self-reported context, not a medical assessment.'
    },
    {
      page: 'progress', section: 'Progress', title: 'Import an optional body scan', target: 'scan-import',
      intro: 'If you have a body-composition scan, you can import its readable values into the check-in. This is optional; you can also enter values yourself.',
      how: [
        'Open or edit a weekly check-in and expand Import a body scan. Crop the image or screenshot first to remove your name, member number or other identifiers.',
        'Choose the scan image, select the consent box, then tap Read scan. The image is sent to Gemini for reading only after you consent and request the reading.',
        'Check the extracted labels, values, units and scan date against the original report. Untick or edit anything uncertain, then apply only the values you approve.',
        'FORM keeps the approved readings in the check-in, not the imported scan image. The scan image is not included in account data sync.'
      ],
      tip: 'Do not upload a scan containing information you do not want sent for AI reading. If a value is unclear, leave it out and enter it manually.'
    },
    {
      page: 'coach', section: 'Coach', title: 'Set your Coach goal', target: 'coach-goal',
      intro: 'Your Coach goal is the main description of what you want to achieve. The AI plan uses it as the direction for the plan, and Home displays progress toward it after reviews.',
      how: [
        'Open My Goal and describe the outcome you want in plain language. Include the priority that matters most and any useful deadline or context.',
        'Set realistic training days, schedule and available equipment so a plan can fit your actual week.',
        'Save the goal. When your goal changes, update it here before asking for a different plan.',
        'Use weekly check-ins and training records to give later reviews evidence to compare with that goal.'
      ],
      tip: 'The Home percentage is an AI estimate informed by your check-ins and reviews; it is not a guaranteed outcome or a daily score.'
    },
    {
      page: 'coach', section: 'Coach', title: 'Build an AI training and nutrition plan', target: 'coach-plan',
      intro: 'The plan builder combines your goal with practical starting details so the proposal can fit your schedule, equipment, experience and training history.',
      how: [
        'Open My Plan and choose Build complete plan. Set how many days you can train, session length, program length, location, equipment and training block focus.',
        'Choose whether to include recent workouts, check-in ratings or other available context. Read the sharing preview before you approve it.',
        'Nothing is sent until you select the approval control and generate the proposal. Progress photos and scan images are not part of the plan preview.',
        'Review each proposed workout, exercise type, sets, reps and progression guidance. Adjust or remove anything that does not suit you before saving.'
      ],
      tip: 'The training focus is selected when you build the program or plan. It is used to shape recommendations; it does not force you to follow a suggestion.'
    },
    {
      page: 'coach', section: 'Coach', title: 'Review recommendations and keep control', target: 'coach-review',
      intro: 'Coach reviews use your logged activity to suggest what to focus on next. You stay in control of whether a proposed plan change is saved.',
      how: [
        'After logging training and completing a check-in, open My Plan or the relevant Coach review option.',
        'Read the reasoning and compare it with your chosen training focus, actual performance, recovery and goal.',
        'Treat recommendations as options to consider. Keep, edit, regenerate or decline a change if it does not fit your experience or circumstances.',
        'Use Talk to Coach for a focused question. Include the relevant context in your question and check that the displayed information is accurate before sending.'
      ],
      tip: 'A review cannot replace your judgement. Stop or modify training if you feel pain or something does not feel safe.'
    }
  ];

  const style = document.createElement('style');
  style.id = 'form-onboarding-v441-style';
  style.textContent = `
    .form-tour-shade{position:fixed;inset:0;background:rgba(0,0,0,.64);z-index:10000}
    .form-tour-spotlight{position:relative!important;z-index:10001!important;outline:3px solid #f2c85d!important;outline-offset:3px!important;box-shadow:0 0 0 9999px rgba(0,0,0,.62)!important;border-radius:14px!important}
    .form-tour-panel{position:fixed;z-index:10003;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(720px,calc(100vw - 24px));max-height:min(68vh,680px);overflow:auto;background:#1b2622;color:#edf6f1;border:2px solid #d4a82a;border-radius:18px;padding:17px;box-shadow:0 12px 44px #000b;font:15px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}
    .form-tour-panel h2{font-size:20px;margin:4px 0 8px}.form-tour-panel p{margin:8px 0}.form-tour-panel ol{padding-left:23px;margin:8px 0}.form-tour-panel li{margin:6px 0}.form-tour-label{font-size:12px;color:#f5d579;font-weight:750;letter-spacing:.03em}.form-tour-tip{border-left:3px solid #9ee5b6;padding:8px 10px;background:#22342a;border-radius:6px;font-size:13px;margin-top:10px}.form-tour-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:13px}.form-tour-actions button{width:auto;min-height:42px;border:0;border-radius:10px;padding:9px 12px;font:700 14px system-ui;cursor:pointer}.form-tour-primary{background:#a8e6bc;color:#102117}.form-tour-secondary{background:#31433a;color:#edf6f1}.form-tour-quiet{background:transparent;color:#d6e7dd;border:1px solid #526459!important}.form-tour-progress{height:6px;background:#34443b;border-radius:6px;overflow:hidden;margin:10px 0}.form-tour-progress span{display:block;height:100%;background:linear-gradient(90deg,#9ee5b6,#f1cc60);transition:width .2s}
    .form-tour-settings-card{border:1px solid #d4a82a!important}
    @media(max-width:480px){.form-tour-panel{padding:14px;max-height:66vh}.form-tour-panel h2{font-size:18px}.form-tour-panel ol{padding-left:21px}.form-tour-actions button{font-size:13px;padding:9px 10px}}
    @media(prefers-reduced-motion:reduce){.form-tour-progress span{transition:none}}
  `;
  document.head.appendChild(style);

  let overlay = null;
  let active = false;
  let currentIndex = 0;
  let highlighted = null;
  const norm = value => String(value || '').replace(/\s+/g, ' ').trim().toLowerCase();

  function accountDataLooksNew() {
    if (typeof db === 'undefined' || !db) return false;
    const arrays = ['routines', 'sessions', 'measurements', 'foods', 'checkins', 'exerciseLibrary'];
    if (arrays.some(key => Array.isArray(db[key]) && db[key].length)) return false;
    const p = db.profile || {};
    if (['name', 'age', 'height', 'sex', 'goalWeight'].some(key => String(p[key] || '').trim())) return false;
    if (String(db.coachGoal?.goal || '').trim()) return false;
    const context = db.formPersonalContext || {};
    if (Object.values(context).some(value => value !== null && value !== undefined && String(value).trim() !== '')) return false;
    return true;
  }

  function persist(status, index) {
    if (typeof db === 'undefined' || !db) return;
    db.formOnboarding = { version: 1, status, step: Number.isInteger(index) ? index : 0, updatedAt: new Date().toISOString() };
    try { if (typeof save === 'function') save(); } catch (_) {}
  }

  function clearHighlight() {
    if (highlighted) highlighted.classList.remove('form-tour-spotlight');
    highlighted = null;
  }

  function removeOverlay() {
    clearHighlight();
    overlay?.remove();
    overlay = null;
    active = false;
  }

  function nodeWithText(needles, selectors) {
    const nodes = [...document.querySelectorAll(selectors || '#app h1,#app h2,#app h3,#app button,#app summary,#app label')];
    return nodes.find(node => {
      const value = norm(node.textContent);
      return needles.some(needle => value.includes(needle));
    }) || null;
  }

  function findTarget(key) {
    const app = document.getElementById('app');
    if (!app || !key) return null;
    const direct = {
      'home-goal': () => app.querySelector('.card'),
      'profile': () => app.querySelector('#pcEntry') || nodeWithText(['personal profile'], '#app h2,#app h3'),
      'account': () => nodeWithText(['account security'], '#app h2,#app h3'),
      'data-management': () => nodeWithText(['data management'], '#app h2,#app h3'),
      'build-own': () => nodeWithText(['build your own program', 'build my own program'], '#app h2,#app h3,#app button'),
      'library': () => nodeWithText(['exercise library'], '#app h2,#app h3'),
      'start-workout': () => nodeWithText(['start workout', 'start session'], '#app button'),
      'macro-targets': () => nodeWithText(['daily targets', 'macro targets'], '#app h2,#app h3'),
      'food-actions': () => nodeWithText(['scan barcode', 'analyse meal', 'analyze meal', 'add food'], '#app button,#app h2,#app h3'),
      'quick-add': () => nodeWithText(['quick add', 'saved foods'], '#app h2,#app h3,#app button'),
      'food-list': () => nodeWithText(["today's food", 'food on'], '#app h2,#app h3'),
      'measurements': () => nodeWithText(['add measurements', 'measurement history'], '#app button,#app h2,#app h3'),
      'weekly-checkin': () => nodeWithText(['weekly check-in', 'check-in'], '#app h2,#app h3,#app button'),
      'scan-import': () => nodeWithText(['weekly check-in', 'check-in'], '#app h2,#app h3,#app button'),
      'coach-goal': () => nodeWithText(['my goal', 'goal'], '#app h2,#app h3,#app button'),
      'coach-plan': () => nodeWithText(['my plan', 'build complete plan', 'ai program builder'], '#app h2,#app h3,#app button'),
      'coach-review': () => nodeWithText(['talk to coach', 'review', 'my plan'], '#app h2,#app h3,#app button')
    }[key];
    if (!direct) return null;
    let found = direct();
    if (!found || !app.contains(found)) return null;
    return found.closest('.card,details,.form-checkin-section') || found;
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'form-tour-overlay-v441';
    const shade = element('div', undefined, 'form-tour-shade');
    shade.addEventListener('click', event => event.preventDefault());
    const panel = element('section', undefined, 'form-tour-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'form-tour-heading-v441');
    overlay.append(shade, panel);
    document.body.append(overlay);
    return overlay;
  }

  function showWelcome(resume) {
    removeOverlay();
    const root = ensureOverlay();
    const panel = root.querySelector('.form-tour-panel');
    const title = element('h2', resume ? 'Continue your FORM walkthrough?' : 'Welcome to FORM');
    title.id = 'form-tour-heading-v441';
    const description = element('p', resume
      ? 'Your walkthrough was paused. Continue where you left off, or start again from Home.'
      : 'Would you like a guided tour of the app? It starts on Home and explains how to set up your profile, build workouts, log food, track progress and use Coach.');
    const actions = element('div', undefined, 'form-tour-actions');
    const start = element('button', resume ? 'Continue walkthrough' : 'Start walkthrough', 'form-tour-primary');
    start.type = 'button';
    start.onclick = () => {
      const saved = db?.formOnboarding;
      begin(resume && Number.isInteger(saved?.step) ? saved.step : 0);
    };
    const later = element('button', 'Maybe later', 'form-tour-secondary');
    later.type = 'button';
    later.onclick = () => { persist('skipped', 0); removeOverlay(); };
    actions.append(start, later);
    panel.replaceChildren(title, description, actions);
    start.focus({ preventScroll: true });
  }

  function paintStep() {
    if (!active) return;
    const step = steps[currentIndex];
    if (!step) return finish();
    clearHighlight();
    const root = ensureOverlay();
    const panel = root.querySelector('.form-tour-panel');
    const header = element('div', `Step ${currentIndex + 1} of ${steps.length} · ${step.section}`, 'form-tour-label');
    const progress = element('div', undefined, 'form-tour-progress');
    const fill = document.createElement('span');
    fill.style.width = `${Math.round((currentIndex + 1) / steps.length * 100)}%`;
    progress.append(fill);
    const title = element('h2', step.title);
    title.id = 'form-tour-heading-v441';
    const intro = element('p', step.intro);
    const howTitle = element('p', 'How to do it:');
    howTitle.style.fontWeight = '750';
    const list = document.createElement('ol');
    for (const item of step.how) list.append(element('li', item));
    const tip = element('div', step.tip, 'form-tour-tip');
    const actions = element('div', undefined, 'form-tour-actions');
    if (currentIndex > 0) {
      const back = element('button', 'Back', 'form-tour-secondary');
      back.type = 'button';
      back.onclick = () => move(-1);
      actions.append(back);
    }
    const next = element('button', currentIndex === steps.length - 1 ? 'Finish walkthrough' : 'Next', 'form-tour-primary');
    next.type = 'button';
    next.onclick = () => currentIndex === steps.length - 1 ? finish() : move(1);
    const pause = element('button', 'Pause', 'form-tour-quiet');
    pause.type = 'button';
    pause.onclick = () => { persist('in-progress', currentIndex); removeOverlay(); };
    const skip = element('button', 'Skip tour', 'form-tour-quiet');
    skip.type = 'button';
    skip.onclick = () => { persist('skipped', currentIndex); removeOverlay(); };
    actions.append(next, pause, skip);
    panel.replaceChildren(header, progress, title, intro, howTitle, list, tip, actions);
    next.focus({ preventScroll: true });

    const target = findTarget(step.target);
    if (target) {
      highlighted = target;
      target.classList.add('form-tour-spotlight');
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' }), 30);
    }
  }

  function move(delta) {
    currentIndex = Math.max(0, Math.min(steps.length - 1, currentIndex + delta));
    const step = steps[currentIndex];
    persist('in-progress', currentIndex);
    if (typeof page !== 'undefined' && page !== step.page && typeof go === 'function') {
      go(step.page);
      setTimeout(paintStep, 160);
    } else {
      paintStep();
    }
  }

  function begin(index) {
    currentIndex = Math.max(0, Math.min(steps.length - 1, Number(index) || 0));
    active = true;
    persist('in-progress', currentIndex);
    const step = steps[currentIndex];
    if (typeof page !== 'undefined' && page !== step.page && typeof go === 'function') {
      go(step.page);
      setTimeout(paintStep, 180);
    } else {
      paintStep();
    }
  }

  function finish() {
    persist('completed', steps.length - 1);
    removeOverlay();
    if (typeof page !== 'undefined' && page !== 'home' && typeof go === 'function') go('home');
  }

  window.formOnboardingStart = () => begin(0);
  window.formOnboardingReplay = () => begin(0);

  function addSettingsEntry() {
    if (typeof page !== 'undefined' && page !== 'settings') return;
    const root = document.getElementById('app');
    if (!root || root.querySelector('#form-tour-settings-v441')) return;
    const card = element('div', undefined, 'card form-tour-settings-card');
    card.id = 'form-tour-settings-v441';
    const heading = element('h2', 'Guided walkthrough');
    const text = element('p', 'Replay the step-by-step tour of Home, Settings, Train, Macros, Progress and Coach.');
    text.className = 'tiny muted';
    const button = element('button', 'Start walkthrough from Home', 'button secondary');
    button.type = 'button';
    button.onclick = window.formOnboardingReplay;
    card.append(heading, text, button);
    root.append(card);
  }

  const priorRender = window.render;
  if (typeof priorRender === 'function') {
    window.render = function () {
      const result = priorRender.apply(this, arguments);
      addSettingsEntry();
      return result;
    };
  }

  function checkFirstUse() {
    if (typeof db === 'undefined' || !db || typeof page === 'undefined') return false;
    if (document.documentElement.style.visibility === 'hidden') return false;
    const state = db.formOnboarding;
    if (state?.status === 'completed' || state?.status === 'skipped') return true;
    if (page !== 'home') return false;
    if (state?.status === 'in-progress') {
      showWelcome(true);
      return true;
    }
    if (accountDataLooksNew()) {
      showWelcome(false);
      return true;
    }
    return true;
  }
  let attempts = 0;
  const waitForAccount = setInterval(() => {
    attempts += 1;
    if (checkFirstUse() || attempts >= 80) clearInterval(waitForAccount);
  }, 250);
})();
